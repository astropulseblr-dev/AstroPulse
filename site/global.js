// AstroPulse global platform: worldwide places/timezones, language suggestion,
// ayanamsha/system switcher, Western wheel/aspects, East Indian chart,
// divisional charts, Moon phase, Tarot, AI personas, Western synastry.
// Loaded before main script; helpers run after app globals exist. Offline only.
const APG_L={en:{country:'Country',state:'State / Province',city:'Birth City',searchPlace:'Search any city worldwide',globalTools:'Global Astrology',western:'Western Tropical',big3:'Big 3 (Sun · Moon · Rising)',aspects:'Planetary Aspects',moonPhase:'Moon Phase & Daily Ritual',tarot:'Daily Tarot Pull',tarotTap:'Tap the card to reveal today\'s guidance',reversed:'Reversed',upright:'Upright',synastry:'Western Synastry (Compatibility)',divisional:'Divisional Charts (Shodashvarga)',settings:'Chart Settings',ayanamsha:'Ayanamsha / System',east:'East Indian',westWheel:'Western Wheel',persona:'AI Specialist',illumination:'Illumination',waxing:'Waxing',waning:'Waning'}};
function apg(k){return (APG_L[lang]||APG_L.en)[k]||APG_L.en[k]||k}
// ---------- Places ----------
function apPlaces(){const out=[];
if(typeof IN_CITIES!=='undefined')for(const c of IN_CITIES)out.push({city:c[0],state:c[1],country:'India',lat:c[2],lon:c[3],tz:'Asia/Kolkata'});
if(typeof WORLD_CITIES!=='undefined')for(const c of WORLD_CITIES)out.push({city:c[0],state:c[1],country:c[2],lat:c[3],lon:c[4],tz:c[5]});
return out}
function apCountries(){const seen={};for(const p of apPlaces())seen[p.country]=1;
const list=Object.keys(seen).sort();return ['India',...list.filter(c=>c!='India')]}
function apStates(country){const seen={};for(const p of apPlaces())if(p.country==country)seen[p.state]=1;
const list=Object.keys(seen).sort();
if(country=='India')return ['Karnataka',...list.filter(s=>s!='Karnataka')];return list}
function apCities(country,state){return apPlaces().filter(p=>p.country==country&&p.state==state).sort((a,b)=>a.city.localeCompare(b.city))}
function resolvePlace(p){p=Object.assign({},p||{});if(/^(bengaluru|bangalore)$/i.test(String(p.city||'').split(',')[0].trim())){p.city='Bangalore';p.state=p.state||'Karnataka';p.country=p.country||'India';if(!isFinite(parseFloat(p.lat)))p.lat=12.9716;if(!isFinite(parseFloat(p.lon)))p.lon=77.5946;p.tz=p.tz||'Asia/Kolkata'}
const places=apPlaces();
let hit=null;
if(typeof p.lat=='number'&&typeof p.lon=='number'&&p.city)return{city:p.city,state:p.state||'',country:p.country||'',lat:p.lat,lon:p.lon,tz:p.tz||'Asia/Kolkata',exact:true};
if(p.city&&p.state)hit=places.find(x=>x.city.toLowerCase()==String(p.city).toLowerCase()&&x.state.toLowerCase()==String(p.state).toLowerCase()&&(!p.country||x.country.toLowerCase()==String(p.country).toLowerCase()));
if(!hit&&p.city&&p.country)hit=places.find(x=>x.city.toLowerCase()==String(p.city).toLowerCase()&&x.country.toLowerCase()==String(p.country).toLowerCase());
if(!hit&&p.city){const q=String(p.city).toLowerCase().split(',')[0].trim();
hit=places.find(x=>x.city.toLowerCase()==q)||places.filter(x=>x.city.toLowerCase().startsWith(q)).sort((a,b)=>a.city.length-b.city.length)[0]
||places.filter(x=>x.city.toLowerCase().includes(q)||q.includes(x.city.toLowerCase())).sort((a,b)=>a.city.length-b.city.length)[0]}
if(hit)return hit;
return{city:p.city||'Bangalore',state:p.state||'Karnataka',country:p.country||'India',
lat:(typeof p.lat=='number'?p.lat:12.9716),lon:(typeof p.lon=='number'?p.lon:77.5946),tz:p.tz||'Asia/Kolkata'}}
// ---------- Timezone conversion (Intl, historical DST) ----------
function tzOffsetMs(date,tz){try{
const dtf=new Intl.DateTimeFormat('en-US',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
const parts={};for(const x of dtf.formatToParts(date))parts[x.type]=x.value;
let hh=+parts.hour;if(hh==24)hh=0;
const asUTC=Date.UTC(+parts.year,+parts.month-1,+parts.day,hh,+parts.minute,+parts.second);
return asUTC-date.getTime()}catch(e){return 330*60000}}
function zonedTimeToUtc(y,m,d,hh,mm,tz){tz=tz||'Asia/Kolkata';
let guess=Date.UTC(y,m-1,d,hh,mm);
// Two passes settle DST transitions correctly for ordinary local times.
for(let i=0;i<2;i++)guess=Date.UTC(y,m-1,d,hh,mm)-tzOffsetMs(new Date(guess),tz);
return new Date(guess)}
function fmtInTz(date,tz){try{return new Intl.DateTimeFormat(LOCALE[lang]||'en-IN',{timeZone:tz,day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}).format(date)}catch(e){return date.toISOString()}}
// ---------- Language suggestion ----------
const AP_STATE_LANG={'Karnataka':['kn','ಕನ್ನಡ'],'Andhra Pradesh':['te','తెలుగు'],'Telangana':['te','తెలుగు'],'Tamil Nadu':['ta','தமிழ்'],'Kerala':['ml','മലയാളം'],'Maharashtra':['mr','मराठी'],'Gujarat':['gu','ગુજરાતી'],'West Bengal':['bn','বাংলা'],'Odisha':['or','ଓଡ଼ିଆ'],'Punjab':['pa','ਪੰਜਾਬੀ'],'Assam':['as','অসমীয়া']};
const AP_COUNTRY_LANG={'Spain':['es','Español'],'Mexico':['es','Español'],'Argentina':['es','Español'],'Chile':['es','Español'],'Peru':['es','Español'],'Colombia':['es','Español'],'France':['fr','Français'],'Belgium':['fr','Français'],'Germany':['de','Deutsch'],'Austria':['de','Deutsch'],'Brazil':['pt','Português'],'Portugal':['pt','Português'],'United Arab Emirates':['ar','العربية'],'Saudi Arabia':['ar','العربية'],'Qatar':['ar','العربية'],'Kuwait':['ar','العربية'],'Oman':['ar','العربية'],'Bahrain':['ar','العربية'],'Egypt':['ar','العربية'],'Morocco':['ar','العربية'],'Iraq':['ar','العربية'],'Japan':['ja','日本語'],'China':['zh','中文'],'Taiwan':['zh','中文'],'Singapore':['zh','中文'],'Indonesia':['id','Bahasa Indonesia'],'Malaysia':['id','Bahasa Melayu']};
function langSuggestion(country,state){const s=(country=='India'&&AP_STATE_LANG[state])||AP_COUNTRY_LANG[country];
if(!s||s[0]==lang)return '';
return `<button type="button" class="ghost langSuggestBtn" onclick="setLang('${s[0]}')">Switch language to ${s[1]}?</button>`}
function placeSelectorHTML(p,locked){const place=resolvePlace(p&&p.city?p:{city:'Bangalore',state:'Karnataka',country:'India'});
const countries=apCountries(),states=apStates(place.country),cities=apCities(place.country,place.state);
const dis=locked?'disabled':'';
return `<div class="placeSelector"><div class="placeField placeSearchField"><label for="psearch">${apg('searchPlace')}</label><input id="psearch" list="cityList" placeholder="Bangalore / Dubai / New York" ${dis} onchange="apPlaceSearch(this.value)"></div>
<div class="placeField"><label for="pcountry">${apg('country')}</label><select id="pcountry" ${dis} onchange="apPlaceCascade('country')">${countries.map(c=>`<option ${c==place.country?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
<div class="placeField"><label for="pstate">${apg('state')}</label><select id="pstate" ${dis} onchange="apPlaceCascade('state')">${states.map(s=>`<option ${s==place.state?'selected':''}>${esc(s)}</option>`).join('')}</select></div>
<div class="placeField"><label for="pcitysel">${apg('city')}</label><select id="pcitysel" ${dis} onchange="apPlaceCascade('city')">${cities.map(c=>`<option value="${esc(c.city)}" ${c.city==place.city?'selected':''}>${esc(c.city)}</option>`).join('')}</select></div>
<input id="pc" type="hidden" value="${esc(place.city)}">
<p class="muted placeInfo" id="placeInfo">${esc(place.city)}, ${esc(place.state)}, ${esc(place.country)} · ${esc(place.tz)} · ${digits(place.lat.toFixed(4))}, ${digits(place.lon.toFixed(4))}</p>
<div id="langSuggest" class="langSuggest">${langSuggestion(place.country,place.state)}</div>${cityDatalist()}</div>`}
function apPlaceCascade(level){const country=document.getElementById('pcountry').value;
let state=document.getElementById('pstate').value;
if(level=='country'){state=apStates(country)[0];
document.getElementById('pstate').innerHTML=apStates(country).map(s=>`<option>${esc(s)}</option>`).join('')}
const cities=apCities(country,state);
const sel=document.getElementById('pcitysel');
if(level!='city')sel.innerHTML=cities.map(c=>`<option value="${esc(c.city)}">${esc(c.city)}</option>`).join('');
const place=resolvePlace({city:sel.value,state,country});
document.getElementById('pc').value=place.city;
document.getElementById('placeInfo').textContent=place.city+', '+place.state+', '+place.country+' · '+place.tz+' · '+place.lat.toFixed(4)+', '+place.lon.toFixed(4);
document.getElementById('langSuggest').innerHTML=langSuggestion(country,state)}
function apPlaceSearch(v){const place=resolvePlace({city:String(v||'').split(',')[0]});
const cEl=document.getElementById('pcountry'),sEl=document.getElementById('pstate'),cityEl=document.getElementById('pcitysel');
if(!cEl)return;cEl.value=place.country;
sEl.innerHTML=apStates(place.country).map(s=>`<option ${s==place.state?'selected':''}>${esc(s)}</option>`).join('');
cityEl.innerHTML=apCities(place.country,place.state).map(c=>`<option value="${esc(c.city)}" ${c.city==place.city?'selected':''}>${esc(c.city)}</option>`).join('');
apPlaceCascade('city')}
// ---------- Ayanamsha / system ----------
function apAyanMode(){return localStorage.getItem('ap_ayan')||'lahiri'}
function setAyanMode(v){localStorage.setItem('ap_ayan',v);render()}
function ayanValue(date){const lah=lahiriAyanamsha(date),mode=apAyanMode();
// KP (Krishnamurti) is about 5'48" less than Lahiri; Raman about 1°26'48" less.
if(mode=='kp')return lah-0.0967;if(mode=='raman')return lah-1.4467;return lah}
function chartSettingsCard(){const mode=apAyanMode(),style=(typeof chartStyle=='function')?chartStyle():'south';
return `<div class="card"><h2>${apg('settings')}</h2>
<label>${apg('ayanamsha')}</label><select id="ayanSel" onchange="setAyanMode(this.value)">
<option value="lahiri" ${mode=='lahiri'?'selected':''}>Vedic Sidereal — Chitrapaksha / Lahiri (Default)</option>
<option value="kp" ${mode=='kp'?'selected':''}>Vedic Sidereal — KP (Krishnamurti)</option>
<option value="raman" ${mode=='raman'?'selected':''}>Vedic Sidereal — Raman</option></select>
<p class="muted">${apf('chartStyle')}: ${['south','north','east','west'].map(s=>`<button class="${style==s?'':'ghost'}" onclick="setChartStyle('${s}')">${s=='south'?apf('south'):s=='north'?apf('north'):s=='east'?apg('east'):apg('westWheel')}</button>`).join(' ')}</p>
<p class="muted">Western Tropical Big 3, wheel and aspects are in Explore All Tools → Global Astrology. Chinese Zodiac is in Specialized Reports.</p></div>`}
// ---------- Western tropical ----------
const WEST_SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
function westernChart(p){const utc=birthUtc(p),place=resolvePlace(p);
const planets={};for(const n of['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn']){
const lon=tropLon(n,utc);planets[n]={name:n,lon,sign:Math.floor(lon/30),deg:lon%30,retro:isRetrograde(n,utc)}}
// Tropical ascendant = sidereal lagna + ayanamsha (same instant/place).
const c=chart(p);const rising=p.unknownTime?planets.Moon.lon:norm360(c.lagnaLon+ayanValue(utc));
return{utc,place,planets,rising,risingSign:Math.floor(rising/30),
big3:{sun:planets.Sun.sign,moon:planets.Moon.sign,rising:Math.floor(rising/30)}}}
function westernAspects(planets){const defs=[[0,'Conjunction',8,'fusion and intensity'],[60,'Sextile',4,'opportunity and ease'],[90,'Square',6,'friction that builds strength'],[120,'Trine',6,'flow and natural talent'],[180,'Opposition',8,'polarity and balance']];
const names=Object.keys(planets),out=[];
for(let i=0;i<names.length;i++)for(let j=i+1;j<names.length;j++){
let d=Math.abs(planets[names[i]].lon-planets[names[j]].lon)%360;if(d>180)d=360-d;
for(const[ang,label,orb,meaning]of defs)if(Math.abs(d-ang)<=orb)
out.push({a:names[i],b:names[j],aspect:label,angle:ang,orb:Math.abs(d-ang),meaning})}
return out.sort((x,y)=>x.orb-y.orb)}
function westernWheelSVG(w,title){const cx=200,cy=200,R=180,r2=128;
let s=`<svg viewBox="0 0 400 400" class="jChart" role="img" aria-label="${esc(title||'Western Natal Wheel')}">`;
s+=`<circle cx="${cx}" cy="${cy}" r="${R}" class="jCell"/><circle cx="${cx}" cy="${cy}" r="${r2}" fill="none" stroke="#c9a227"/>`;
// Ascendant on the left (180° screen), signs run counter-clockwise.
const pt=(lon,rad)=>{const a=(180-(lon-w.rising))*Math.PI/180;return[cx+rad*Math.cos(a),cy-rad*Math.sin(a)]};
for(let i=0;i<12;i++){const[x1,y1]=pt(i*30,r2),[x2,y2]=pt(i*30,R);
s+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#c9a227" stroke-width="1"/>`;
const[tx,ty]=pt(i*30+15,(R+r2)/2);
s+=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" class="jSignName">${WEST_SIGNS[i].slice(0,3)}</text>`}
for(const n in w.planets){const[x,y]=pt(w.planets[n].lon,r2-24);
s+=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="jPlanet">${esc(jAbbr(n))}${w.planets[n].retro?'℞':''}</text>`}
const[ax,ay]=pt(w.rising,R-8);
s+=`<text x="${ax.toFixed(1)}" y="${ay.toFixed(1)}" class="jPlanet">ASC</text>`;
s+=`<text x="${cx}" y="${cy-6}" class="jCenterTitle">Western</text><text x="${cx}" y="${cy+16}" class="jCenterSub">Tropical Natal Wheel</text></svg>`;
return `<div class="jChartBox"><h3>${esc(title||apg('westWheel'))}</h3>${s}</div>`}
function westernCard(p){const w=westernChart(p),aspects=westernAspects(w.planets);
return `<div class="card"><h2>${apg('western')}</h2>
<p><span class="pill goldPill">☀ Sun: ${WEST_SIGNS[w.big3.sun]}</span><span class="pill goldPill">☽ Moon: ${WEST_SIGNS[w.big3.moon]}</span><span class="pill goldPill">↑ Rising: ${WEST_SIGNS[w.big3.rising]}</span></p>
<p class="muted">${apg('big3')} · ${esc(w.place.city)}, ${esc(w.place.country)} · ${esc(w.place.tz)}</p>
<div class="jCharts">${westernWheelSVG(w)}</div>
<h3>${apg('aspects')}</h3>${aspects.length?aspects.map(a=>`<p><button class="ghost" onclick="showToast('${a.a} ${a.aspect} ${a.b}: ${a.meaning}. Orb ${a.orb.toFixed(1)}°.')">${planetName(a.a)} ${a.aspect} ${planetName(a.b)}</button> <span class="muted">${num(a.angle)}° · orb ${digits(a.orb.toFixed(1))}° — ${a.meaning}</span></p>`).join(''):'<p class="muted">No major aspects within orb.</p>'}
<p class="muted">Tap an aspect to read its meaning. Tropical positions, no ayanamsha.</p></div>`}
// ---------- East Indian chart ----------
function jEastChart(title,center,signOf,lagnaSign){
// East Indian (Bengali) style: square with corner triangles; houses fixed,
// Lagna house at top-middle-left triangle sequence simplified to a 4x4
// perimeter layout with diagonal corner cells, sign numbers shown.
const order=[11,0,1,2,10,null,null,3,9,null,null,4,8,7,6,5]; // sign index per cell, Pisces top-left going clockwise
const lagnaAbbr={en:'Lg',hi:'लग्न',kn:'ಲ',te:'ల',ta:'ల',bn:'ল',mr:'लग्न',gu:'લ',ml:'ല',or:'ଲ',pa:'ਲ',as:'ল'}[lang]||'Lg';
let cells='';
for(let i=0;i<16;i++){const col=i%4,row=Math.floor(i/4),x=col*100,y=row*100,s=order[i];
if(s===null){if(i==5)cells+=`<rect x="${x}" y="${y}" width="200" height="200" class="jCell"/><text x="200" y="196" class="jCenterTitle">${esc(title)}</text><text x="200" y="218" class="jCenterSub">${esc(center)}</text>`;continue}
const items=J_PLANETS.filter(n=>signOf(n)===s).map(n=>jAbbr(n)+(window._jNatal&&window._jNatal[n]&&window._jNatal[n].retro?'℞':''));
if(s===lagnaSign)items.unshift(lagnaAbbr);
const lines=[];for(let k=0;k<items.length;k+=2)lines.push(items.slice(k,k+2).join(' '));
const corner=(row==0||row==3)&&(col==0||col==3);
cells+=`<rect x="${x+1}" y="${y+1}" width="98" height="98" class="jCell"/>`+
(corner?`<path d="M${x+1} ${y+1} L${x+99} ${y+99} M${x+99} ${y+1} L${x+1} ${y+99}" stroke="#c9a227" stroke-width="1" fill="none"/>`:'')+
`<text x="${x+50}" y="${y+24}" class="jSignName">${num(s+1)}</text>`+
lines.map((l,k)=>`<text x="${x+50}" y="${y+46+k*17}" class="jPlanet">${esc(l)}</text>`).join('')}
return `<div class="jChartBox"><h3>${title} · ${apg('east')}</h3><svg viewBox="0 0 400 400" class="jChart" role="img" aria-label="${esc(title)}">${cells}</svg></div>`}
// ---------- Divisional charts ----------
function divisionalSign(sid,div){sid=norm360(sid);const sign=Math.floor(sid/30),deg=sid%30;
const part=Math.floor(deg/(30/div));
switch(div){
case 1:return sign;
case 2:{const odd=sign%2==0;return deg<15?(odd?4:3):(odd?3:4)} // Hora: Leo/Cancer
case 3:return (sign+part*4)%12; // Drekkana
case 4:return (sign+part*3)%12; // Chaturthamsha
case 7:return ((sign%2==0?sign:(sign+6)%12)+part)%12; // Saptamsha
case 9:return navamshaSign(sid);
case 10:return ((sign%2==0?sign:(sign+8)%12)+part)%12; // Dashamsha
case 12:return (sign+part)%12; // Dwadashamsha
case 60:return (sign+part)%12; // Shashtiamsha (sign+part convention)
default:return sign}}
const DIVISIONS=[[1,'D1 Rashi'],[2,'D2 Hora'],[3,'D3 Drekkana'],[4,'D4 Chaturthamsha'],[7,'D7 Saptamsha'],[9,'D9 Navamsha'],[10,'D10 Dashamsha (Career)'],[12,'D12 Dwadashamsha'],[60,'D60 Shashtiamsha']];
let apDivision=1;
function setDivision(v){if(![1,9].includes(+v)&&!requirePaidPlan('level3','advanced')){render();return}apDivision=+v;render()}
function divisionalCard(p,c){const utc=birthUtc(p),natal=transits(utc,c.rashi);
window._jNatal=natal;
const lagnaDiv=divisionalSign(c.lagnaLon,apDivision);
return `<div class="card"><h3>${apg('divisional')}</h3>
<label>Division</label><select id="divSel" onchange="setDivision(this.value)">${DIVISIONS.map(d=>`<option value="${d[0]}" ${apDivision==d[0]?'selected':''}>${d[1]}</option>`).join('')}</select>
${chartToggleHTML()}<div class="jCharts">${jStyledChart('D'+num(apDivision),rashiName(c.rashi),n=>divisionalSign(natal[n].lon,apDivision),lagnaDiv)}</div>
<p class="muted">${DIVISIONS.find(d=>d[0]==apDivision)[1]} · Lagna: ${rashiName(lagnaDiv)}</p></div>`}
// ---------- Moon phase + Tarot ----------
function moonPhase(date){date=date||new Date();
const elong=norm360(moonLon(date)-sunLon(date));
const illum=(1-Math.cos(elong*Math.PI/180))/2*100;
const names=['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
const idx=Math.floor(((elong+22.5)%360)/45);
const rituals=['Set a clear intention and write one goal for this lunar cycle.','Take the first small step toward your intention today.','Push through one obstacle with a decisive action.','Refine your plan and prepare for results.','Celebrate progress, express gratitude, and release what is complete.','Share your results and help someone today.','Forgive, declutter, and let go of one burden.','Rest, reflect, and meditate before the new cycle.'];
return{elong,illumination:illum,name:names[idx],waxing:elong<180,ritual:rituals[idx]}}
const TAROT_MAJOR=['The Fool','The Magician','The High Priestess','The Empress','The Emperor','The Hierophant','The Lovers','The Chariot','Strength','The Hermit','Wheel of Fortune','Justice','The Hanged Man','Death','Temperance','The Devil','The Tower','The Star','The Moon','The Sun','Judgement','The World'];
function tarotDeck(){const deck=TAROT_MAJOR.map(n=>({name:n,suit:'Major Arcana'}));
for(const suit of['Wands','Cups','Swords','Pentacles'])
for(const rank of['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'])
deck.push({name:rank+' of '+suit,suit});
return deck}
function dailyTarot(date,seedText){date=date||new Date();
const key=istDateKey(date)+'|'+(seedText||'');
let h=2166136261;for(let i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619)}
h=h>>>0;const deck=tarotDeck();
const card=deck[h%78],reversed=((h>>8)%4)==0;
const guidance={ 'Major Arcana':'A major life theme is highlighted today; act consciously and trust the lesson.',
Wands:'Energy and initiative favour bold, creative action today.',
Cups:'Lead with compassion; relationships and intuition guide you today.',
Swords:'Think clearly, speak truthfully, and resolve one mental knot today.',
Pentacles:'Focus on practical work, money, health, and steady progress today.'};
return{...card,reversed,meaning:(reversed?'Reversed: turn inward and review before acting. ':'Upright: ')+guidance[card.suit]}}
let apTarotRevealed=false;
function revealTarot(){apTarotRevealed=true;render()}
function moonTarotCard(p){const mp=moonPhase(),tarot=dailyTarot(new Date(),p?p.name+p.dob:'');
const shadow=mp.waxing?`inset ${Math.round((100-mp.illumination)/100*34)}px 0 0 0 #0a1030`:`inset -${Math.round((100-mp.illumination)/100*34)}px 0 0 0 #0a1030`;
return `<div class="apMoonTarot">
<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
<div style="width:72px;height:72px;border-radius:50%;background:#f2c94c;box-shadow:${shadow};border:2px solid #c9a227"></div>
<div><b>${mp.name}</b> · ${apg('illumination')}: ${num(Math.round(mp.illumination))}% · ${mp.waxing?apg('waxing'):apg('waning')}
<p class="muted" style="margin:4px 0">${mp.ritual}</p></div></div>
<h3>${apg('tarot')}</h3>
${apTarotRevealed?`<div class="apTarotReveal"><div style="font-size:34px">✦</div><h3>${esc(tarot.name)}${tarot.reversed?' · '+apg('reversed'):''}</h3><p class="muted">${esc(tarot.suit)} · ${tarot.reversed?apg('reversed'):apg('upright')}</p><p>${esc(tarot.meaning)}</p></div>`
:`<button class="apTarotBtn" onclick="revealTarot()" style="font-size:34px">✦<br><span style="font-size:13px">${apg('tarotTap')}</span></button>`}
</div>`}
// ---------- AI personas ----------
const AI_PERSONAS=[['vedic','Vedic Pandit','Traditional Jyotish guidance with practical remedies.'],
['love','Love & Marriage Guide','Relationships, compatibility, spouse and marriage timing.'],
['career','Career & Wealth Strategist','Jobs, business, promotion, money timing and strategy.'],
['western','Western & Tarot Guide','Western tropical aspects, psychology and Tarot-style reflection.'],
['prashna','Prashna (Instant Horary)','Answer from the live Prashna chart for this exact moment and city.']];
function aiPersona(){return localStorage.getItem('ap_persona')||'vedic'}
function setPersona(v){localStorage.setItem('ap_persona',v);render()}
function personaPills(){const cur=aiPersona();
return `<p class="muted">${apg('persona')}</p><div class="chips">${AI_PERSONAS.map(x=>`<button type="button" class="${cur==x[0]?'':'ghost'}" onclick="setPersona('${x[0]}')">${x[1]}</button>`).join('')}</div>`}
function personaInstruction(){const x=AI_PERSONAS.find(a=>a[0]==aiPersona())||AI_PERSONAS[0];
return 'Persona: '+x[1]+' — '+x[2]}
function prashnaSummary(){const now=new Date(),p=profile(),place=resolvePlace(p||{});
const lag=lagnaLon(now,place.lat,place.lon),janma=Math.floor(lag/30);
const tr=transits(now,janma);
return 'Prashna chart '+now.toISOString()+' at '+place.city+', '+place.country+' ('+place.tz+'); Prashna Lagna: '+RASHI[janma]+'; planets from Prashna Lagna: '+['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn','Rahu','Ketu'].map(n=>n+' in '+RASHI[tr[n].rashi]+', house '+tr[n].house).join('; ')}
// ---------- Western synastry ----------
function westernSynastry(p1,p2){const w1=westernChart(p1),w2=westernChart(p2);
const defs=[[0,'Conjunction',8,6],[60,'Sextile',4,8],[90,'Square',6,-6],[120,'Trine',6,10],[180,'Opposition',8,-4]];
const out=[];let score=55;
for(const a in w1.planets)for(const b in w2.planets){
let d=Math.abs(w1.planets[a].lon-w2.planets[b].lon)%360;if(d>180)d=360-d;
for(const[ang,label,orb,pts]of defs)if(Math.abs(d-ang)<=orb){
const weight=(['Sun','Moon','Venus','Mars'].includes(a)&&['Sun','Moon','Venus','Mars'].includes(b))?1.5:0.7;
score+=pts*weight;out.push({a,b,aspect:label,orb:Math.abs(d-ang)})}}
score=Math.max(0,Math.min(100,Math.round(score)));
return{score,aspects:out.sort((x,y)=>x.orb-y.orb).slice(0,12),
verdict:score>=75?'Strong harmony':score>=55?'Good compatibility':score>=40?'Moderate — workable with effort':'Challenging — patience needed'}}
function synastryCard(boy,girl){if(!boy||!girl||!boy.dob||!girl.dob)return '';
const s=westernSynastry(boy,girl);
return `<div class="card"><h2>${apg('synastry')}</h2>
<p><span class="pill goldPill">${num(s.score)} / ${num(100)}</span> <b>${s.verdict}</b></p>
${s.aspects.map(a=>`<p>${planetName(a.a)} ${a.aspect} ${planetName(a.b)} <span class="muted">orb ${digits(a.orb.toFixed(1))}°</span></p>`).join('')}
<p class="muted">Tropical synastry aspects between both natal charts. Score is an AstroPulse aspect model, not a classical measure. See Explore All Tools for Ashtakoota, 10-Porutham, Chinese and Name matching.</p></div>`}
