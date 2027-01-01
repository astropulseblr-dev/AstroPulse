// AstroPulse resilience: themed toasts, retrying API fetch, image compression,
// local-first profile sync queue. No browser popups anywhere in the app.
(function(){
'use strict';
var toastTimer=null;
function ensureToast(){
  var el=document.getElementById('apToast');
  if(!el){el=document.createElement('div');el.id='apToast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el);}
  return el;
}
window.showToast=function(message,type){
  try{
    var el=ensureToast();
    el.className='apToast show '+(type||'info');
    el.textContent=String(message==null?'':message);
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){el.className='apToast '+(type||'info')},4200);
  }catch(e){}
};
// Inline status banner inside a container (payment/profile forms).
window.showInlineStatus=function(containerId,message,type){
  var host=document.getElementById(containerId);
  if(!host){window.showToast(message,type);return null;}
  var el=document.getElementById(containerId+'Status');
  if(!el){el=document.createElement('div');el.id=containerId+'Status';host.insertBefore(el,host.firstChild);}
  el.className='apInlineStatus '+(type||'info');
  el.textContent=String(message==null?'':message);
  el.scrollIntoView({behavior:'smooth',block:'nearest'});
  return el;
};
window.setButtonBusy=function(btn,busy,label){
  if(!btn)return;
  if(busy){
    if(btn.dataset.apBusy==='1')return false;
    btn.dataset.apBusy='1';btn.dataset.apLabel=btn.innerHTML;
    btn.disabled=true;btn.classList.add('apBusy');
    btn.innerHTML='<span class="apSpinner" aria-hidden="true"></span>'+(label||'Please wait...');
    return true;
  }
  btn.disabled=false;btn.classList.remove('apBusy');delete btn.dataset.apBusy;
  if(btn.dataset.apLabel!=null){btn.innerHTML=btn.dataset.apLabel;delete btn.dataset.apLabel;}
  return true;
};
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
// Hard-timeout fetch: EVERY /api/backend call aborts at 4s by default so no
// screen can hang on "Loading..." (callers may pass a longer timeoutMs only
// for genuinely long work: AI answers, payment screenshot upload, PDF).
// keepalive reuses the connection; cache defaults to the browser/WebView
// HTTP cache (LOAD_DEFAULT) and is bypassed only when caller asks no-store.
window.fastFetch=function(url,options){
  options=options||{};
  var timeoutMs=options.timeoutMs||4000;
  var ctrl=(typeof AbortController!=='undefined')?new AbortController():null;
  var timer=ctrl?setTimeout(function(){try{ctrl.abort()}catch(e){}},timeoutMs):null;
  var init={method:options.method||'GET',headers:options.headers||{},credentials:'same-origin',keepalive:true,cache:options.cache||'default',signal:ctrl?ctrl.signal:undefined};
  if(options.body!=null)init.body=options.body;
  return fetch(url,init).finally(function(){if(timer)clearTimeout(timer)});
};
// Stale-while-revalidate: render last saved data instantly (0ms), refresh
// silently in background, never block the screen on the network.
window.apSWR=function(key,fetcher,onData){
  var cached=null;
  try{cached=JSON.parse(localStorage.getItem(key)||'null')}catch(e){}
  if(cached!=null&&onData)try{onData(cached,true)}catch(e){}
  var p;
  try{p=Promise.resolve(fetcher())}catch(e){p=Promise.reject(e)}
  return p.then(function(fresh){
    try{localStorage.setItem(key,JSON.stringify(fresh))}catch(e){}
    if(onData)try{onData(fresh,false)}catch(e){}
    return fresh;
  }).catch(function(err){
    if(cached!=null)return cached; // stale data beats a stuck screen
    throw err;
  });
};
// Retries network failures and transient 429/5xx up to 3 attempts total
// (initial + 2 retries) with 800ms delay, so cold starts never surface
// as a raw server error. Non-transient 4xx (validation/auth/duplicate) returns
// immediately. Callers pass idempotent payloads for retried actions.
window.apiFetchWithRetry=async function(url,payload,options){
  options=options||{};
  var attempts=Math.max(1,Math.min(3,options.attempts||2));
  var delay=options.delay==null?350:options.delay;
  var timeoutMs=options.timeoutMs||4000;
  var headers=Object.assign({'Content-Type':'application/json'},options.headers||{});
  var body=typeof payload==='string'?payload:JSON.stringify(payload||{});
  var lastErr=null;
  for(var i=0;i<attempts;i++){
    try{
      var r=await window.fastFetch(url,{method:options.method||'POST',headers:headers,body:body,timeoutMs:timeoutMs,cache:options.cache||'no-store'});
      var j={};try{j=await r.json()}catch(e){}
      if(r.ok)return j;
      var err=new Error(j.error||('http_'+r.status));
      err.code=j.error||('http_'+r.status);err.status=r.status;err.body=j;
      var transient=(r.status===429||r.status===502||r.status===503||r.status===504||(r.status>=500&&j.retryable));
      if(!transient||i===attempts-1)throw err;
      lastErr=err;
    }catch(e){
      if(e&&e.status&&!(e.status===429||e.status>=502))throw e;
      lastErr=e;
      if(i===attempts-1)throw (e&&e.code?e:Object.assign(new Error('network'),{code:'network'}));
    }
    await sleep(delay);
  }
  throw lastErr||Object.assign(new Error('network'),{code:'network'});
};
// Compress a payment screenshot to max 900px wide, JPEG 0.7, stepping
// quality/size down until the data URL is under 200 KB.
window.compressImageFile=function(file,maxBytes){
  maxBytes=maxBytes||190*1024;
  return new Promise(function(resolve){
    if(!file){resolve('');return;}
    var url;
    try{url=URL.createObjectURL(file)}catch(e){resolve('');return;}
    var img=new Image();
    img.onload=function(){
      try{
        var steps=[[900,0.7],[900,0.55],[760,0.5],[640,0.45],[520,0.4],[420,0.35]];
        var out='';
        for(var s=0;s<steps.length;s++){
          var maxW=steps[s][0],q=steps[s][1];
          var scale=Math.min(1,maxW/Math.max(1,img.naturalWidth||img.width));
          var c=document.createElement('canvas');
          c.width=Math.max(1,Math.round((img.naturalWidth||img.width)*scale));
          c.height=Math.max(1,Math.round((img.naturalHeight||img.height)*scale));
          var ctx=c.getContext('2d');
          ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
          ctx.drawImage(img,0,0,c.width,c.height);
          out=c.toDataURL('image/jpeg',q);
          // base64 payload bytes ~= (len - header) * 3/4
          var bytes=Math.floor((out.length-out.indexOf(',')-1)*0.75);
          if(bytes<=maxBytes)break;
        }
        URL.revokeObjectURL(url);
        resolve(out);
      }catch(e){try{URL.revokeObjectURL(url)}catch(_){}resolve('');}
    };
    img.onerror=function(){try{URL.revokeObjectURL(url)}catch(e){}resolve('');};
    img.src=url;
  });
};
// ---- Local-first profile sync queue ----
var QUEUE_KEY='ap_profile_sync_queue';
window.queueProfileSync=function(profile){
  try{localStorage.setItem(QUEUE_KEY,JSON.stringify({profile:profile,at:Date.now()}))}catch(e){}
};
window.clearProfileSyncQueue=function(){try{localStorage.removeItem(QUEUE_KEY)}catch(e){}};
window.pendingProfileSync=function(){
  try{var q=JSON.parse(localStorage.getItem(QUEUE_KEY)||'null');return q&&q.profile?q:null}catch(e){return null}
};
// Flush on load / reconnect. Uses the app's syncAccount() when available so
// server entitlements/payments merge exactly as a normal sync.
window.flushProfileSyncQueue=function(){
  if(!window.pendingProfileSync())return;
  if(typeof window.syncAccount==='function'&&window.session&&localStorage.getItem('ap_token')){
    Promise.resolve(window.syncAccount(false)).then(function(){
      // syncAccount swallows network errors; only clear when online attempt
      // completed while navigator reports online.
      if(navigator.onLine!==false)window.clearProfileSyncQueue();
    }).catch(function(){});
  }
};
window.addEventListener('online',function(){setTimeout(window.flushProfileSyncQueue,300)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(window.flushProfileSyncQueue,300)});
// Strict click-only row: collapsed by default, zero preview, one open per group.
window.clickRow=function(title,body,id){
  return '<details class="card horoCard clickRow"'+(id?' id="'+id+'"':'')+'><summary><span class="horoArrow" aria-hidden="true"></span><span>'+title+'</span></summary><div class="horoCardBody clickRowBody">'+body+'</div></details>';
};
document.addEventListener('toggle',function(e){
  var d=e.target;
  if(!d||!d.classList||!d.classList.contains('clickRow')||!d.open||!d.parentElement)return;
  d.parentElement.querySelectorAll(':scope > details.clickRow[open]').forEach(function(o){if(o!==d)o.open=false});
},true);

// ---- Single-overlay modal stack: swap, don't stack ----
// Only ONE modal visible at a time. Opening a modal from inside another
// hides the current one and pushes its name onto modalHistory; the
// top-left back button re-opens it, close/outside clears everything.
window.modalHistory=[];
window.apActiveModal=null;
var AP_MODAL_BOX={profile:'profileModal',pricing:'pricingModal',family:'familyModal',help:'helpModal',paidGuard:'paidGuardModal',authPrompt:'authPromptModal',aiHistory:'aiHistoryModal',shareCard:'shareCardModal',editProfile:'editProfileModal',downloads:'downloadsModal',pdfViewer:'pdfViewerModal',greeting:'greetingModal',yogaTimeline:'yogaTimelineModal',dashaTimeline:'dashaTimelineModal',gandanta:'gandantaModal',terms:'termsModal'};
var apModalReopen={},apModalRawClose={};
window.apModalRegister=function(name,reopen,rawClose){if(reopen)apModalReopen[name]=reopen;if(rawClose)apModalRawClose[name]=rawClose};
function apModalHideRaw(name){
  if(apModalRawClose[name]){try{apModalRawClose[name]()}catch(e){}}
  var el=document.getElementById(AP_MODAL_BOX[name]||'');if(el)el.innerHTML='';
}
window.apModalBeforeOpen=function(name,reopen,rawClose){
  window.apModalRegister(name,reopen,rawClose);
  if(window.apActiveModal&&window.apActiveModal!==name){
    var prev=window.apActiveModal;
    apModalHideRaw(prev);
    if(window.modalHistory[window.modalHistory.length-1]!==prev)window.modalHistory.push(prev);
  }
  window.apActiveModal=name;
  if(document.body)document.body.classList.add('modalOpen');
};
window.apModalBackHTML=function(){
  if(!window.modalHistory.length)return '';
  var label='Back';try{if(typeof t==='function')label=t('back')||label}catch(e){}
  return '<button type="button" class="modalBack ghost" aria-label="'+label+'" title="'+label+'" onclick="apModalBack()">\u2190</button>';
};
window.apModalBack=function(){
  var prev=window.modalHistory.pop();
  if(window.apActiveModal)apModalHideRaw(window.apActiveModal);
  window.apActiveModal=null;
  if(prev&&apModalReopen[prev]){apModalReopen[prev]();return}
  if(document.body)document.body.classList.remove('modalOpen');
};
// Close (X / outside tap / continue): clear history, close everything.
window.apModalClose=function(name){
  window.modalHistory.length=0;
  Object.keys(AP_MODAL_BOX).forEach(apModalHideRaw);
  window.apActiveModal=null;
  if(document.body)document.body.classList.remove('modalOpen');
};
window.apCloseAllModals=window.apModalClose;
})();
