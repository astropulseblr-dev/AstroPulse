// Flagship Vedic features — click-only, collapsed rows, offline math.
function flRow(title,body,lock){return `<details class="flRow clickRow"><summary><span class="flArrow">▶</span> ${title}${lock?lockBadge(lock):''}</summary><div class="flBody">${body}</div></details>`}
function flLocked(tier,name){return `<p class="muted">🔒 ${fl('lockedTap')}</p><button type="button" onclick="requirePaidPlan('${tier}','${esc(name)}')">${gtxt('viewPlans')}</button>`}
function flTable(rows,head){return `<div class="flTableWrap"><table>${head?`<tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`}
function flDeg(lon){const d=norm360(lon)%30;return num(Math.floor(d))+'°'+digits(String(Math.floor((d%1)*60)).padStart(2,'0'))+'′'}
// ---------- 1. Muhurat Finder ----------
let apMuhOcc='vehicle',apMuhOut='';
function setMuhOcc(v){apMuhOcc=v;apMuhOut='';render()}
const FL_OCC={vehicle:{days:[1,3,4,5],tithi:[2,3,5,7,10,11,13]},business:{days:[3,4,5],tithi:[2,3,5,7,10,11]},griha:{days:[1,3,4,5],tithi:[2,3,5,7,10,11,12,13]},marriage:{days:[1,3,4,5],tithi:[2,3,5,7,10,11,12,13]},travel:{days:[1,3,4,5,6],tithi:[2,3,5,7,10,11,13]},interview:{days:[1,2,3,4,5],tithi:[2,3,5,7,10,11]},property:{days:[2,3,4,5,6],tithi:[2,3,5,7,10,11,12,13]}};
function muhuratScan(p,occKey){const c=chart(p),occ=FL_OCC[occKey]||FL_OCC.vehicle,out=[];const now=istParts(new Date());
for(let i=0;i<30;i++){const date=istNoon(now.y,now.m,now.d+i),pa=panchanga(date,c.coords),tr=transits(date,c.rashi);
const tara=((pa.nakIdx-c.nak+27)%27)%9,chandra=tr.Moon.house;
if(chandra==8)continue; // Chandrashtama excluded
let score=0;const why=[];
if([1,3,5,7,8].includes(tara)){score+=30;why.push('Tara Bala '+num(tara+1)+'/9')}else if(tara==0||tara==4){score+=8}else score-=18;
if([1,3,6,7,10,11].includes(chandra)){score+=25;why.push('Chandra Bala '+housePhrase(chandra))}else score-=10;
const tn=pa.tithiNum%15||15;
if(occ.tithi.includes(tn)){score+=20;why.push(pa.tithi)}else if([4,9,14].includes(tn)||pa.tithiNum==30)score-=25;
if(occ.days.includes(pa.day)){score+=15;why.push(fmtWeekday(date))}else if(pa.day==6||pa.day==2)score-=6;
if([2,5,7,9,11].includes(tr.Jupiter.house))score+=8;
if([3,6,11].includes(tr.Saturn.house))score+=5;else if([1,2,12,4,8].includes(tr.Saturn.house))score-=8;
const time=pa.day==3?pa.favourable:pa.abhijit;
out.push({date,score,time,pa,why,tara,chandra})}
return out.sort((a,b)=>b.score-a.score).slice(0,5).sort((a,b)=>a.date-b.date)}
function muhuratHTML(){const p=profile();if(!p)return `<p class="muted">${t('fillProfile')}</p>`;
const opts=Object.keys(FL_OCC).map(k=>`<option value="${k}" ${apMuhOcc==k?'selected':''}>${fl(k)}</option>`).join('');
return `<h3>${fl('muhurat')}${lockBadge('trial')}</h3><label>${fl('occasion')}</label>
<select onchange="setMuhOcc(this.value)">${opts}</select>
<button type="button" onclick="muhuratFind()">${fl('find')}</button><div id="muhOut">${apMuhOut}</div>`}
function muhuratFind(){if(!requirePaidPlan('trial',fl('muhurat')))return;const p=profile();if(!p)return;
const top=muhuratScan(p,apMuhOcc);
apMuhOut=`<h4>${fl('topDates')} — ${fl(apMuhOcc)}</h4>`+top.map((x,i)=>flRow(
num(i+1)+'. '+fmtISTDate(x.date)+' · '+x.time,
`<p><b>${fl('score')}:</b> ${num(Math.max(0,Math.min(100,x.score)))}/100</p><p>${x.why.join(' · ')}</p><p class="muted">${t('nakshatra')}: ${x.pa.nak} ${padaPhrase(x.pa.pada)} · ${t('tithi')}: ${x.pa.tithi} · ${apf('abhijit')}: ${x.pa.abhijit} · ${t('rahu')}: ${x.pa.rahu}</p>`)).join('');
render()}
// ---------- 2. Share Card ----------
function shareCardBtn(kind){return `<button type="button" class="ghost" onclick="openShareCard('${kind}')">📤 ${fl('shareCard')}</button>`}
let _shareBlob=null,_shareUrl='';
function openShareCard(kind){const p=profile();if(!p){showToast(t('fillProfile'));return}
const c=chart(p),h=horo('daily');
const lines=[p.name,vedicLabel('lagna')+': '+rashiName(c.lagnaRashi),t('janmaRashi')+': '+rashiName(c.rashi),t('nakshatra')+': '+nakName(c.nak)+' '+padaPhrase(c.pada)];
if(kind=='match'&&window._matchScore!=null)lines.push(t('match')+': '+num(window._matchScore)+' / 36');
else lines.push(fl('score')+': '+digits(h.report.rating.toFixed(1))+' / 10',ui('colour')+': '+h.color,ui('luckyNo')+': '+num(h.lucky));
const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const x=cv.getContext('2d');
const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#070d2b');g.addColorStop(.6,'#101a4a');g.addColorStop(1,'#2a0e14');
x.fillStyle=g;x.fillRect(0,0,1080,1920);
x.strokeStyle='#c99738';x.lineWidth=10;x.strokeRect(48,48,984,1824);
x.strokeStyle='rgba(242,201,76,.55)';x.lineWidth=3;x.strokeRect(78,78,924,1764);
x.textAlign='center';x.fillStyle='#f2c94c';x.font='700 92px Georgia,serif';x.fillText('AstroPulse',540,300);
x.font='64px Georgia,serif';x.fillStyle='#fbf6ec';
let y=560;for(const line of lines){const words=String(line).split(' ');let cur='';
for(const w of words){if(x.measureText(cur+' '+w).width>860&&cur){x.fillText(cur,540,y);y+=92;cur=w}else cur=cur?cur+' '+w:w}
if(cur){x.fillText(cur,540,y);y+=118}}
x.fillStyle='rgba(242,201,76,.9)';x.font='italic 52px Georgia,serif';
x.fillText(fmtISTDate(new Date()),540,1660);
x.font='700 58px Georgia,serif';x.fillText('✦ AstroPulse ✦',540,1780);
cv.toBlob(blob=>{_shareBlob=blob;if(_shareUrl)URL.revokeObjectURL(_shareUrl);_shareUrl=URL.createObjectURL(blob);
let el=document.getElementById('shareCardModal');
if(!el){el=document.createElement('div');el.id='shareCardModal';document.body.appendChild(el)}
apModalBeforeOpen('shareCard',()=>openShareCard(kind));el.innerHTML=`<div class="modalOverlay" role="dialog" aria-modal="true" aria-label="${esc(fl('shareCard'))}" onclick="if(event.target==this)closeShareCard()"><div class="modalBox shareCardBox">
${apModalBackHTML()}<button type="button" class="modalClose ghost" aria-label="${esc(gtxt('close'))}" onclick="closeShareCard()">✕</button>
<h2>📤 ${fl('shareCard')}</h2><img class="shareCardImg" src="${_shareUrl}" alt="AstroPulse">
<p><a href="${_shareUrl}" download="AstroPulse-Share-Card.png"><button type="button">${fl('downloadPng')}</button></a>
<button type="button" class="ghost" onclick="shareCardWhats()">${fl('shareWa')}</button></p></div></div>`;
document.body.classList.add('modalOpen')},'image/png')}
function closeShareCard(){apModalClose('shareCard')}
async function shareCardWhats(){try{if(_shareBlob&&navigator.canShare){const f=new File([_shareBlob],'AstroPulse-Share-Card.png',{type:'image/png'});
if(navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'AstroPulse'});return}}}catch(e){if(e&&e.name=='AbortError')return}
open('https://wa.me/?text='+encodeURIComponent('AstroPulse — https://astropulseblr.vercel.app'),'_blank')}
// ---------- 3. Prashna (flagship override) ----------
let apPrashnaFlagOut='';
function prashnaCalc(numPick){const p=profile(),coords=p?cityCoords(p.city):cityCoords('Bangalore');
const now=new Date();let lagLon,seedNote='';
if(numPick>=1&&numPick<=108){const nakIdx=Math.floor((numPick-1)/4),pada=(numPick-1)%4;
lagLon=nakIdx*(40/3)+pada*(10/3)+(10/6);seedNote=num(numPick)+' → '+nakName(nakIdx)+' '+padaPhrase(pada+1)}
else lagLon=lagnaLon(now,coords.lat,coords.lon);
const lagSign=Math.floor(norm360(lagLon)/30),moon=sidLon('Moon',now),moonSign=Math.floor(moon/30);
const moonHouse=((moonSign-lagSign+12)%12)+1,lord=RASHI_LORD[lagSign];
const lordSign=Math.floor(sidLon(lord,now)/30),lordHouse=((lordSign-lagSign+12)%12)+1;
let score=0;const why=[];
if([1,3,5,7,9,10,11].includes(moonHouse)){score+=2;why.push(planetName('Moon')+' '+housePhrase(moonHouse))}else if([6,8,12].includes(moonHouse)){score-=2;why.push(planetName('Moon')+' '+housePhrase(moonHouse))}else why.push(planetName('Moon')+' '+housePhrase(moonHouse));
if([1,4,5,7,9,10].includes(lordHouse)){score+=2;why.push(planetName(lord)+' '+housePhrase(lordHouse))}else if([6,8,12].includes(lordHouse)){score-=2;why.push(planetName(lord)+' '+housePhrase(lordHouse))}else why.push(planetName(lord)+' '+housePhrase(lordHouse));
const dig=jDignity(lord,lordSign);if(dig=='Exalted'||dig=='Own Sign'){score+=1;why.push(jDignityName(dig))}else if(dig=='Debilitated'){score-=1;why.push(jDignityName(dig))}
const verdict=score>=2?fl('yesFav'):score<=-2?fl('cautionNo'):fl('wait');
const timing='';/* no fabricated prashna date: verdict only from cast chart */
return{lagSign,lagLon,moonSign,moonHouse,lord,lordHouse,score,verdict,why,timing,seedNote,coords}}
function prashnaHTML(){const p=profile();
return `<h3>${apf('prashna')}${lockBadge('trial')}</h3><p class="muted">${apf('prashnaNote')}</p>
<label>${apf('yourQuestion')}</label><input id="prq" placeholder="${esc(apf('prashnaPlaceholder'))}">
<label>${fl('pickNum')} (1–108)</label><input id="prn" type="number" min="1" max="108" inputmode="numeric">
<label>${t('city')}</label><input id="prc" list="cityList" value="${p?esc(p.city):'Bangalore'}">
<p><button type="button" onclick="prashnaFlagAsk(false)">${apf('castPrashna')}</button>
<button type="button" class="ghost" onclick="prashnaFlagAsk(true)">${fl('castLive')}</button></p>
<div id="prOut">${apPrashnaFlagOut}</div>`}
function prashnaFlagAsk(live){if(!requirePaidPlan('trial',apf('prashna')))return;
const q=(document.getElementById('prq')||{}).value||'';
const n=live?0:parseInt((document.getElementById('prn')||{}).value,10);
const r=prashnaCalc(n>=1&&n<=108?n:0);
apPrashnaFlagOut=`<div class="card"><p><b>${fl('verdict')}:</b> <span class="pill goldPill">${r.verdict}</span></p>
${q?`<p class="muted">${esc(q)}</p>`:''}${r.seedNote?`<p class="muted">${r.seedNote}</p>`:''}
<p><b>${fl('reason')}:</b> ${vedicLabel('lagna')} ${rashiName(r.lagSign)} ${flDeg(r.lagLon)} · ${r.why.join(' · ')}</p>
<p>${esc(r.coords.name)}</p></div>`;
render()}
// ---------- 4. Birth Time Rectification ----------
let apRectOut='',apRectTime='';
function rectifyHTML(){const p=profile();if(!p)return `<p class="muted">${t('fillProfile')}</p>`;
return `<h3>${fl('rectify')}</h3>
<label>${fl('window')}</label><select id="rectWin">
<option value="4,8">${fl('morning')} 4–8</option><option value="8,12">${fl('morning')} 8–12</option>
<option value="12,16">${fl('afternoon')} 12–16</option><option value="16,20">${fl('evening')} 16–20</option>
<option value="20,24">${fl('night')} 20–24</option><option value="0,4">${fl('night')} 0–4</option></select>
<label>${fl('eventYears')} (1–2)</label>
<p><input id="rectY1" type="number" inputmode="numeric" placeholder="2015" style="max-width:140px">
<input id="rectY2" type="number" inputmode="numeric" placeholder="2020" style="max-width:140px"></p>
<label>${fl('traits')}</label><select id="rectTrait">
<option value="calm">${fl('calm')}</option><option value="active">${fl('active')}</option><option value="sharp">${fl('sharp')}</option></select>
<p><button type="button" onclick="rectifyCalc()">${fl('analyze')}</button></p><div id="rectOut">${apRectOut}</div>`}
function rectifyCalc(){const p=profile();if(!p)return;
const[h1,h2]=document.getElementById('rectWin').value.split(',').map(Number);
const years=[document.getElementById('rectY1').value,document.getElementById('rectY2').value].map(Number).filter(y=>y>1900&&y<2100);
const trait=document.getElementById('rectTrait').value;
const traitElem={calm:[1,3],active:[0,2],sharp:[2,0]}[trait]; // earth/water, fire/air, air/fire
const scores={};
for(let mins=h1*60;mins<h2*60;mins+=10){const hh=Math.floor(mins/60),mm=mins%60;
const cand={...p,time:String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'),unknownTime:false};
const c=chart(cand),lag=c.lagnaRashi;let s=1;
if(traitElem.includes(lag%4))s+=2;
const natal=jNatal(cand,c);
for(const y of years){const v=vimshottari(cand,c);const at=new Date(Date.UTC(y,6,1));
const maha=v.periods.find(x=>at>=x.start&&at<x.end);if(!maha)continue;
const antar=dashaAntarList(maha).find(x=>at>=x.start&&at<x.end);
for(const lord of[maha.lord,antar?antar.lord:null]){if(!lord)continue;
const houses=[4,7,10].map(h=>(lag+h-1)%12);
if(houses.some(hs=>RASHI_LORD[hs]==lord))s+=2;
if([4,7,10].includes(natal[lord].houseLagna))s+=1}}
if(!scores[lag]||s>scores[lag].score)scores[lag]={score:s,time:cand.time,lag};
else scores[lag].score+=0.01}
const ranked=Object.values(scores).sort((a,b)=>b.score-a.score);
const best=ranked[0];apRectTime=best.time;
apRectOut=`<div class="card"><p><b>${fl('suggested')}:</b> <span class="pill goldPill">${rashiName(best.lag)}</span>
<b>${digits(best.time)}</b> · ${fl('score')} ${num(Math.round(best.score))}</p>
${flTable(ranked.slice(0,4).map(x=>[rashiName(x.lag),digits(x.time),num(Math.round(x.score))]),[vedicLabel('lagna'),t('birthTime'),fl('score')])}
<p><button type="button" onclick="rectifyApply()">${fl('applyTime')} (${digits(best.time)})</button></p></div>`;
render()}
function rectifyApply(){if(!apRectTime)return;const a=acct();if(!a.profile)return;
a.profile={...a.profile,time:apRectTime,unknownTime:false};setAcct(a);
if(typeof queueProfileSync=='function')queueProfileSync(a.profile);
if(typeof syncAccount=='function')setTimeout(()=>syncAccount(false),50);
apRectOut='';showToast(t('save')+' ✓ '+digits(apRectTime),'success');navTo('life')}
// ---------- 5. KP Sub-Lord ----------
function kpLords(lon){lon=norm360(lon);const sign=Math.floor(lon/30),nak=Math.floor(lon/(40/3));
const starIdx=nak%9;let within=lon-nak*(40/3),sub=DASHA_LORDS[starIdx];
for(let i=0;i<9;i++){const idx=(starIdx+i)%9,arc=(40/3)*DASHA_YEARS[idx]/120;
if(within<arc){sub=DASHA_LORDS[idx];break}within-=arc}
return{sign,signLord:RASHI_LORD[sign],nak,starLord:DASHA_LORDS[starIdx],subLord:sub}}
function kpTableHTML(p,c,natal){if(!hasPaidTier('level3'))return flLocked('level3',fl('kpTable'));
const rows=J_PLANETS.map(n=>{const k=kpLords(natal[n].lon);
return[planetName(n),rashiName(k.sign)+' '+flDeg(natal[n].lon),planetName(k.signLord),nakName(k.nak),planetName(k.starLord),planetName(k.subLord)]});
for(let h=1;h<=12;h++){const lon=norm360(c.lagnaLon+(h-1)*30),k=kpLords(lon);
rows.push([fl('cusp')+' '+num(h),rashiName(k.sign)+' '+flDeg(lon),planetName(k.signLord),nakName(k.nak),planetName(k.starLord),planetName(k.subLord)])}
return flTable(rows,[ju('planet')+' / '+fl('cusp'),ju('sign'),fl('signLord'),t('nakshatra'),fl('starLord'),fl('subLord')])}
function ayanamshaDropdown(){const mode=apAyanMode();
return `<div class="card flAyan"><label>${apg('ayanamsha')}</label>
<select onchange="setAyanMode(this.value)">
<option value="lahiri" ${mode=='lahiri'?'selected':''}>Chitrapaksha / Lahiri</option>
<option value="kp" ${mode=='kp'?'selected':''}>KP (Krishnamurti)</option>
<option value="raman" ${mode=='raman'?'selected':''}>Raman</option></select></div>`}
// ---------- 6. Vargottama & Neecha Bhanga ----------
function flAspects(fromSign,toSign){const h=((toSign-fromSign+12)%12)+1;return h}
function neechaBhanga(n,p,c,natal){const x=natal[n];if(x.dignity!='Debilitated')return null;
const signLord=RASHI_LORD[x.rashi],exaltSign=J_EXALT[n],exaltLord=RASHI_LORD[exaltSign];
const kendraFrom=(sign,ref)=>[1,4,7,10].includes(((sign-ref+12)%12)+1);
const reasons=[];
for(const lord of[signLord,exaltLord]){const ls=natal[lord].rashi;
if(kendraFrom(ls,c.lagnaRashi)||kendraFrom(ls,c.rashi))reasons.push(planetName(lord)+' '+housePhrase(natal[lord].houseLagna))}
const aspH=flAspects(natal[signLord].rashi,x.rashi);
const special={Mars:[4,7,8],Jupiter:[5,7,9],Saturn:[3,7,10]}[signLord]||[7];
if(special.includes(aspH))reasons.push(planetName(signLord)+' → '+planetName(n));
return reasons.length?reasons:null}
function flBadges(n,p,c,natal){const x=natal[n];let out='';
if(x.nav===x.rashi)out+=' <span class="pill goldPill">Vargottama</span>';
if(neechaBhanga(n,p,c,natal))out+=' <span class="pill">Neecha Bhanga</span>';
return out}
function strengthHTML(p,c,natal){if(!hasPaidTier('level1'))return flLocked('level1',fl('strength'));
const rows=J_PLANETS.map(n=>{const x=natal[n],nb=neechaBhanga(n,p,c,natal);
const note=[x.nav===x.rashi?'Vargottama ('+rashiName(x.rashi)+' D1 = D9)':'',nb?'Neecha Bhanga: '+nb.join('; '):''].filter(Boolean).join(' · ')||'—';
return[planetName(n),rashiName(x.rashi)+' → '+rashiName(x.nav),jDignityName(x.dignity),note]});
return flTable(rows,[ju('planet'),'D1 → D9',ju('dignity'),fl('reason')])}
// ---------- 7. Sade Sati ----------
function saturnIngress(sign,fromMs,dir){ // dir +1 future entry into sign, -1 past entry
let prevMs=fromMs,prevSign=Math.floor(sidLon('Saturn',new Date(fromMs))/30);
for(let i=1;i<=420;i++){const ms=fromMs+dir*i*30.4375*86400000;
const s=Math.floor(sidLon('Saturn',new Date(ms))/30);
if(dir>0&&s===sign&&prevSign!==sign||dir<0&&s!==sign&&prevSign===sign){
let lo=Math.min(prevMs,ms),hi=Math.max(prevMs,ms);
for(let k=0;k<24;k++){const mid=(lo+hi)/2,msign=Math.floor(sidLon('Saturn',new Date(mid))/30);
if(dir>0){if(msign===sign)hi=mid;else lo=mid}else{if(msign===sign)lo=mid;else hi=mid}}
return new Date(dir>0?hi:lo)}
prevMs=ms;prevSign=s}
return null}
function sadeSatiData(p){const c=chart(p),now=new Date(),nowMs=now.getTime();
const satSign=Math.floor(sidLon('Saturn',now)/30),house=((satSign-c.rashi+12)%12)+1;
const signs=[(c.rashi+11)%12,c.rashi,(c.rashi+1)%12];
let phase,pct=0;const phases=signs.map((sign,i)=>({n:i+1,sign,start:null,end:null}));
const curIdx=signs.indexOf(satSign);
if(curIdx>=0){phase=curIdx+1;
phases[curIdx].start=saturnIngress(signs[curIdx],nowMs,-1);
phases[curIdx].end=saturnIngress((signs[curIdx]+1)%12,nowMs,1);
for(let i=curIdx-1;i>=0;i--){phases[i].end=phases[i+1].start;
phases[i].start=phases[i].end?saturnIngress(signs[i],phases[i].end.getTime()-86400000,-1):null}
for(let i=curIdx+1;i<3;i++){phases[i].start=phases[i-1].end;
phases[i].end=phases[i].start?saturnIngress((signs[i]+1)%12,phases[i].start.getTime()+86400000,1):null}
const totalStart=phases[0].start,totalEnd=phases[2].end;
if(totalStart&&totalEnd&&totalEnd>totalStart)pct=Math.max(0,Math.min(100,(now-totalStart)/(totalEnd-totalStart)*100))}
else{phase=(house==4||house==8)?'dhaiya':'safe';pct=0;
phases[0].start=saturnIngress(signs[0],nowMs,1);
for(let i=0;i<3;i++){if(i>0)phases[i].start=phases[i-1].end;
phases[i].end=phases[i].start?saturnIngress((signs[i]+1)%12,phases[i].start.getTime()+86400000,1):null}}
return{c,satSign,house,phase,pct,phases}}
function sadeSatiHTML(p){if(!hasPaidTier('trial'))return flLocked('trial',fl('sade'));
const d=sadeSatiData(p);
const phaseLabel=d.phase=='safe'?fl('safe'):d.phase=='dhaiya'?(d.house==4?'Ardhashtama Shani (4th)':'Ashtama Shani (8th)'):
fl('phase')+' '+num(d.phase)+' — '+[fl('rising'),fl('peak'),fl('setting')][d.phase-1];
const rows=d.phases.map(x=>[fl('phase')+' '+num(x.n)+' — '+[fl('rising'),fl('peak'),fl('setting')][x.n-1],
rashiName(x.sign),x.start?fmtDashaDate(x.start):'—',x.end?fmtDashaDate(x.end):'—']);
return `<p><span class="pill goldPill">${phaseLabel}</span> ${planetName('Saturn')}: ${rashiName(d.satSign)} · ${housePhrase(d.house)}</p>
<div class="flMeter" role="progressbar" aria-valuenow="${num(Math.round(d.pct))}" aria-valuemin="0" aria-valuemax="100"><div style="width:${digits(d.pct.toFixed(1))}%"></div></div>
<p class="muted">${num(Math.round(d.pct))}%</p>
${flTable(rows,[fl('phase'),ju('sign'),apf('date'),apf('date')])}
<p>${fl('remedyNote')}</p>`}
function sadeToolHTML(){const p=profile();if(!p)return `<p class="muted">${t('fillProfile')}</p>`;
return `<h3>${fl('sade')}${lockBadge('trial')}</h3>${typeof apBirthBanner=='function'?apBirthBanner(p):''}${sadeSatiHTML(p)}${typeof apLegalNote=='function'?apLegalNote():''}`}
// ---------- 8. Yogini + Jaimini Chara ----------
let apDashaTab='vim';
function setDashaTab(v){if(v!='vim'&&!requirePaidPlan('level3',fl('dashaSystems')))return;apDashaTab=v;render()}
const YOGINI=[['Sankata','Rahu',8],['Mangala','Moon',1],['Pingala','Sun',2],['Dhanya','Jupiter',3],['Bhramari','Mars',4],['Bhadrika','Mercury',5],['Ulka','Saturn',6],['Siddha','Venus',7]];
function yoginiDasha(p,c){const birth=birthUtc(p),yearMs=365.2425*86400000;
const startR=(c.nak+1+3)%8,elapsed=(c.sid%(40/3))/(40/3);
const order=[];for(let i=0;i<8;i++)order.push(YOGINI[(startR+i)%8]);
const periods=[];let cursor=birth.getTime();
for(let i=0;i<16;i++){const y=order[i%8],years=i==0?y[2]*(1-elapsed):y[2],end=cursor+years*yearMs;
periods.push({name:y[0],lord:y[1],fullYears:y[2],years,start:new Date(cursor),end:new Date(end),
theoreticalStart:new Date(cursor-(i==0?y[2]*elapsed*yearMs:0))});cursor=end}
const now=Date.now(),current=periods.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||periods[0];
const antars=[];let ac=current.theoreticalStart.getTime();const startIdx=YOGINI.findIndex(y=>y[0]==current.name);
for(let i=0;i<8;i++){const y=YOGINI[(startIdx+i)%8],years=current.fullYears*y[2]/36,end=ac+years*yearMs;
antars.push({name:y[0],lord:y[1],start:new Date(ac),end:new Date(end)});ac=end}
const currentAntar=antars.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||antars[0];
return{periods,current,antars,currentAntar}}
function charaDasha(p,c,natal){const birth=birthUtc(p),yearMs=365.2425*86400000;
const yearsFor=sign=>{const lord=RASHI_LORD[sign],lordSign=natal[lord].rashi;
const forward=sign%2==0;let steps=forward?((lordSign-sign+12)%12):((sign-lordSign+12)%12);
let y=steps;if(y==0)y=12;return y};
const dir=c.lagnaRashi%2==0?1:-1,periods=[];let cursor=birth.getTime();
for(let i=0;i<12;i++){const sign=((c.lagnaRashi+dir*i)%12+12)%12,years=yearsFor(sign),end=cursor+years*yearMs;
periods.push({sign,years,start:new Date(cursor),end:new Date(end)});cursor=end}
const now=Date.now(),current=periods.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||periods[periods.length-1];
const karakaNames=['AK','AmK','BK','MK','PK','GK','DK'];
const karakas=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn']
.map(n=>({n,deg:natal[n].lon%30})).sort((a,b)=>b.deg-a.deg)
.map((x,i)=>({code:karakaNames[i],lord:x.n,deg:x.deg}));
return{periods,current,karakas}}
function dashaSystemsHTML(p,c,natal,v){const tabs=[['vim','Vimshottari (120)'],['yogini','Yogini (36)'],['chara','Jaimini Chara']];
let body='';
if(apDashaTab=='vim'){body=`<p><span class="pill goldPill">${fl('current')}: ${planetName(v.current.lord)} / ${planetName(v.currentAntar.lord)}</span> ${fmtDashaDate(v.current.start)} – ${fmtDashaDate(v.current.end)}</p>`
+flTable(v.periods.map(x=>[planetName(x.lord),fmtDashaDate(x.start),fmtDashaDate(x.end)]),[ju('planet'),apf('date'),apf('date')])}
else if(!hasPaidTier('level3')){body=flLocked('level3',fl('dashaSystems'))}
else if(apDashaTab=='yogini'){const y=yoginiDasha(p,c);
body=`<p><span class="pill goldPill">${fl('current')}: ${y.current.name} (${planetName(y.current.lord)}) / ${y.currentAntar.name} (${planetName(y.currentAntar.lord)})</span> ${fmtDashaDate(y.current.start)} – ${fmtDashaDate(y.current.end)}</p>`
+flTable(y.periods.slice(0,8).map(x=>[x.name+' ('+planetName(x.lord)+')',fmtDashaDate(x.start),fmtDashaDate(x.end)]),['Yogini',apf('date'),apf('date')])}
else{const ch=charaDasha(p,c,natal);
body=`<p><span class="pill goldPill">${fl('current')}: ${rashiName(ch.current.sign)}</span> ${fmtDashaDate(ch.current.start)} – ${fmtDashaDate(ch.current.end)}</p>`
+flTable(ch.periods.map(x=>[rashiName(x.sign),num(x.years),fmtDashaDate(x.start),fmtDashaDate(x.end)]),[ju('sign'),apg('years'),apf('date'),apf('date')])
+`<h4>${fl('karaka')}</h4>`+flTable(ch.karakas.map(k=>[k.code,planetName(k.lord),digits(k.deg.toFixed(2))+'°']),['Karaka',ju('planet'),ju('degree')])}
return `<div class="chips">${tabs.map(([k,label])=>`<button type="button" class="${apDashaTab==k?'':'ghost'}" onclick="setDashaTab('${k}')">${label}${k!='vim'?lockBadge('level3'):''}</button>`).join('')}</div>${body}`}
// ---------- Jataka integration (wrapper) ----------
const _flJatakaPage=jatakaPage;
jatakaPage=function(){let html=_flJatakaPage();const p=profile();if(!p)return html;
try{const d=jatakaData(p),c=d.c,natal=d.natal,v=d.v;
html=html.replace('<div class="jataka">','<div class="jataka">'+ayanamshaDropdown());
html=html.replace('class="noPrint jActions">','class="noPrint jActions">'+shareCardBtn('jataka'));
const rows=`<section class="flJataka">
${flRow(fl('kpTable'),kpTableHTML(p,c,natal),'level3')}
${flRow(fl('strength'),strengthHTML(p,c,natal),'level1')}
${flRow(fl('sade'),sadeSatiHTML(p),'trial')}
${flRow(fl('dashaSystems'),dashaSystemsHTML(p,c,natal,v))}
</section>`;
html=html.replace('<details class="card horoCard clickRow"><summary><span class="horoArrow" aria-hidden="true"></span><span>AstroPulse</span></summary>',rows+'<details class="card horoCard clickRow"><summary><span class="horoArrow" aria-hidden="true"></span><span>AstroPulse</span></summary>');
}catch(e){}
return html};
