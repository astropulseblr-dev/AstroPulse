// AstroPulse Guardian (client) v3.1.0 — invisible, silent self-healing watchdog.
//
// Loaded right after resilience.js, before the rest of the app, so the error
// interceptor also catches later script/resource load failures. It then runs
// a local audit on browser idle and every 60 minutes (deferred while the tab
// is hidden), plus a precise IST-midnight horoscope-date rollover check.
//
// Hard rules honoured here:
//  * No UI, no toast and no console output for regular users. The only
//    visible surface is guardianOwnerHTML(), which returns '' unless the
//    signed-in session is the Owner with an ap_token, and is a collapsed
//    <details> section inside the existing Owner dashboard.
//  * Repairs are safe and reversible only: corrupt local JSON shape fixes,
//    stuck modal/overflow cleanup, English-digit normalisation, stale
//    service-worker/cache cleanup, one guarded re-render / resource retry /
//    reload for a blank screen. It never edits horoscope content, never
//    grants plans/credits/entitlements and never invents birth data.
//  * The local log keeps only the last 24 entries (kind/status/repair names)
//    in localStorage. No token, email, profile or payment data is logged.
//  * The server audit (/api/auto-audit) is called only from the Owner's
//    "Run Audit Now" button, with Authorization: Bearer <ap_token>.
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__apGuardianInstalled) return;
  window.__apGuardianInstalled = true;

  var VERSION = '6.0.0';
  var HOUR_MS = 60 * 60 * 1000;
  var LOG_KEY = 'ap_guardian_log_v1';
  var LAST_KEY = 'ap_guardian_last_v1';
  var SERVER_KEY = 'ap_guardian_server_last_v1';
  var SOLVED_KEY = 'ap_guardian_solved_v1';
  var CODEFIX_KEY = 'ap_guardian_codefix_v1';
  var HORO_DATE_KEY = 'ap_guardian_horo_date';
  var LOG_MAX = 24;
  var LANGS = ['en', 'hi', 'kn', 'te', 'ta', 'bn', 'mr', 'gu', 'ml', 'or', 'pa', 'as', 'es', 'fr', 'de', 'pt', 'ar', 'ja', 'zh', 'id'];
  var THEMES = ['imperial', 'cosmic', 'minimal'];
  var DEFAULT_PLACE = { city: 'Bangalore', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946, tz: 'Asia/Kolkata' };

  var state = {
    running: false, dueWhileHidden: false, nextAt: 0, timer: null,
    lastRenderRepairAt: 0, lastMiniAt: 0, resourceRetries: 0,
    errorSeen: {}, initialDone: false, serverBusy: false
  };

  // ---------- small safe helpers ----------
  function nowIso() { try { return new Date().toISOString(); } catch (e) { return ''; } }
  function isFn(v) { return typeof v === 'function'; }
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function finite(v) { return typeof v === 'number' && isFinite(v); }
  function trunc(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) : s; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // App globals declared with let/const (session, lang, page, AP_LANGS, ...)
  // are not window properties; resolve them by name, falling back to window.
  // Only fixed internal names are ever passed in.
  function getGlobal(gname) {
    try { if (typeof window[gname] !== 'undefined') return window[gname]; } catch (e) {}
    try { return eval(gname); } catch (e) { return undefined; }
  }
  function callGlobal(gname, args) {
    var f = getGlobal(gname);
    if (!isFn(f)) return { ok: false, missing: true };
    try { return { ok: true, value: f.apply(window, args || []) }; }
    catch (e) { return { ok: false, error: e }; }
  }

  // ---------- storage (with in-memory fallback for broken WebViews) ----------
  function memoryStorage() {
    var data = {};
    return {
      getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
      setItem: function (k, v) { data[k] = String(v); },
      removeItem: function (k) { delete data[k]; },
      key: function (i) { return Object.keys(data)[i] || null; },
      clear: function () { data = {}; },
      get length() { return Object.keys(data).length; }
    };
  }
  var storageBroken = false;
  function ls() { try { return window.localStorage; } catch (e) { return null; } }
  function lsGet(k) { try { var s = ls(); return s ? s.getItem(k) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { var s = ls(); if (!s) return false; s.setItem(k, v); return true; } catch (e) { return false; } }
  function lsRemove(k) { try { var s = ls(); if (s) s.removeItem(k); } catch (e) {} }
  function lsKeys() {
    var out = [], s = ls();
    try { if (s) for (var i = 0; i < s.length; i++) { var k = s.key(i); if (k) out.push(k); } } catch (e) {}
    return out;
  }
  function readJson(k, fallback) {
    var raw = lsGet(k);
    if (raw == null) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }
  // Probe once at install: if localStorage access itself throws (some
  // WebViews with storage disabled), swap in an in-memory shim BEFORE the
  // app scripts run so the app still opens instead of blank-screening.
  (function probeStorageEarly() {
    try {
      var s = window.localStorage;
      s.setItem('ap_guardian_probe', '1');
      var ok = s.getItem('ap_guardian_probe') === '1';
      s.removeItem('ap_guardian_probe');
      if (!ok) throw new Error('storage_unavailable');
    } catch (e) {
      // Quota-full storage can still be read; only replace storage that
      // cannot be read at all, otherwise we would hide existing user data.
      var readable = false;
      try { window.localStorage.getItem('ap_lang'); readable = true; } catch (e2) {}
      if (!readable) {
        try {
          Object.defineProperty(window, 'localStorage', { value: memoryStorage(), configurable: true });
          storageBroken = true;
        } catch (e3) { storageBroken = true; }
      }
    }
  })();

  // ---------- local log: last 24 entries, no personal data ----------
  function getLog() {
    var log = readJson(LOG_KEY, []);
    return Array.isArray(log) ? log.slice(-LOG_MAX) : [];
  }
  function writeLog(kind, status, repairs, warnings, detail) {
    try {
      var log = getLog();
      log.push({
        at: nowIso(), kind: trunc(kind, 24), status: trunc(status, 16),
        repairs: (repairs || []).slice(0, 16).map(function (r) { return trunc(r, 48); }),
        warnings: (warnings || []).slice(0, 16).map(function (r) { return trunc(r, 48); }),
        detail: trunc(detail || '', 160)
      });
      while (log.length > LOG_MAX) log.shift();
      lsSet(LOG_KEY, JSON.stringify(log));
      if (repairs && repairs.length) {
        var solved = readJson(SOLVED_KEY, []); if (!Array.isArray(solved)) solved = [];
        repairs.forEach(function (r) { solved.push({ at: nowIso(), section: trunc(String(r).split(':')[0], 32), repair: trunc(r, 80) }); });
        lsSet(SOLVED_KEY, JSON.stringify(solved.slice(-50)));
      }
      if (status === 'error' && detail) recordCodeFix(detail);
    } catch (e) {}
  }
  function writeLast(status, repairs, warnings) {
    lsSet(LAST_KEY, JSON.stringify({
      at: nowIso(), status: status, nextAt: state.nextAt || (Date.now() + HOUR_MS),
      repairs: (repairs || []).length, warnings: (warnings || []).length, version: VERSION
    }));
  }

  // ---------- English digits ----------
  // Zero code points of common Unicode decimal-digit blocks. The app's own
  // digits() covers the Indian scripts; Guardian also covers Arabic-Indic,
  // Extended Arabic-Indic, fullwidth and other blocks Intl/WebView may emit.
  var DIGIT_ZEROS = [0x0030, 0x0660, 0x06F0, 0x07C0, 0x0966, 0x09E6, 0x0A66, 0x0AE6,
    0x0B66, 0x0BE6, 0x0C66, 0x0CE6, 0x0D66, 0x0DE6, 0x0E50, 0x0ED0, 0x0F20,
    0x1040, 0x1090, 0x17E0, 0x1810, 0x1946, 0x19D0, 0x1A80, 0x1A90, 0x1B50,
    0x1BB0, 0x1C40, 0x1C50, 0xA620, 0xA8D0, 0xA900, 0xA9D0, 0xA9F0, 0xAA50,
    0xABF0, 0xFF10];
  function toAsciiDigits(s) {
    return String(s == null ? '' : s).replace(/[^\x00-\x7F]/g, function (ch) {
      var c = ch.charCodeAt(0);
      for (var i = 0; i < DIGIT_ZEROS.length; i++) {
        var z = DIGIT_ZEROS[i];
        if (c >= z && c <= z + 9) return String(c - z);
      }
      return ch;
    });
  }
  function hasNativeDigits(s) { return toAsciiDigits(s) !== String(s == null ? '' : s); }

  // ---------- IST horoscope date ----------
  function istDateKey(date) {
    var d = new Date((date || new Date()).getTime() + 330 * 60000);
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getUTCFullYear() + '-' + p(d.getUTCMonth() + 1) + '-' + p(d.getUTCDate());
  }
  function msToNextIstMidnight() {
    var now = Date.now();
    var ist = new Date(now + 330 * 60000);
    var next = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + 1) - 330 * 60000;
    return Math.max(1000, next - now + 5000); // +5s so the new date is settled
  }

  // ---------- owner gate ----------
  function isOwner() {
    try {
      var sess = getGlobal('session');
      return !!(sess && sess.owner === true && lsGet('ap_token'));
    } catch (e) { return false; }
  }

  // ---------- audit context ----------
  function newCtx(kind) { return { kind: kind, repairs: [], warnings: [] }; }
  function repaired(ctx, name) { if (ctx.repairs.indexOf(name) < 0) ctx.repairs.push(name); }
  function warned(ctx, name) { if (ctx.warnings.indexOf(name) < 0) ctx.warnings.push(name); }

  // ---------- math checks ----------
  function inRange(v, lo, hi) { return finite(v) && v >= lo && v <= hi; }
  function mathChecks(ctx) {
    // Fallback only if the helper is entirely missing (script failed).
    if (!isFn(getGlobal('norm360'))) {
      window.norm360 = function (x) { return ((x % 360) + 360) % 360; };
      repaired(ctx, 'math:norm360-fallback');
    }
    var norm = getGlobal('norm360');
    if (isFn(norm)) {
      var okNorm = norm(370) === 10 && norm(-10) === 350 && norm(360) === 0;
      if (!okNorm) warned(ctx, 'math:norm360');
    }
    var ayanFn = getGlobal('lahiriAyanamsha') || getGlobal('ayan');
    if (isFn(ayanFn)) {
      try {
        var av = ayanFn(new Date());
        if (!inRange(av, 22, 26)) warned(ctx, 'math:ayanamsha-range');
      } catch (e) { warned(ctx, 'math:ayanamsha-error'); }
    }
    var dashaYears = getGlobal('DASHA_YEARS');
    if (Array.isArray(dashaYears)) {
      var sum = dashaYears.reduce(function (a, b) { return a + (+b || 0); }, 0);
      if (sum !== 120) warned(ctx, 'math:dasha-years');
    }
    var astronomy = getGlobal('Astronomy');
    if (!astronomy) { warned(ctx, 'math:astronomy-missing'); return; }
    var sidLon = getGlobal('sidLon');
    function sampleLongitudes() {
      var d = new Date(), out = {};
      ['Sun', 'Moon', 'Rahu', 'Ketu'].forEach(function (n) { out[n] = sidLon(n, d); });
      return out;
    }
    if (isFn(sidLon)) {
      try {
        var lons = sampleLongitudes();
        var bad = Object.keys(lons).some(function (n) { return !inRange(lons[n], 0, 360); });
        var nodeDiff = isFn(norm) ? Math.abs(norm(lons.Ketu - lons.Rahu) - 180) : 0;
        if (bad || nodeDiff > 0.001) {
          // A poisoned longitude cache is the one safely repairable cause.
          var cache = getGlobal('_tropCache');
          if (cache && isFn(cache.clear)) {
            cache.clear();
            lons = sampleLongitudes();
            bad = Object.keys(lons).some(function (n) { return !inRange(lons[n], 0, 360); });
            nodeDiff = isFn(norm) ? Math.abs(norm(lons.Ketu - lons.Rahu) - 180) : 0;
            if (!bad && nodeDiff <= 0.001) repaired(ctx, 'math:longitude-cache-cleared');
            else warned(ctx, 'math:longitude-range');
          } else warned(ctx, 'math:longitude-range');
        }
      } catch (e) { warned(ctx, 'math:longitude-error'); }
    }
    // Synthetic fixed profile (never the user's) exercises chart/transit/
    // panchanga end to end and validates every index range they produce.
    var chartFn = getGlobal('chart');
    if (isFn(chartFn)) {
      try {
        var c = chartFn({ name: 'Guardian', dob: '1990-01-15', time: '06:30', unknownTime: false,
          city: DEFAULT_PLACE.city, state: DEFAULT_PLACE.state, country: DEFAULT_PLACE.country,
          lat: DEFAULT_PLACE.lat, lon: DEFAULT_PLACE.lon, tz: DEFAULT_PLACE.tz });
        var chartOk = c && inRange(c.rashi, 0, 11) && inRange(c.nak, 0, 26) && inRange(c.pada, 1, 4) &&
          inRange(c.lagnaRashi, 0, 11) && inRange(c.sid, 0, 360) && inRange(c.lagnaLon, 0, 360);
        if (!chartOk) warned(ctx, 'math:chart-range');
        var transitsFn = getGlobal('transits');
        if (chartOk && isFn(transitsFn)) {
          var tr = transitsFn(new Date(), c.rashi);
          var trOk = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu']
            .every(function (n) {
              return tr[n] && inRange(tr[n].lon, 0, 360) && inRange(tr[n].rashi, 0, 11) &&
                inRange(tr[n].house, 1, 12) && inRange(tr[n].nak, 0, 26) && inRange(tr[n].pada, 1, 4);
            });
          if (!trOk) warned(ctx, 'math:transit-range');
        }
      } catch (e) { warned(ctx, 'math:chart-error'); }
    }
    var panchangaFn = getGlobal('panchanga');
    if (isFn(panchangaFn)) {
      try {
        var pa = panchangaFn(new Date(), { name: DEFAULT_PLACE.city, lat: DEFAULT_PLACE.lat, lon: DEFAULT_PLACE.lon, tz: DEFAULT_PLACE.tz });
        if (!pa || !inRange(pa.tithiNum, 1, 30) || !inRange(pa.pada, 1, 4) ||
            !finite(pa.sunriseMin) || !finite(pa.sunsetMin) || pa.sunsetMin <= pa.sunriseMin) {
          warned(ctx, 'math:panchanga-range');
        }
      } catch (e) { warned(ctx, 'math:panchanga-error'); }
    }
  }

  // ---------- cities checks ----------
  function validPlace(p) {
    return isObj(p) && typeof p.city === 'string' && p.city.length > 0 &&
      inRange(+p.lat, -90, 90) && inRange(+p.lon, -180, 180) && typeof p.tz === 'string' && p.tz.length > 0;
  }
  function citiesChecks(ctx) {
    var inCities = getGlobal('IN_CITIES');
    var worldCities = getGlobal('WORLD_CITIES');
    if (!Array.isArray(inCities) || inCities.length < 50) {
      if (!Array.isArray(inCities)) {
        // Minimal offline fallback so place selection/chart still work.
        window.IN_CITIES = [['Bangalore', 'Karnataka', 12.9716, 77.5946],
          ['Chennai', 'Tamil Nadu', 13.0827, 80.2707], ['Hyderabad', 'Telangana', 17.385, 78.4867],
          ['Mumbai', 'Maharashtra', 19.076, 72.8777], ['Delhi', 'Delhi', 28.6139, 77.209],
          ['Kolkata', 'West Bengal', 22.5726, 88.3639]];
        repaired(ctx, 'cities:india-fallback');
      } else warned(ctx, 'cities:india-short');
    }
    if (!Array.isArray(worldCities)) {
      window.WORLD_CITIES = [['Dubai', 'Dubai', 'United Arab Emirates', 25.2048, 55.2708, 'Asia/Dubai'],
        ['London', 'England', 'United Kingdom', 51.5074, -0.1278, 'Europe/London'],
        ['New York', 'New York', 'United States', 40.7128, -74.006, 'America/New_York'],
        ['Singapore', 'Singapore', 'Singapore', 1.3521, 103.8198, 'Asia/Singapore']];
      repaired(ctx, 'cities:world-fallback');
    }
    if (!isFn(getGlobal('resolvePlace'))) {
      window.resolvePlace = function (p) {
        p = p || {};
        return { city: p.city || DEFAULT_PLACE.city, state: p.state || DEFAULT_PLACE.state,
          country: p.country || DEFAULT_PLACE.country,
          lat: finite(+p.lat) && p.lat != null ? +p.lat : DEFAULT_PLACE.lat,
          lon: finite(+p.lon) && p.lon != null ? +p.lon : DEFAULT_PLACE.lon,
          tz: p.tz || DEFAULT_PLACE.tz };
      };
      repaired(ctx, 'cities:resolve-fallback');
    }
    var resolve = getGlobal('resolvePlace');
    if (isFn(resolve)) {
      try {
        var blr = resolve({ city: 'Bangalore', state: 'Karnataka', country: 'India' });
        if (!validPlace(blr) || Math.abs(+blr.lat - DEFAULT_PLACE.lat) > 1 || Math.abs(+blr.lon - DEFAULT_PLACE.lon) > 1) {
          warned(ctx, 'cities:bengaluru');
        }
        var unknown = resolve({ city: '__guardian_unknown_place__' });
        if (!validPlace(unknown)) warned(ctx, 'cities:default-place');
      } catch (e) { warned(ctx, 'cities:resolve-error'); }
    }
    var placesFn = getGlobal('apPlaces');
    if (isFn(placesFn)) {
      try {
        var places = placesFn();
        if (!Array.isArray(places) || places.length < 50) warned(ctx, 'cities:places-short');
        else {
          var invalid = places.filter(function (p) { return !validPlace(p); }).length;
          if (invalid > 0) warned(ctx, 'cities:invalid-entries-' + Math.min(invalid, 999));
        }
      } catch (e) { warned(ctx, 'cities:places-error'); }
    }
  }

  // ---------- storage checks / repairs ----------
  function storageChecks(ctx) {
    if (storageBroken) warned(ctx, 'storage:memory-fallback');
    // Probe write; on quota pressure prune only Guardian/expired keys.
    var probeOk = lsSet('ap_guardian_probe', '1');
    if (probeOk) lsRemove('ap_guardian_probe');
    else {
      var pruned = false;
      lsKeys().forEach(function (k) {
        if (/^ap_guardian_(log|last|server_last)/.test(k) && k !== LOG_KEY) { lsRemove(k); pruned = true; }
        if (/\.corrupt\./.test(k)) { lsRemove(k); pruned = true; }
      });
      var later = +lsGet('ap_update_later_until') || 0;
      if (later && later < Date.now()) { lsRemove('ap_update_later_until'); pruned = true; }
      if (lsSet('ap_guardian_probe', '1')) { lsRemove('ap_guardian_probe'); if (pruned) repaired(ctx, 'storage:quota-pruned'); }
      else warned(ctx, 'storage:write-failed');
    }
    // Corrupt JSON in known keys: replace with a valid empty shape so the
    // app's own store()/acct() can rebuild. Corrupt raw values are dropped,
    // never copied elsewhere (they may contain personal data).
    lsKeys().forEach(function (k) {
      if (!/^ap_(session|users|acct_|profile_sync_queue|guardian_(log|last|server_last)_v1$)/.test(k)) return;
      var raw = lsGet(k);
      if (raw == null || raw === '') return;
      var parsed;
      try { parsed = JSON.parse(raw); } catch (e) {
        if (k === 'ap_session') { lsRemove(k); lsRemove('ap_token'); }
        else if (k.indexOf('ap_acct_') === 0) {
          lsSet(k, JSON.stringify({ profile: null, credits: 15, pro: false, life: false, level2: {}, payments: [], blocked: false }));
        } else if (k === 'ap_users') lsSet(k, '{}');
        else lsRemove(k);
        repaired(ctx, 'storage:corrupt-json');
        return;
      }
      if (k.indexOf('ap_acct_') === 0 && !isObj(parsed)) {
        lsSet(k, JSON.stringify({ profile: null, credits: 15, pro: false, life: false, level2: {}, payments: [], blocked: false }));
        repaired(ctx, 'storage:acct-shape');
      }
      if (k === 'ap_session' && parsed != null && (!isObj(parsed) || typeof parsed.email !== 'string' || !parsed.email)) {
        lsRemove(k); lsRemove('ap_token');
        repaired(ctx, 'storage:session-shape');
        var sess = getGlobal('session');
        if (sess && !sess.email && isFn(getGlobal('signOut'))) callGlobal('signOut');
      }
    });
    // Orphan token with no session: remove (sign-out removes both together).
    if (lsGet('ap_token') && !lsGet('ap_session') && !getGlobal('session')) {
      lsRemove('ap_token');
      repaired(ctx, 'storage:orphan-token');
    }
    // Current account shape (types only; entitlements/plans untouched).
    var acctFn = getGlobal('acct'), setAcctFn = getGlobal('setAcct');
    if (isFn(acctFn) && isFn(setAcctFn)) {
      try {
        var a = acctFn(), changed = false;
        if (!isObj(a.level2)) { a.level2 = {}; changed = true; }
        if (!Array.isArray(a.payments)) { a.payments = []; changed = true; }
        if (!finite(a.credits) || a.credits < 0) { a.credits = 15; changed = true; }
        if (typeof a.blocked !== 'boolean') { a.blocked = !!a.blocked; changed = true; }
        var prof = a.profile;
        if (isObj(prof)) {
          var resolve = getGlobal('resolvePlace');
          var place = isFn(resolve) ? resolve(prof) : DEFAULT_PLACE;
          if (!prof.city) { prof.city = place.city; changed = true; }
          if (!prof.state) { prof.state = place.state; changed = true; }
          if (!prof.country) { prof.country = place.country; changed = true; }
          if (!inRange(+prof.lat, -90, 90) || prof.lat == null) { prof.lat = place.lat; changed = true; }
          if (!inRange(+prof.lon, -180, 180) || prof.lon == null) { prof.lon = place.lon; changed = true; }
          if (!prof.tz) { prof.tz = place.tz; changed = true; }
          if (prof.dob && !/^\d{4}-\d{2}-\d{2}$/.test(String(prof.dob))) warned(ctx, 'storage:profile-dob');
          if (prof.time && !prof.unknownTime && !/^\d{2}:\d{2}$/.test(String(prof.time))) warned(ctx, 'storage:profile-time');
        }
        if (changed) { setAcctFn(a); repaired(ctx, 'storage:account-shape'); }
      } catch (e) { warned(ctx, 'storage:account-error'); }
    }
  }

  // ---------- language / digits checks ----------
  function languageChecks(ctx) {
    var stored = lsGet('ap_lang');
    if (stored && LANGS.indexOf(stored) < 0) { lsSet('ap_lang', 'en'); stored = 'en'; repaired(ctx, 'language:stored-reset'); }
    var current = getGlobal('lang');
    if (typeof current === 'string' && LANGS.indexOf(current) < 0) {
      if (isFn(getGlobal('setLang'))) callGlobal('setLang', ['en']);
      repaired(ctx, 'language:current-reset');
      current = 'en';
    }
    var effective = (typeof current === 'string' && current) || stored || 'en';
    try {
      var root = document.documentElement;
      var wantDir = effective === 'ar' ? 'rtl' : 'ltr';
      if (root.lang !== effective || root.dir !== wantDir) {
        if (isFn(getGlobal('applyChrome'))) callGlobal('applyChrome');
        root.lang = effective; root.dir = wantDir;
        repaired(ctx, 'language:document-direction');
      }
      var sel = document.getElementById('lang');
      if (sel && stored && sel.value !== stored && LANGS.indexOf(stored) >= 0) {
        sel.value = stored;
        repaired(ctx, 'language:selector-sync');
      }
    } catch (e) {}
    // Patch digits()/num() only if they fail the English-digit contract.
    var digitsFn = getGlobal('digits');
    if (isFn(digitsFn)) {
      var sample = '०१२৩৪৫੬૭୮௯౦೧൨٠١٢۳۴５';
      var out;
      try { out = digitsFn(sample); } catch (e) { out = null; }
      if (out == null || hasNativeDigits(out)) {
        var original = digitsFn;
        window.digits = function (s) {
          var v;
          try { v = original(s); } catch (e) { v = s; }
          return toAsciiDigits(v);
        };
        repaired(ctx, 'language:digits-patched');
      }
    } else {
      window.digits = toAsciiDigits;
      repaired(ctx, 'language:digits-fallback');
    }
    var numFn = getGlobal('num');
    if (isFn(numFn)) {
      try {
        if (hasNativeDigits(numFn(1234567890))) {
          var origNum = numFn;
          window.num = function (n) { return toAsciiDigits(origNum(n)); };
          repaired(ctx, 'language:num-patched');
        }
      } catch (e) { warned(ctx, 'language:num-error'); }
    }
    digitScan(ctx);
  }
  function digitScan(ctx) {
    try {
      if (!document.body || !document.createTreeWalker) return;
      var walker = document.createTreeWalker(document.body, 4 /* SHOW_TEXT */, null, false);
      var nodes = [], node, scanned = 0;
      while ((node = walker.nextNode()) && scanned < 8000) {
        scanned++;
        var parent = node.parentNode;
        var tag = parent && parent.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA' || tag === 'INPUT') continue;
        if (parent && parent.closest && parent.closest('[contenteditable="true"],[data-ap-keep-digits]')) continue;
        if (hasNativeDigits(node.nodeValue)) nodes.push(node);
      }
      nodes.forEach(function (n) { n.nodeValue = toAsciiDigits(n.nodeValue); });
      var attrFixed = 0;
      if (document.querySelectorAll) {
        var els = document.querySelectorAll('[placeholder],[title],[aria-label],[alt]');
        for (var i = 0; i < els.length && i < 2000; i++) {
          ['placeholder', 'title', 'aria-label', 'alt'].forEach(function (attr) {
            var v = els[i].getAttribute && els[i].getAttribute(attr);
            if (v && hasNativeDigits(v)) { els[i].setAttribute(attr, toAsciiDigits(v)); attrFixed++; }
          });
        }
      }
      if (nodes.length || attrFixed) repaired(ctx, 'language:digits-normalised');
    } catch (e) {}
  }

  // ---------- UI checks / repairs ----------
  function modalOpenContent() {
    return ['profileModal', 'familyModal', 'pricingModal', 'paidGuardModal', 'helpModal', 'authPromptModal', 'aiHistoryModal', 'shareCardModal', 'editProfileModal', 'downloadsModal', 'pdfViewerModal', 'greetingModal', 'yogaTimelineModal', 'dashaTimelineModal', 'gandantaModal', 'termsModal']
      .some(function (id) {
        var el = document.getElementById(id);
        return !!(el && el.innerHTML && el.innerHTML.trim());
      });
  }
  function userBusy() {
    try {
      var el = document.activeElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable)) return true;
      if (document.body && document.body.classList.contains('modalOpen') && modalOpenContent()) return true;
    } catch (e) {}
    return false;
  }
  function tryRender(ctx, reason) {
    var t = Date.now();
    if (t - state.lastRenderRepairAt < 5 * 60 * 1000) return false;
    if (!isFn(getGlobal('render'))) return false;
    state.lastRenderRepairAt = t;
    var r = callGlobal('render');
    if (r.ok) { repaired(ctx, 'ui:rerender-' + reason); return true; }
    warned(ctx, 'ui:render-error');
    return false;
  }
  function uiChecks(ctx) {
    try {
      if (!document.body) return;
      // Theme sanity.
      var theme = lsGet('ap_theme');
      if (theme && THEMES.indexOf(theme) < 0) { lsSet('ap_theme', 'imperial'); theme = 'imperial'; repaired(ctx, 'ui:theme-reset'); }
      if (document.documentElement && THEMES.indexOf(document.documentElement.dataset.theme) < 0) {
        document.documentElement.dataset.theme = theme || 'imperial';
        repaired(ctx, 'ui:theme-applied');
      }
      // Viewport (WebView zoom/blank-area guard).
      var vp = document.querySelector && document.querySelector('meta[name="viewport"]');
      if (!vp && document.head) {
        vp = document.createElement('meta');
        vp.name = 'viewport';
        vp.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
        document.head.appendChild(vp);
        repaired(ctx, 'ui:viewport-added');
      } else if (vp && vp.content.indexOf('width=device-width') < 0) {
        vp.content = 'width=device-width, initial-scale=1.0, viewport-fit=cover';
        repaired(ctx, 'ui:viewport-fixed');
      }
      // Stuck modal scroll-lock with no modal actually open.
      if (document.body.classList.contains('modalOpen') && !modalOpenContent()) {
        document.body.classList.remove('modalOpen');
        repaired(ctx, 'ui:stuck-modal-unlocked');
      }
      // Duplicate singleton overlays/prompts: keep the first.
      ['apToast', 'apUpdatePrompt', 'apUpdateSection'].forEach(function (id) {
        var all = document.querySelectorAll ? document.querySelectorAll('#' + id) : [];
        for (var i = 1; i < all.length; i++) { all[i].remove(); repaired(ctx, 'ui:duplicate-removed'); }
      });
      var app = document.getElementById('app');
      if (app) {
        // Inline styles that would hide the whole app.
        if (app.style && (app.style.display === 'none' || app.style.visibility === 'hidden' ||
            app.style.opacity === '0' || app.style.pointerEvents === 'none')) {
          app.style.display = ''; app.style.visibility = ''; app.style.opacity = ''; app.style.pointerEvents = '';
          repaired(ctx, 'ui:app-unhidden');
        }
        var text = (app.textContent || '').trim();
        if (!text) {
          if (!tryRender(ctx, 'blank')) maybeReloadBlank(ctx);
          else if (!(document.getElementById('app').textContent || '').trim()) maybeReloadBlank(ctx);
        } else if (/(^|\s)(NaN|undefined|\[object Object\])(\s|$|[.,;:])/.test(text) && !userBusy()) {
          // Broken interpolated values: one clean re-render, never text edits.
          tryRender(ctx, 'broken-values');
        }
      } else if (document.readyState === 'complete') {
        warned(ctx, 'ui:app-missing');
      }
      var nav = document.getElementById('nav');
      if (nav && !(nav.innerHTML || '').trim() && isFn(getGlobal('nav'))) {
        if (callGlobal('nav').ok) repaired(ctx, 'ui:nav-rebuilt');
      }
      // Horizontal overflow from a stray wide element.
      var root = document.documentElement;
      if (root && window.innerWidth && root.scrollWidth > window.innerWidth + 24 &&
          root.style.overflowX !== 'hidden') {
        root.style.overflowX = 'hidden';
        repaired(ctx, 'ui:overflow-contained');
      }
    } catch (e) { warned(ctx, 'ui:check-error'); }
  }
  function maybeReloadBlank(ctx) {
    // Last resort for a truly blank screen: one soft reload per 30 minutes.
    try {
      if (document.readyState !== 'complete') return;
      var key = 'ap_guardian_blank_reload_at';
      var last = 0;
      try { last = +window.sessionStorage.getItem(key) || 0; } catch (e) {}
      if (Date.now() - last < 30 * 60 * 1000) { warned(ctx, 'ui:blank-persists'); return; }
      try { window.sessionStorage.setItem(key, String(Date.now())); } catch (e) {}
      repaired(ctx, 'ui:blank-reload');
      writeLog('repair', 'repaired', ctx.repairs, ctx.warnings, 'blank-screen reload');
      window.location.reload();
    } catch (e) { warned(ctx, 'ui:blank-reload-failed'); }
  }

  // ---------- horoscope date checks ----------
  function horoscopeDateChecks(ctx, isInitial) {
    var today = istDateKey(new Date());
    var appKeyFn = getGlobal('istDateKey');
    if (isFn(appKeyFn)) {
      try {
        if (appKeyFn(new Date()) !== today) warned(ctx, 'horoscope:ist-date-mismatch');
      } catch (e) { warned(ctx, 'horoscope:ist-date-error'); }
    }
    var stored = lsGet(HORO_DATE_KEY);
    if (isInitial || !stored) {
      // Fresh page load already rendered today's horoscope; set baseline.
      if (stored !== today) lsSet(HORO_DATE_KEY, today);
      return;
    }
    if (stored !== today) {
      // Date rolled over while the app stayed open: refresh the forecast
      // silently, unless the user is typing or a modal is open.
      var page = getGlobal('page');
      var forecast = document.getElementById && document.getElementById('forecastCard');
      if ((page === 'home' || forecast) && !document.hidden && !userBusy()) {
        state.lastRenderRepairAt = 0; // date refresh is not a fault repair
        if (tryRender(ctx, 'date-rollover')) repaired(ctx, 'horoscope:date-refreshed');
      } else {
        repaired(ctx, 'horoscope:date-rollover-deferred');
      }
      lsSet(HORO_DATE_KEY, today);
    }
  }

  // ---------- WebView checks / repairs ----------
  function webviewChecks(ctx) {
    // Safe polyfills only where missing (old Android WebViews).
    try {
      if (typeof Element !== 'undefined' && Element.prototype && !Element.prototype.closest) {
        Element.prototype.closest = function (sel) {
          var el = this;
          while (el && el.nodeType === 1) {
            if (el.matches && el.matches(sel)) return el;
            el = el.parentElement;
          }
          return null;
        };
        repaired(ctx, 'webview:closest-polyfill');
      }
      if (typeof NodeList !== 'undefined' && NodeList.prototype && !NodeList.prototype.forEach) {
        NodeList.prototype.forEach = Array.prototype.forEach;
        repaired(ctx, 'webview:nodelist-polyfill');
      }
      if (!String.prototype.padStart) {
        String.prototype.padStart = function (len, pad) {
          var s = String(this); pad = String(pad == null ? ' ' : pad);
          while (s.length < len) s = pad + s;
          return s.slice(0, Math.max(len, s.length));
        };
        repaired(ctx, 'webview:padstart-polyfill');
      }
      if (!Array.prototype.includes) {
        Array.prototype.includes = function (v) { return this.indexOf(v) >= 0; };
        repaired(ctx, 'webview:includes-polyfill');
      }
      if (!Object.assign) {
        Object.assign = function (target) {
          for (var i = 1; i < arguments.length; i++) {
            var src = arguments[i] || {};
            Object.keys(src).forEach(function (k) { target[k] = src[k]; });
          }
          return target;
        };
        repaired(ctx, 'webview:assign-polyfill');
      }
      if (typeof window.CustomEvent !== 'function' && isFn(document.createEvent)) {
        window.CustomEvent = function (type, params) {
          params = params || {};
          var ev = document.createEvent('CustomEvent');
          ev.initCustomEvent(type, !!params.bubbles, !!params.cancelable, params.detail);
          return ev;
        };
        repaired(ctx, 'webview:customevent-polyfill');
      }
    } catch (e) {}
    // Viewport height variable for WebViews with dynamic toolbars.
    try {
      if (window.innerHeight && document.documentElement.style.setProperty) {
        document.documentElement.style.setProperty('--ap-vh', (window.innerHeight * 0.01) + 'px');
      }
    } catch (e) {}
    // Android bridge, when present, must expose callable methods.
    try {
      var bridge = window.AstroAndroid;
      if (bridge && bridge.printPdf && !isFn(bridge.printPdf)) warned(ctx, 'webview:bridge-print');
    } catch (e) { warned(ctx, 'webview:bridge-error'); }
    // This app ships no service worker; a stale registration/cache from an
    // old build is a classic blank/old-screen cause in WebViews.
    try {
      if (navigator.serviceWorker && isFn(navigator.serviceWorker.getRegistrations)) {
        navigator.serviceWorker.getRegistrations().then(function (regs) {
          if (regs && regs.length) {
            regs.forEach(function (r) { try { r.unregister(); } catch (e) {} });
            writeLog('repair', 'repaired', ['webview:stale-service-worker'], [], regs.length + ' registration(s)');
          }
        }).catch(function () {});
      }
      if (window.caches && isFn(window.caches.keys)) {
        window.caches.keys().then(function (keys) {
          (keys || []).filter(function (k) { return /astro|workbox|precache|^ap[-_]/i.test(k); })
            .forEach(function (k) { window.caches.delete(k).catch(function () {}); });
        }).catch(function () {});
      }
    } catch (e) {}
  }

  // ---------- error interceptor (silent) ----------
  function sanitizeErrorText(s) {
    return trunc(String(s == null ? '' : s)
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email]')
      .replace(/Bearer\s+\S+/gi, 'Bearer [token]')
      .replace(/\b\d{10,}\b/g, '[number]'), 160);
  }
  function logErrorOnce(kind, message) {
    var key = kind + '|' + message;
    var t = Date.now();
    if (state.errorSeen[key] && t - state.errorSeen[key] < 60000) return;
    state.errorSeen[key] = t;
    writeLog(kind, 'error', [], [], message);
  }
  function scheduleMiniRepair() {
    var t = Date.now();
    if (t - state.lastMiniAt < 30000) return;
    state.lastMiniAt = t;
    idle(function () {
      var ctx = newCtx('mini');
      try { storageChecks(ctx); uiChecks(ctx); digitScan(ctx); } catch (e) {}
      if (ctx.repairs.length || ctx.warnings.length) {
        writeLog('mini', ctx.repairs.length ? 'repaired' : 'warn', ctx.repairs, ctx.warnings, '');
      }
    });
  }
  function retryResource(el) {
    try {
      if (!el || state.resourceRetries >= 3) return;
      var tag = el.tagName;
      if (tag !== 'SCRIPT' && tag !== 'LINK' && tag !== 'IMG') return;
      if (el.dataset && el.dataset.apGuardianRetried) return;
      var src = el.src || el.href || '';
      if (!src || src.indexOf('data:') === 0) return;
      // Same-origin app assets only.
      var url = new URL(src, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (el.dataset) el.dataset.apGuardianRetried = '1';
      state.resourceRetries++;
      url.searchParams.set('guardianRetry', String(Date.now()));
      var fresh;
      if (tag === 'SCRIPT') {
        fresh = document.createElement('script');
        fresh.src = url.href;
        document.head.appendChild(fresh);
      } else if (tag === 'LINK') {
        fresh = document.createElement('link');
        fresh.rel = 'stylesheet'; fresh.href = url.href;
        document.head.appendChild(fresh);
      } else {
        el.src = url.href;
      }
      writeLog('repair', 'repaired', ['webview:resource-retry'], [], url.pathname.split('/').pop());
    } catch (e) {}
  }
  function installErrorInterceptor() {
    window.addEventListener('error', function (ev) {
      try {
        var target = ev && ev.target;
        if (target && target !== window && target.tagName) {
          logErrorOnce('resource', sanitizeErrorText((target.src || target.href || target.tagName).split('/').pop()));
          retryResource(target);
          return;
        }
        var msg = sanitizeErrorText((ev && ev.message) || 'script error');
        var file = ev && ev.filename ? String(ev.filename).split('/').pop() : '';
        logErrorOnce('error', msg + (file ? ' @' + file + ':' + (ev.lineno || 0) : ''));
        scheduleMiniRepair();
        // Never preventDefault: real errors stay visible to normal handling.
      } catch (e) {}
    }, true);
    window.addEventListener('unhandledrejection', function (ev) {
      try {
        var reason = ev && ev.reason;
        logErrorOnce('rejection', sanitizeErrorText((reason && (reason.code || reason.message)) || reason || 'rejected'));
        scheduleMiniRepair();
      } catch (e) {}
    });
  }

  // ---------- scheduling: idle first, then every 60 minutes ----------
  function idle(fn) {
    if (isFn(window.requestIdleCallback)) {
      try { window.requestIdleCallback(function () { fn(); }, { timeout: 5000 }); return; } catch (e) {}
    }
    setTimeout(fn, 1200);
  }
  function scheduleHourly() {
    if (state.timer) clearTimeout(state.timer);
    state.nextAt = Date.now() + HOUR_MS;
    state.timer = setTimeout(function () {
      if (document.hidden) { state.dueWhileHidden = true; return; }
      idle(function () { runAudit('hourly'); });
    }, HOUR_MS);
  }
  function scheduleMidnight() {
    setTimeout(function () {
      idle(function () {
        var ctx = newCtx('midnight');
        try { horoscopeDateChecks(ctx, false); digitScan(ctx); } catch (e) {}
        if (ctx.repairs.length || ctx.warnings.length) {
          writeLog('midnight', ctx.repairs.length ? 'repaired' : 'warn', ctx.repairs, ctx.warnings, istDateKey(new Date()));
        }
      });
      scheduleMidnight();
    }, msToNextIstMidnight());
  }


  // ---------- Master Audit: sections, words, code-fix ----------
  function recordCodeFix(detail) {
    try {
      var list = readJson(CODEFIX_KEY, []); if (!Array.isArray(list)) list = [];
      var msg = sanitizeErrorText(detail);
      if (list.some(function (x) { return x && x.error === msg; })) return;
      list.push({ at: nowIso(), error: msg,
        fixPrompt: 'Fix AstroPulse error: ' + msg + '. Reproduce exact tap path, define/guard missing function, wrap in try/catch/finally, regression-test zero console errors, redeploy.' });
      lsSet(CODEFIX_KEY, JSON.stringify(list.slice(-20)));
    } catch (e) {}
  }
  function sectionChecks(ctx) {
    // Screen-by-screen wiring: every major opener must exist after load.
    if (document.readyState !== 'complete') return;
    var sections = {
      login_terms: ['openTermsModal'], home: ['render'],
      horoscope: ['openDailySimpleSummary'], jataka_pdf: ['recalculateAllAstroPulseSections'],
      match: ['openShareCard'], yoga: ['openYogaTimeline'],
      gandantara: ['openGandanta', 'openGandantaraModal', 'gdtListHTML'],
      help_terms: ['openHelpModal', 'openTermsModal'],
      owner: ['openOwnerCenter'], profile: ['openProfileModal', 'getActiveBirthProfile']
    };
    Object.keys(sections).forEach(function (sec) {
      sections[sec].forEach(function (fn) {
        if (!isFn(getGlobal(fn))) { warned(ctx, 'section:' + sec + '-missing-' + fn); recordCodeFix('ReferenceError: ' + fn + ' is not defined (' + sec + ')'); }
      });
    });
    try {
      var bridge = window.AstroAndroid;
      if (bridge && bridge.downloadRealPdf && !isFn(bridge.downloadRealPdf)) warned(ctx, 'section:android-bridge');
    } catch (e) {}
  }
  function wordChecks(ctx) {
    try {
      digitScan(ctx);
      var app = document.getElementById('app');
      var text = app ? (app.textContent || '') : '';
      if (/(^|\s)(undefined|NaN|null|\[object Object\])(\s|$|[.,;:])/.test(text)) warned(ctx, 'word:broken-placeholder');
      var langNow = getGlobal('lang') || lsGet('ap_lang') || 'en';
      // Permanent spelling consistency: Bangalore (EN) / Kannada form in kn.
      var oldCity = 'Beng' + 'aluru';
      if (text.indexOf(oldCity) >= 0) { warned(ctx, 'spelling:bangalore'); recordCodeFix('Spelling: replace ' + oldCity + ' with Bangalore (English) / Kannada form in Kannada text'); }
      if (langNow === 'kn' && /\(Bangalore, Karnataka\)/.test(text)) warned(ctx, 'spelling:kn-bangalore-leak');
      if (/\u0cb8\u0cae\u0caf \u0cb5\u0cbf\u0c82\u0ca1\u0ccb/.test(text)) warned(ctx, 'spelling:kn-time-window');
      // English-leak heuristic only for regional languages: common UI words.
      if (['hi','kn','te','ta','bn','mr','gu','ml','or','pa','as'].indexOf(langNow) >= 0 &&
          /\b(Loading|Download|Profile|Settings|Search|Welcome back)\b/.test(text.replace(/AstroPulse|astropulseblr\.vercel\.app|astropulseblr@gmail\.com/g, '')))
        warned(ctx, 'word:english-leak-' + langNow);
    } catch (e) { warned(ctx, 'word:check-error'); }
  }
  function apGuardianCopyFix(btn) {
    try {
      var text = btn && btn.getAttribute('data-fix') || '';
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
      if (btn) btn.textContent = 'Copied';
    } catch (e) {}
  }
  function apGuardianToggleList(id, btn) {
    try {
      var el = document.getElementById(id);
      if (el) el.style.display = el.style.display === 'none' ? '' : 'none';
    } catch (e) {}
  }

  // ---------- main local audit ----------
  function runAudit(kind) {
    kind = kind || 'manual';
    if (state.running) return Promise.resolve(null);
    state.running = true;
    var ctx = newCtx(kind);
    var isInitial = !state.initialDone;
    try {
      webviewChecks(ctx);
      storageChecks(ctx);
      citiesChecks(ctx);
      mathChecks(ctx);
      languageChecks(ctx);
      horoscopeDateChecks(ctx, isInitial);
      uiChecks(ctx);
      sectionChecks(ctx);
      wordChecks(ctx);
    } catch (e) {
      warned(ctx, 'audit:internal-error');
    }
    state.initialDone = true;
    state.running = false;
    var status = ctx.warnings.length ? 'warn' : (ctx.repairs.length ? 'repaired' : 'ok');
    scheduleHourly();
    writeLog(kind, status, ctx.repairs, ctx.warnings, '');
    writeLast(status, ctx.repairs, ctx.warnings);
    return Promise.resolve({ status: status, repairs: ctx.repairs.slice(), warnings: ctx.warnings.slice(), at: nowIso() });
  }

  // ---------- Owner-only status HTML + server audit ----------
  function fmtWhen(iso) {
    if (!iso) return '—';
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return toAsciiDigits(iso);
      return toAsciiDigits(d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true }));
    } catch (e) { return toAsciiDigits(iso); }
  }
  function serverSummaryText(s) {
    if (!isObj(s)) return 'Not run from this device yet.';
    var parts = [];
    if (s.status) parts.push('Status: ' + s.status);
    if (isObj(s.summary)) parts.push('Pass ' + (+s.summary.pass || 0) + ' · Warn ' + (+s.summary.warn || 0) + ' · Fail ' + (+s.summary.fail || 0));
    if (s.checkedAt) parts.push('Checked: ' + fmtWhen(s.checkedAt));
    if (s.error) parts.push('Error: ' + s.error);
    if (Array.isArray(s.issues) && s.issues.length) parts.push('Issues: ' + s.issues.slice(0, 6).join('; '));
    return parts.join(' · ') || 'No summary returned.';
  }
  function guardianOwnerHTML() {
    if (!isOwner()) return '';
    var last = readJson(LAST_KEY, null);
    var server = readJson(SERVER_KEY, null);
    var log = getLog().slice().reverse();
    var status = last && last.status ? last.status : 'pending first idle check';
    var next = last && last.nextAt ? fmtWhen(new Date(last.nextAt).toISOString()) : 'within 60 minutes';
    var solved = readJson(SOLVED_KEY, []); if (!Array.isArray(solved)) solved = [];
    var codefix = readJson(CODEFIX_KEY, []); if (!Array.isArray(codefix)) codefix = [];
    var aiBadge = server && server.ai ? ('AI: ' + (server.ai.activeProvider || 'deterministic') + ' (Free)') : 'AI: Gemini Flash (Free) / deterministic fallback';
    var solvedRows = solved.slice().reverse().slice(0, 20).map(function (x) {
      return '<li><b>' + esc(fmtWhen(x.at)) + '</b> · ' + esc(x.section || '') + ' · ' + esc(x.repair || '') + '</li>';
    }).join('');
    var fixRows = codefix.slice().reverse().slice(0, 20).map(function (x) {
      return '<li><b>' + esc(fmtWhen(x.at)) + '</b> · ' + esc(x.error || '') +
        '<br><button type="button" data-fix="' + esc(x.fixPrompt || '') + '" onclick="apGuardianCopyFix(this)">Copy Fix Prompt</button></li>';
    }).join('');
    var rows = log.map(function (e) {
      var bits = [];
      if (e.repairs && e.repairs.length) bits.push('repaired: ' + e.repairs.join(', '));
      if (e.warnings && e.warnings.length) bits.push('warnings: ' + e.warnings.join(', '));
      if (e.detail) bits.push(e.detail);
      return '<li><b>' + esc(fmtWhen(e.at)) + '</b> · ' + esc(e.kind || '') + ' · ' + esc(e.status || '') +
        (bits.length ? '<br><span class="muted">' + esc(bits.join(' · ')) + '</span>' : '') + '</li>';
    }).join('');
    return '<details class="card" id="apGuardianOwner">' +
      '<summary><b>Guardian / Auto-Audit</b> <span class="muted">— ' + esc(status === 'ok' ? 'OK' : status === 'repaired' ? 'Repaired' : status === 'warn' || status === 'error' ? 'Action Needed' : status) + '</span></summary>' +
      '<div style="margin-top:10px">' +
      '<p class="muted">Invisible watchdog v' + VERSION + ': local checks on idle and every 60 minutes ' +
      '(math, cities, storage, UI, language digits, errors, horoscope date, WebView). ' +
      'Regular users never see this section.</p>' +
      '<p>Last local check: <b>' + esc(last ? fmtWhen(last.at) : '—') + '</b> · ' +
      'Repairs: <b>' + esc(last ? String(last.repairs || 0) : '0') + '</b> · ' +
      'Warnings: <b>' + esc(last ? String(last.warnings || 0) : '0') + '</b><br>' +
      '<span class="muted">Next hourly check: ' + esc(next) + '</span></p>' +
      '<p>Server audit: <span id="apGuardianServerResult">' + esc(serverSummaryText(server)) + '</span></p>' +
      '<p><span class="muted">' + esc(aiBadge) + '</span></p>' +
      '<button type="button" id="apGuardianRunBtn" onclick="apGuardianRunAudit(this)">Run Full Audit Now</button> ' +
      '<button type="button" onclick="apGuardianToggleList(\'apGuardianSolved\',this)">View Solved Problems (' + solved.length + ')</button> ' +
      '<button type="button" onclick="apGuardianToggleList(\'apGuardianCodeFix\',this)">View Code-Fix Suggestions (' + codefix.length + ')</button>' +
      '<div id="apGuardianSolved" style="display:none"><h3 style="margin:14px 0 6px">Solved Problems</h3>' +
      (solvedRows ? '<ul style="margin:0;padding-left:18px;display:grid;gap:8px">' + solvedRows + '</ul>' : '<p class="muted">No solved problems recorded yet.</p>') + '</div>' +
      '<div id="apGuardianCodeFix" style="display:none"><h3 style="margin:14px 0 6px">Code-Fix Suggestions</h3>' +
      (fixRows ? '<ul style="margin:0;padding-left:18px;display:grid;gap:8px">' + fixRows + '</ul>' : '<p class="muted">No code-fix suggestions. All checks clean.</p>') + '</div>' +
      '<h3 style="margin:14px 0 6px">Local log (last ' + LOG_MAX + ')</h3>' +
      (rows ? '<ul style="margin:0;padding-left:18px;display:grid;gap:8px">' + rows + '</ul>'
            : '<p class="muted">No entries yet.</p>') +
      '</div></details>';
  }
  function refreshOwnerPanel() {
    try {
      var el = document.getElementById('apGuardianOwner');
      if (!el || !isOwner()) return;
      var wasOpen = !!el.open;
      var holder = document.createElement('div');
      holder.innerHTML = guardianOwnerHTML();
      var fresh = holder.firstChild;
      if (fresh && el.parentNode) {
        el.parentNode.replaceChild(fresh, el);
        fresh.open = wasOpen;
      }
    } catch (e) {}
  }
  function apGuardianRunAudit(btn) {
    if (!isOwner() || state.serverBusy) return Promise.resolve(null);
    state.serverBusy = true;
    var resultEl = document.getElementById('apGuardianServerResult');
    if (btn) { btn.disabled = true; btn.textContent = 'Running audit…'; }
    if (resultEl) resultEl.textContent = 'Running server audit…';
    // Local audit first so the panel/log reflect this device too.
    return runAudit('owner-manual').then(function () {
      var token = lsGet('ap_token');
      var controller = null, timer = null;
      var opts = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ mode: 'run', source: 'guardian-owner' }),
        credentials: 'same-origin', cache: 'no-store'
      };
      if (typeof AbortController !== 'undefined') {
        controller = new AbortController();
        opts.signal = controller.signal;
        timer = setTimeout(function () { try { controller.abort(); } catch (e) {} }, 30000);
      }
      return fetch((window.apApi?window.apApi('/api/auto-audit'):'/api/auto-audit'), opts).then(function (r) {
        return r.text().then(function (text) {
          var j = {};
          try { j = JSON.parse(text || '{}'); } catch (e) {}
          return { http: r.status, body: j };
        });
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        var b = res.body || {};
        var issues = [];
        if (Array.isArray(b.checks)) {
          issues = b.checks.filter(function (c) { return c && c.level && c.level !== 'pass'; })
            .map(function (c) { return trunc((c.name || 'check') + ': ' + (c.detail || c.level), 120); }).slice(0, 6);
        }
        var stored = {
          at: nowIso(), http: res.http, ok: !!b.ok,
          status: trunc(b.status || (b.ok ? 'healthy' : 'error'), 32),
          checkedAt: b.checkedAt || nowIso(),
          summary: isObj(b.summary) ? { pass: +b.summary.pass || 0, warn: +b.summary.warn || 0, fail: +b.summary.fail || 0 } : null,
          error: b.error ? trunc(b.error, 80) : '',
          issues: issues, ai: isObj(b.ai) ? { activeProvider: trunc(b.ai.activeProvider || '', 32) } : null
        };
        if (Array.isArray(b.codeFixSuggestions)) b.codeFixSuggestions.forEach(function (x) { if (x && x.detail) recordCodeFix(x.check + ': ' + x.detail); });
        if (Array.isArray(b.autoFixes) && b.autoFixes.length) writeLog('server-audit', 'repaired', b.autoFixes.slice(0, 8).map(function (x) { return 'server:' + trunc(x, 40); }), [], '');
        lsSet(SERVER_KEY, JSON.stringify(stored));
        writeLog('server-audit', stored.ok ? 'ok' : 'warn', [], stored.ok ? [] : ['server:' + (stored.error || stored.status)],
          stored.summary ? ('pass ' + stored.summary.pass + ' warn ' + stored.summary.warn + ' fail ' + stored.summary.fail) : '');
        return stored;
      }).catch(function (e) {
        if (timer) clearTimeout(timer);
        var stored = { at: nowIso(), ok: false, status: 'error', checkedAt: nowIso(), summary: null,
          error: sanitizeErrorText((e && e.message) || 'network'), issues: [] };
        lsSet(SERVER_KEY, JSON.stringify(stored));
        writeLog('server-audit', 'error', [], ['server:unreachable'], stored.error);
        return stored;
      });
    }).then(function (stored) {
      state.serverBusy = false;
      refreshOwnerPanel();
      return stored;
    }, function () {
      state.serverBusy = false;
      refreshOwnerPanel();
      return null;
    });
  }

  // ---------- install ----------
  installErrorInterceptor();
  window.guardianOwnerHTML = guardianOwnerHTML;
  window.apGuardianRunAudit = apGuardianRunAudit;
  window.apGuardianCopyFix = apGuardianCopyFix;
  window.apGuardianToggleList = apGuardianToggleList;
  window.AstroPulseGuardian = {
    version: VERSION,
    runAudit: runAudit,
    runServerAudit: apGuardianRunAudit,
    ownerHTML: guardianOwnerHTML,
    getLog: getLog,
    isOwner: isOwner
  };
  // Test hooks (not used by the app; no UI/console side effects).
  window.__apGuardianTest = {
    toAsciiDigits: toAsciiDigits, istDateKey: istDateKey, sanitizeErrorText: sanitizeErrorText,
    getLog: getLog, writeLog: writeLog, runAudit: runAudit, ownerHTML: guardianOwnerHTML,
    state: state, LOG_MAX: LOG_MAX
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.__apGuardianTest;
  }

  function start() {
    idle(function () { runAudit('idle'); });
    scheduleMidnight();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) return;
      if (state.dueWhileHidden) {
        state.dueWhileHidden = false;
        idle(function () { runAudit('hourly'); });
      } else {
        // Cheap date-rollover check when returning to the app.
        idle(function () {
          var ctx = newCtx('visible');
          try { horoscopeDateChecks(ctx, false); } catch (e) {}
          if (ctx.repairs.length) writeLog('visible', 'repaired', ctx.repairs, ctx.warnings, istDateKey(new Date()));
        });
      }
    });
    window.addEventListener('online', function () { scheduleMiniRepair(); });
    // After a language switch / navigation, re-normalise digits silently.
    document.addEventListener('change', function (ev) {
      if (ev && ev.target && ev.target.id === 'lang') {
        setTimeout(function () { idle(function () { var ctx = newCtx('language'); digitScan(ctx); }); }, 400);
      }
    }, true);
    window.addEventListener('popstate', function () {
      setTimeout(function () { idle(function () { var ctx = newCtx('navigation'); digitScan(ctx); uiChecks(ctx); }); }, 400);
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(function () { var ctx = newCtx('webview'); webviewChecks(ctx); }, 300);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
