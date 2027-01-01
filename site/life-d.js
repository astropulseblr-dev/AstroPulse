function jSouthChart(title,center,signOf,lagnaSign){const pos={11:[0,0],0:[1,0],1:[2,0],2:[3,0],10:[0,1],3:[3,1],9:[0,2],4:[3,2],8:[0,3],7:[1,3],6:[2,3],5:[3,3]};
const lagnaAbbr={en:'Lg',hi:'लग्न',kn:'ಲ',te:'ల',ta:'ல',bn:'ল',mr:'लग्न',gu:'લ',ml:'ല',or:'ଲ',pa:'ਲ',as:'ল',es:'Lg',fr:'Lg',de:'Lg',pt:'Lg',ar:'ط',ja:'ラ',zh:'升',id:'Lg'}[lang]||'Lg';
let cells='';for(let s=0;s<12;s++){const[col,row]=pos[s],x=col*100,y=row*100;
const items=J_PLANETS.filter(n=>signOf(n)===s).map(n=>jAbbr(n)+(window._jNatal&&window._jNatal[n]&&window._jNatal[n].retro?'℞':''));
if(lagnaSign===s)items.unshift(lagnaAbbr);
const lines=[];for(let i=0;i<items.length;i+=2)lines.push(items.slice(i,i+2).join('  '));
cells+=`<rect x="${x}" y="${y}" width="100" height="100" class="jCell${lagnaSign===s?' jCellLagna':''}"/><text x="${x+50}" y="${y+17}" class="jSignName">${esc(rashiName(s).split(' ')[0])}</text>`+
lines.map((l,i)=>`<text x="${x+50}" y="${y+42+i*19}" class="jPlanet">${esc(l)}</text>`).join('')}
return `<div class="jChartBox"><h3>${title}</h3><svg viewBox="0 0 400 400" class="jChart" role="img" aria-label="${esc(title)}">${cells}<rect x="100" y="100" width="200" height="200" class="jCenter"/><text x="200" y="188" class="jCenterTitle">${esc(title)}</text><text x="200" y="216" class="jCenterSub">${esc(center)}</text></svg></div>`}
function jTable(rows,head){return `<div class="jTableWrap"><table>${head?`<tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>`:''}${rows.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`}
const J_OPENING=[
"Your birth details and Avakahada Chakra set the foundation of this Jataka.",
"Your birth Panchanga colours your core personality and daily rhythm.",
"Each of the 12 houses from your Lagna shows one area of life and its lord's support.",
"Certain Dasha windows traditionally favour career, marriage, finance and property steps.",
"Your 40-year Mahadasha and Antardasha timeline is calculated exactly from your birth Nakshatra.",
"The next 41 Paryantara periods refine your Dasha results to month-level timing.",
"Doshas in your chart are checked from both Lagna and Moon, with practical remedies.",
"Your birth Nakshatra has its own deity, mantra, tree and favourable day.",
"Your current Dasha lords bring specific challenges and matching remedies.",
"Classic planetary Yogas present in your chart are detected automatically.",
"Ashtakavarga bindus show which houses are strong and which need care.",
"Current Gochar transits from your Janma Rashi and Lagna shape this period.",
"Exact planetary longitudes, dignity, retrograde status and Navamsha signs are tabulated."];
function jChapterCard(n,body,unlocked,badge){const free=[1,2,12].includes(n);
const title=ju('chapter')+' '+num(n)+': '+jChapter(n);
if(!unlocked&&!free)return clickRow(title+' 🔒',`<p>${jOpening(n)}</p>
<div class="jBlurBars" aria-hidden="true"><div class="jBar jBarGreen"></div><div class="jBar jBarRed"></div><div class="jBar jBarGreen"></div><div class="jBar jBarRed"></div></div>
<p><button class="jUnlockPill" onclick="requirePaidPlan('level1','life')">🔒 ${jFill(ju('unlockRead'),{amt:num(99)})}</button></p>`,'jch'+n).replace('class="card horoCard clickRow"','class="card horoCard clickRow jChapter jLocked"');
return clickRow(title+(badge?` <span class="jRemedyBadge">✓ ${ju('includesRemedies')}</span>`:''),body,'jch'+n).replace('class="card horoCard clickRow"','class="card horoCard clickRow jChapter"')}
let jCurrentChapter=1;
function jGoChapter(n){jCurrentChapter=Math.max(1,Math.min(13,n));const el=document.getElementById('jch'+jCurrentChapter);if(el){el.open=true;el.scrollIntoView({behavior:'smooth',block:'start'})}}
function jStepChapter(d){jGoChapter(jCurrentChapter+d)}
function jUpdateProgress(n){jCurrentChapter=Math.max(1,Math.min(13,n));
const t=document.getElementById('jProgressTitle');
if(t)t.textContent=ju('chapter')+' '+num(jCurrentChapter)+' » '+jChapter(jCurrentChapter);
const seg=document.getElementById('jProgressSegs');
if(seg)seg.innerHTML=Array.from({length:13},(_,i)=>`<span class="${i<jCurrentChapter?'on':''}"></span>`).join('');
const label=document.getElementById('jNavLabel');if(label)label.textContent=ju('chShort')+' '+num(jCurrentChapter);
const prev=document.getElementById('jNavPrev'),next=document.getElementById('jNavNext');
if(prev)prev.textContent=ju('chShort')+' '+num(Math.max(1,jCurrentChapter-1));
if(next)next.textContent=ju('chShort')+' '+num(Math.min(13,jCurrentChapter+1))}
function jWatchChapters(){if(window._jObserver)window._jObserver.disconnect();
if(typeof IntersectionObserver=='undefined')return;
window._jObserver=new IntersectionObserver(es=>{for(const e of es)
if(e.isIntersecting)jUpdateProgress(+e.target.id.replace('jch',''))},
{rootMargin:'-30% 0px -55% 0px'});
document.querySelectorAll('.jChapter').forEach(el=>window._jObserver.observe(el))}
// Parashara Bhinnashtakavarga: benefic houses from each contributor
// [Sun,Moon,Mars,Mercury,Jupiter,Venus,Saturn,Lagna]; totals 48/49/39/54/56/52/39 = 337.
const J_ASHTA={
Sun:[[1,2,4,7,8,9,10,11],[3,6,10,11],[1,2,4,7,8,9,10,11],[3,5,6,9,10,11,12],[5,6,9,11],[6,7,12],[1,2,4,7,8,9,10,11],[3,4,6,10,11,12]],
Moon:[[3,6,7,8,10,11],[1,3,6,7,9,10,11],[2,3,5,6,10,11],[1,3,4,5,7,8,10,11],[1,4,7,8,10,11,12],[3,4,5,7,9,10,11],[3,5,6,11],[3,6,10,11]],
Mars:[[3,5,6,10,11],[3,6,11],[1,2,4,7,8,10,11],[3,5,6,11],[6,10,11,12],[6,8,11,12],[1,4,7,8,9,10,11],[1,3,6,10,11]],
Mercury:[[5,6,9,11,12],[2,4,6,8,10,11],[1,2,4,7,8,9,10,11],[1,3,5,6,9,10,11,12],[6,8,11,12],[1,2,3,4,5,8,9,11],[1,2,4,7,8,9,10,11],[1,2,4,6,8,10,11]],
Jupiter:[[1,2,3,4,7,8,9,10,11],[2,5,7,9,11],[1,2,4,7,8,10,11],[1,2,4,5,6,9,10,11],[1,2,3,4,7,8,10,11],[2,5,6,9,10,11],[3,5,6,12],[1,2,4,5,6,7,9,10,11]],
Venus:[[8,11,12],[1,2,3,4,5,8,9,11,12],[3,5,6,9,11,12],[3,5,6,9,11],[5,8,9,10,11],[1,2,3,4,5,8,9,10,11],[3,4,5,8,9,10,11],[1,2,3,4,5,8,9,11]],
Saturn:[[1,2,4,7,8,10,11],[3,6,11],[3,5,6,10,11,12],[6,8,9,10,11,12],[5,6,11,12],[6,11,12],[3,5,6,11],[1,3,4,6,10,11]]};
function jAshtakavarga(c,natal){const contributors=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
const signs={};contributors.forEach(n=>signs[n]=natal[n].rashi);signs.Lagna=c.lagnaRashi;
const order=[...contributors,'Lagna'],bhinna={},sarva=Array(12).fill(0);
for(const planet of contributors){const arr=Array(12).fill(0);
order.forEach((giver,gi)=>{for(const h of J_ASHTA[planet][gi])arr[(signs[giver]+h-1)%12]++});
bhinna[planet]=arr;arr.forEach((v,s)=>sarva[s]+=v)}
return{bhinna,sarva}}
function jAntarList(maha){const yearMs=365.2425*86400000,out=[];let cur=maha.theoreticalStart.getTime();
for(let i=0;i<9;i++){const idx=(maha.idx+i)%9,years=maha.fullYears*DASHA_YEARS[idx]/120,end=cur+years*yearMs;
out.push({lord:DASHA_LORDS[idx],idx,years,start:new Date(cur),end:new Date(end)});cur=end}return out}
function jParyantaraList(antar){const yearMs=365.2425*86400000,out=[];let cur=antar.start.getTime();
for(let i=0;i<9;i++){const idx=(antar.idx+i)%9,years=antar.years*DASHA_YEARS[idx]/120,end=cur+years*yearMs;
out.push({lord:DASHA_LORDS[idx],idx,years,start:new Date(cur),end:new Date(end)});cur=end}return out}
function jYogas(c,natal){const out=[],H=n=>natal[n].houseLagna,S=n=>natal[n].rashi;
const kendra=[1,4,7,10],trikona=[1,5,9];
const houseLordSign=h=>RASHI_LORD[(c.lagnaRashi+h-1)%12];
if(kendra.includes(jHouse(S('Moon'),S('Jupiter'))))out.push(['Gajakesari Yoga','Jupiter is in a kendra from the Moon — wisdom, respect and lasting good name are traditionally supported.']);
if(S('Sun')===S('Mercury'))out.push(['Budhaditya Yoga','Sun and Mercury are together — intelligence, speech and analytical skill are strengthened.']);
if(jHouse(S('Moon'),S('Mars'))===1||kendra.includes(jHouse(S('Moon'),S('Mars'))))out.push(['Chandra-Mangala Yoga','Moon and Mars are connected — drive to earn and act, to be balanced with patience.']);
const kendraLords=[1,4,7,10].map(houseLordSign),trikonaLords=[1,5,9].map(houseLordSign);
let raja=false;for(const a of new Set(kendraLords))for(const b of new Set(trikonaLords))if(a!==b&&S(a)===S(b))raja=true;
if(raja)out.push(['Rajayoga','A kendra lord and a trikona lord are together — authority, rise and recognition are traditionally indicated.']);
const dhanaLords=[2,5,9,11].map(houseLordSign);let dhana=false;
for(let i=0;i<dhanaLords.length;i++)for(let j=i+1;j<dhanaLords.length;j++)if(dhanaLords[i]!==dhanaLords[j]&&S(dhanaLords[i])===S(dhanaLords[j]))dhana=true;
if(dhana)out.push(['Dhana Yoga','Lords of wealth houses (2/5/9/11) are connected — earning and saving capacity is supported.']);
const maha={Mars:'Ruchaka',Mercury:'Bhadra',Jupiter:'Hamsa',Venus:'Malavya',Saturn:'Shasha'};
for(const n in maha)if(kendra.includes(H(n))&&(J_OWN[n].includes(S(n))||J_EXALT[n]===S(n)))
out.push(['Pancha Mahapurusha — '+maha[n]+' Yoga',planetName(n)+' is strong in a kendra from Lagna — a distinguished quality of this planet is emphasised.']);
const dusthanaLords=[6,8,12].map(houseLordSign);
if(dusthanaLords.some(n=>[6,8,12].includes(H(n))))out.push(['Viparita Rajayoga','A dusthana lord is placed in a dusthana — difficulties can turn into unexpected gains after struggle.']);
const fromMoon=h=>J_PLANETS.filter(n=>jHouse(c.rashi,S(n))===h);
if([6,7,8].every(h=>fromMoon(h).some(n=>['Jupiter','Venus','Mercury'].includes(n))))
out.push(['Adhi Yoga','Benefics occupy the 6th, 7th and 8th from the Moon — leadership and support from others are indicated.']);
if(kendra.includes(H('Jupiter'))&&kendra.includes(H('Venus')))out.push(['Lakshmi / Shubha Kendra Support','Jupiter and Venus both occupy kendras from Lagna — comfort, grace and prosperity themes are supported.']);
const moonNeighbours=J_PLANETS.filter(n=>!['Moon','Sun','Rahu','Ketu'].includes(n));
const in2=moonNeighbours.filter(n=>jHouse(c.rashi,S(n))===2),in12=moonNeighbours.filter(n=>jHouse(c.rashi,S(n))===12);
if(in2.length&&in12.length)out.push(['Durudhara Yoga',in12.map(planetName).join(', ')+' in the 12th and '+in2.map(planetName).join(', ')+' in the 2nd from the Moon — support, resources and a well-provided life are traditionally indicated.']);
else if(in12.length)out.push(['Anapha Yoga',in12.map(planetName).join(', ')+' in the 12th from the Moon — a dignified, self-reliant and respected nature is traditionally indicated.']);
else if(in2.length)out.push(['Sunapha Yoga',in2.map(planetName).join(', ')+' in the 2nd from the Moon — earning capacity and a comfortable, resourceful life are traditionally indicated.']);
const kendraFromMoon=moonNeighbours.filter(n=>kendra.includes(jHouse(c.rashi,S(n))));
if(!in2.length&&!in12.length&&!kendraFromMoon.length)out.push(['Kemadruma Yoga (check)','No planet (except Sun/Rahu/Ketu) is in the 2nd, 12th or a kendra from the Moon — traditionally read as periods of feeling unsupported; cancelled/softened if benefics aspect the Moon or Lagna is strong. See Chapter 7 remedies.']);
const sunNeighbours=J_PLANETS.filter(n=>!['Sun','Moon','Rahu','Ketu'].includes(n));
const s2=sunNeighbours.filter(n=>jHouse(S('Sun'),S(n))===2),s12=sunNeighbours.filter(n=>jHouse(S('Sun'),S(n))===12);
if(s2.length&&s12.length)out.push(['Ubhayachari Yoga','Planets flank the Sun on both sides (2nd and 12th) — balanced authority and support from surroundings are traditionally indicated.']);
else if(s2.length)out.push(['Vesi Yoga',s2.map(planetName).join(', ')+' in the 2nd from the Sun — truthful speech and steady progress are traditionally indicated.']);
else if(s12.length)out.push(['Vosi Yoga',s12.map(planetName).join(', ')+' in the 12th from the Sun — skill, learning and a composed nature are traditionally indicated.']);
if([6,8,12].includes(jHouse(c.rashi,S('Jupiter'))))out.push(['Sakata Yoga (check)','Jupiter is in the '+jHouse(c.rashi,S('Jupiter'))+'th from the Moon — fortune traditionally rises and falls in cycles; steady saving and Guru remedies smooth the cycle.']);
if(!out.length)out.push(['No Major Classic Yoga Detected','No major classic yoga from the checked list is formed exactly; strengths are read from Bhava, Dasha and Ashtakavarga chapters.']);
return out}

const J_PLANET_GLYPH={Sun:'☉',Moon:'☽',Mars:'♂',Mercury:'☿',Jupiter:'♃',Venus:'♀',Saturn:'♄',Rahu:'☊',Ketu:'☋'};
function jPlanetIcon(name){return `<span class="jPlanetIcon"><span class="jGlyph">${J_PLANET_GLYPH[name]}</span><small>${planetName(name)}</small></span>`}
function jLordChain(lords){return `<div class="jLordChain">${lords.map((n,i)=>(i?'<span class="jArrow">▶</span>':'')+jPlanetIcon(n)).join('')}</div>`}
function jHouseOfLord(c,natal,name){return natal[name]?natal[name].houseLagna:null}
function jParyantaraPrediction(c,natal,maha,antar,parya){
const lordInfo=n=>{const x=natal[n];const ruled=[1,2,3,4,5,6,7,8,9,10,11,12]
.filter(h=>RASHI_LORD[(c.lagnaRashi+h-1)%12]===n);
return{x,ruled,houseMoon:jHouse(c.rashi,x.rashi)}};
const M=lordInfo(maha),A=lordInfo(antar),P=lordInfo(parya);
const benefic=['Jupiter','Venus','Mercury','Moon'];
const score=[maha,antar,parya].reduce((s,n)=>s+(benefic.includes(n)?1:0),0);
const mood=score>=2?'supportive and growth-oriented':score==1?'mixed, rewarding steady effort':'demanding, asking for patience and discipline';
const housesTxt=(info)=>info.ruled.length?info.ruled.map(h=>housePhrase(h)).join(' · '):housePhrase(info.x.houseLagna);
const _tpl=jTpl();if(_tpl)return _tpl.parya({maha:planetName(maha),antar:planetName(antar),parya:planetName(parya),
mood:_tpl.mood[score>=2?2:score],housesM:housesTxt(M),houseM:housePhrase(M.x.houseLagna),signM:rashiName(M.x.rashi),digM:jDignityName(M.x.dignity),themeM:houseTheme(M.x.houseLagna),
housesA:housesTxt(A),houseA:housePhrase(A.x.houseLagna),houseMoonA:housePhrase(A.houseMoon),themeA:houseTheme(A.x.houseLagna),
houseP:housePhrase(P.x.houseLagna),signP:rashiName(P.x.rashi),digP:jDignityName(P.x.dignity),retroP:P.x.retro?_tpl.retroWord:'',themeP:houseTheme(P.x.houseLagna),
advice:score>=2?_tpl.adviceGood:_tpl.adviceCare,remedy:jRemedy(parya)});
return `During this ${planetName(maha)}–${planetName(antar)}–${planetName(parya)} period, the combined influence is traditionally ${mood}. `
+`${planetName(maha)} Mahadasha lord rules ${housesTxt(M)} from Lagna and sits in ${housePhrase(M.x.houseLagna)} (${rashiName(M.x.rashi)}, ${M.x.dignity.toLowerCase()}), setting the long-term theme of ${houseTheme(M.x.houseLagna).toLowerCase()}. `
+`${planetName(antar)} Antardasha lord rules ${housesTxt(A)} and occupies ${housePhrase(A.x.houseLagna)} from Lagna and ${housePhrase(A.houseMoon)} from the Moon, bringing ${houseTheme(A.x.houseLagna).toLowerCase()} into daily focus. `
+`${planetName(parya)} Paryantara lord, placed in ${housePhrase(P.x.houseLagna)} from Lagna (${rashiName(P.x.rashi)}, ${P.x.dignity.toLowerCase()}${P.x.retro?', retrograde':''}), fine-tunes results around ${houseTheme(P.x.houseLagna).toLowerCase()} during these exact dates. `
+`${score>=2?'This is a comparatively favourable window to begin planned steps in the houses named above, while keeping commitments realistic.':'Avoid impulsive commitments in the houses named above; routine, remedy and careful timing protect results.'} `
+`Traditional remedy for this span: ${jRemedy(parya)}`}


function jDoshas(p,c,natal,nowTr){const mg=manglik(p,c);
const rahuLon=natal.Rahu.lon;
const kalasarpa=J_PLANETS.filter(n=>!['Rahu','Ketu'].includes(n)).every(n=>norm360(natal[n].lon-rahuLon)<=180);
const saturnHouse=nowTr.Saturn.house,sade=[12,1,2].includes(saturnHouse);
const moonNode=['Rahu','Ketu'].filter(n=>natal[n].rashi===c.rashi);
const neighbours=J_PLANETS.filter(n=>!['Moon','Sun','Rahu','Ketu'].includes(n));
const kemadruma=!neighbours.some(n=>[1,2,4,7,10,12].includes(jHouse(c.rashi,natal[n].rashi)));
const pitra=['Rahu','Ketu','Saturn'].filter(n=>natal[n].rashi===natal.Sun.rashi);
return[
{name:'Kuja / Mangal Dosha',present:mg.is,detail:`Mars ${vedicLabel('fromMoon')} ${housePhrase(mg.houseMoon)} (${mg.isMoon?ju('present'):ju('notPresent')}), ${vedicLabel('fromLagna')} ${housePhrase(mg.houseLagna)} (${mg.isLagna?ju('present'):ju('notPresent')})`,remedy:jRemedy('Mars')+' Chant Hanuman Chalisa on Tuesday; match Manglik status of both partners before marriage.'},
{name:'Kaal Sarp Dosha',present:kalasarpa,detail:kalasarpa?'All seven grahas lie on one side of the Rahu–Ketu axis.':'Grahas lie on both sides of the Rahu–Ketu axis.',remedy:jRemedy('Rahu')+' '+jRemedy('Ketu')+' Shiva worship on Monday / Pradosh is traditionally advised.'},
{name:'Nadi / Rahu-Ketu Dosha',present:moonNode.length>0,detail:moonNode.length?planetName(moonNode[0])+' is with the Moon in '+rashiName(c.rashi)+' (Chandra Grahan combination); in marriage matching also verify Nadi ('+kootaName(NADI[c.nak])+') of both partners.':'Moon is not with Rahu/Ketu; birth Nadi is '+kootaName(NADI[c.nak])+' — verify partner Nadi in Kundali Match.',remedy:'Moon remedies: '+jRemedy('Moon')+' Rahu-Ketu remedies: '+jRemedy('Rahu')},
{name:'Sade Sati',present:sade,detail:'Saturn transits '+housePhrase(saturnHouse)+' from Janma Rashi'+(sade?' (12th/1st/2nd = Sade Sati phase).':'.'),remedy:jRemedy('Saturn')+' Hanuman worship on Saturday is traditionally advised during Sade Sati.'},
{name:'Kemadruma Dosha',present:kemadruma,detail:kemadruma?'No planet (except Sun/Rahu/Ketu) in 2nd, 12th or kendra from Moon.':'Planets support the Moon from 2nd/12th/kendra.',remedy:jRemedy('Moon')+' Keep a fixed daily routine and seek mentor support in low phases.'},
{name:'Pitra Dosha (check)',present:pitra.length>0,detail:pitra.length?pitra.map(planetName).join(', ')+' with the Sun in '+rashiName(natal.Sun.rashi)+'.':'Sun is not with Rahu/Ketu/Saturn.',remedy:'Respect elders, offer water to the rising Sun, and perform ancestor remembrance / charity on Amavasya as per family tradition.'}]}
function jFavourable(p,c,v,natal){const birth=birthUtc(p),yearMs=365.2425*86400000;
const areas=[['Career',15,60,[10,6,2,11]],['Marriage',18,60,[7,2,11]],['Business',15,60,[7,10,11,2]],['House Construction / Dream Home',15,80,[4,2,11]]];
return areas.map(([area,minAge,maxAge,houses])=>{
const lords=new Set(houses.map(h=>RASHI_LORD[(c.lagnaRashi+h-1)%12])),cands=[];
for(const maha of v.periods)for(const antar of dashaAntarList(maha)){
const start=new Date(Math.max(antar.start.getTime(),birth.getTime()+minAge*yearMs));
const end=new Date(Math.min(antar.end.getTime(),birth.getTime()+maxAge*yearMs));
if(start>=end)continue;
let score=0;if(lords.has(maha.lord))score+=2;if(lords.has(antar.lord))score+=3;
if(['Jupiter','Venus','Mercury','Moon'].includes(antar.lord))score+=1;
const ah=natal[antar.lord].houseLagna;if([1,4,5,7,9,10].includes(ah))score+=1;if([6,8,12].includes(ah))score-=1;
if(score>=3)cands.push({area,maha,antar,start,end,score})}
cands.sort((a,b)=>b.score-a.score||a.start-b.start);
const top=[];for(const x of cands){if(top.length>=3)break;
if(top.some(y=>x.start<y.end&&y.start<x.end))continue;top.push(x)}
top.sort((a,b)=>a.start-b.start);return{area,minAge,maxAge,houses,top}})}
function jSubDasha(parent,startIdx,nowMs){const total=parent.end.getTime()-parent.start.getTime();let cur=parent.start.getTime();
for(let i=0;i<9;i++){const idx=(startIdx+i)%9,dur=total*DASHA_YEARS[idx]/120,end=cur+dur;
if(nowMs>=cur&&nowMs<end||i==8)return{lord:DASHA_LORDS[idx],idx,start:new Date(cur),end:new Date(end)};cur=end}}
function jSookshmaPrana(p,c){const now=new Date(),parya=nextParyantara41(p,c,now)[0];if(!parya)return'';
const sook=jSubDasha(parya,parya.idx,now.getTime()),prana=jSubDasha(sook,sook.idx,now.getTime());
const fmtT=d=>fmtDashaDate(d)+' '+fmtMin(istParts(d).hh*60+istParts(d).mm)+' IST';
return `<details class="jMicro clickRow"><summary><b>${ju('sookshmaToday')} &amp; ${ju('pranaToday')}</b> (${num(4)} &amp; ${num(5)} ${ju('levelWord')})</summary>
${jLordChain([parya.maha.lord,parya.antar.lord,parya.lord,sook.lord,prana.lord])}
${jTable([[vedicLabel('mahadasha'),planetName(parya.maha.lord),fmtDashaDate(parya.maha.start)+' – '+fmtDashaDate(parya.maha.end)],
 [vedicLabel('antardasha'),planetName(parya.antar.lord),fmtDashaDate(parya.antar.start)+' – '+fmtDashaDate(parya.antar.end)],
['Paryantara',planetName(parya.lord),fmtDashaDate(parya.start)+' – '+fmtDashaDate(parya.end)],
 [ju('sookshmaToday'),planetName(sook.lord),fmtT(sook.start)+' – '+fmtT(sook.end)],
 [ju('pranaToday'),planetName(prana.lord),fmtT(prana.start)+' – '+fmtT(prana.end)]],
[ju('levelWord'),ju('lord'),ju('period')])}
<p>${jTpl()?jTpl().micro(planetName(sook.lord),planetName(prana.lord),jRemedy(prana.lord)):'Micro-timing today is ruled by <b>'+planetName(sook.lord)+' Sookshma</b> and <b>'+planetName(prana.lord)+' Prana</b>: '+jRemedy(prana.lord)}</p></details>`}

function jatakaData(p){const c=chart(p),natal=jNatal(p,c);window._jNatal=natal;
const v=vimshottari(p,c),birthPa=panchanga(birthUtc(p),c.coords),nowTr=transits(new Date(),c.rashi);
return{p,c,natal,v,birthPa,nowTr,ashta:jAshtakavarga(c,natal)}}
function jatakaPage(){const p=profile();if(!p)return profileSetupPrompt()
const a=acct(),unlocked=(typeof lifeEntitled=='function')?lifeEntitled():!!(a.life||a.pro||isFamily());
const d=jatakaData(p),c=d.c,natal=d.natal,v=d.v;
const birth=birthUtc(p),age=Math.max(0,Math.floor((Date.now()-birth.getTime())/(365.2425*86400000)));
const weekday=fmtWeekday(birth),sunSign=natal.Sun.rashi;
const lagnaLord=RASHI_LORD[c.lagnaRashi],nakLord=DASHA_LORDS[c.nak%9];
const element=['Fire','Earth','Air','Water'][c.rashi%4];
const luckyNum=((c.nak+c.pada)%9)+1;
const summary=`${p.name} — ${ju('moonSign')}: ${rashiName(c.rashi)}, ${nakName(c.nak)} ${padaPhrase(c.pada)}; ${ju('lagna')}: ${rashiName(c.lagnaRashi)}; ${ju('sunSign')}: ${rashiName(sunSign)}; ${vedicLabel('activeDasha')}: ${planetName(v.current.lord)} / ${planetName(v.currentAntar.lord)} (${vedicLabel('ends')} ${fmtDashaDate(v.currentAntar.end)}). AstroPulse 13-Chapter Life Horoscope.`;
window._lifeText=summary;window._jSummary=summary;
const actions=`<div class="noPrint jActions">${familyProfilesBtnHTML()}${unlocked?`<button onclick="printLife(this)">${ju('download')}</button><button class="ghost" onclick="shareLife()">${ju('share')}</button><button class="ghost" onclick="apBack()">${ju('close')}</button>`:`<span class="muted">${ju('freePreview')}</span>`}</div>`;
const cover=`<section class="jCover" id="jcover"><div class="jOm">ॐ श्री गणेशाय नमः</div><div class="jDivider">✦ ─── ❖ ─── ✦</div>
<h1>${ju('horoscopeOf')} ${esc(String(p.name).toUpperCase())}</h1>
<p>${esc(jGender(p.gender))} · ${t('ageWord')} ${num(age)} · ${digits(p.dob)} · ${weekday}<br>${p.unknownTime?unknownTimeLabel():digits(p.time)} · ${esc(p.city)}</p>
<div class="jBadges"><span class="pill goldPill">☉ ${ju('sunSign')}: ${rashiName(sunSign)}</span><span class="pill goldPill">☽ ${ju('moonSign')}: ${rashiName(c.rashi)}</span><span class="pill goldPill">↑ ${c.chandraLagna?ju('chandraLagna'):ju('lagna')}: ${rashiName(c.lagnaRashi)}</span></div>
${chartToggleHTML()}<div class="jCharts">${jStyledChart(ju('rashiChart'),nakName(c.nak)+' · '+padaPhrase(c.pada),n=>natal[n].rashi,c.lagnaRashi)}${jStyledChart(ju('navamsha'),rashiName(c.lagnaRashi),n=>natal[n].nav,jNavSign(c.lagnaLon))}</div>
<p class="jShloka">जननी जन्म सौख्यानाँ वर्धनी कुलसम्पदाम् ।<br>पदवी पूर्वपुण्यानाँ लिख्यते जन्मपत्रिका ॥</p>
<p class="muted">${ju('shlokaMeaning')}</p>
<p class="muted">${ju('generated')}: ${digits(fmtISTDate(new Date()))} · AstroPulse</p></section>`;
const yogasFound=jYogas(c,natal).filter(y=>!/^No Major/.test(y[0]));
const doshasFound=jDoshas(p,c,natal,d.nowTr),favFound=jFavourable(p,c,v,natal);
const favCount=favFound.reduce((s,x)=>s+x.top.length,0);
const snapshot=`<section class="jSnapshot" id="jsnapshot"><div class="jSnapGrid">
<button class="jSnap" onclick="jGoChapter(10)"><b>${num(yogasFound.length)}</b><span>${ju('yogasFound')}</span></button>
<button class="jSnap" onclick="jGoChapter(7)"><b>${num(doshasFound.filter(x=>x.present).length)}</b><span>${ju('doshasFound')}</span></button>
<button class="jSnap" onclick="jGoChapter(4)"><b>${num(favCount)}</b><span>${ju('favPeriods')}</span><small>${ju('favAreas')}</small></button>
</div></section>`;
const toc=`<section class="jToc noPrint" id="jtoc"><ol>${JATAKA_CH.en.map((_,i)=>`<li><button class="ghost jTocBtn" onclick="jGoChapter(${i+1})">${ju('chapter')} ${num(i+1)}: ${jChapter(i+1)}${(!unlocked&&![1,2,12].includes(i+1))?' 🔒':''}</button></li>`).join('')}</ol></section>`;
const ch1=jTable([
[t('dob'),digits(p.dob)+' · '+weekday],[t('timeWord'),p.unknownTime?unknownTimeLabel():digits(p.time)],[t('city'),esc(p.city)+' ('+digits(c.coords.lat.toFixed(4))+', '+digits(c.coords.lon.toFixed(4))+')'],
[vedicLabel('sunrise')+' / '+vedicLabel('sunset'),d.birthPa.sunrise+' / '+d.birthPa.sunset],
[(c.chandraLagna?ju('chandraLagna'):ju('lagna')),rashiName(c.lagnaRashi)+' · '+nakName(c.lagnaNak)+' '+padaPhrase(c.lagnaPada)+' · '+digits(c.lagnaLon.toFixed(2))+'°'],
[ju('moonSign'),rashiName(c.rashi)+' · '+digits(c.sid.toFixed(2))+'°'],[t('nakshatra'),nakName(c.nak)+' '+padaPhrase(c.pada)],
[ju('gana'),kootaName(GANA[c.nak])],[ju('yoni'),kootaName(YONI[c.nak])],[ju('nadi'),kootaName(NADI[c.nak])],
[ju('varna'),kootaName(VARNA_NAME[VARNA_RANK[c.rashi]])],[ju('vashya'),kootaName(VASHYA[c.rashi])],[ju('tatva'),jElementName(c.rashi%4)],
[ju('luckyStone'),jStoneName(lagnaLord)+' ('+planetName(lagnaLord)+')'],[ju('luckyNumber'),num(luckyNum)],[ju('luckyColour'),colourName(istParts(birth).day)]]);
const pa=d.birthPa;
const varaLord=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'][istParts(birth).day];
const tithiGroup=['Nanda','Bhadra','Jaya','Rikta','Purna'][(pa.tithiNum-1)%5];
const ch2=jTable([[t('tithi'),pa.tithi+' · '+tithiGroup+' '+t('tithi')],[ju('paksha'),pa.tithiNum<=15?t('shukla'):t('krishna')],
[ju('vara'),weekday+' · '+ju('lord')+': '+planetName(varaLord)],[t('nakshatra'),nakName(c.nak)+' '+padaPhrase(c.pada)+' · '+ju('lord')+': '+planetName(nakLord)],
[t('yogaWord'),pa.yoga],[t('karanaWord'),pa.karana],
[vedicLabel('sunrise'),pa.sunrise],[vedicLabel('sunset'),pa.sunset]])
+`<p><b>${ju('vara')}:</b> ${jTpl()?jTpl().vara(weekday,planetName(varaLord),jRemedy(varaLord)):'Born on '+weekday+', ruled by '+planetName(varaLord)+' — '+jRemedy(varaLord)}</p>
<p><b>${t('tithi')} &amp; ${ju('paksha')}:</b> ${jTpl()?jTpl().tithi(pa.tithi,tithiGroup,pa.tithiNum<=15):pa.tithi+' is a '+tithiGroup+' tithi in '+(pa.tithiNum<=15?'Shukla (bright)':'Krishna (dark)')+' Paksha, traditionally colouring emotional rhythm, beginnings and completion of work.'}</p>
<p><b>${t('nakshatra')}:</b> ${jTpl()?jTpl().nak(nakName(c.nak),kootaName(GANA[c.nak]),kootaName(YONI[c.nak]),kootaName(NADI[c.nak]),planetName(nakLord),J_NAK_REMEDY[c.nak][0],jElementName(c.rashi%4),rashiName(c.rashi),rashiName(c.lagnaRashi)):nakName(c.nak)+' ('+kootaName(GANA[c.nak])+' Gana, '+kootaName(YONI[c.nak])+' Yoni, '+kootaName(NADI[c.nak])+' Nadi), lord '+planetName(nakLord)+', deity '+J_NAK_REMEDY[c.nak][0]+' — core temperament blends the '+element.toLowerCase()+'-sign Janma Rashi '+rashiName(c.rashi)+' with Lagna '+rashiName(c.lagnaRashi)+'.'}</p>
<p><b>${t('yogaWord')}:</b> ${jTpl()?jTpl().yoga(pa.yoga):pa.yoga+' — the Sun–Moon combination at birth, read for general harmony of effort and result.'}</p>
<p><b>${t('karanaWord')}:</b> ${jTpl()?jTpl().karana(pa.karana):pa.karana+' — half-tithi at birth, traditionally read for work style, livelihood approach and how tasks are completed.'}</p>
<p>${jTpl()?jTpl().ch2close:'Steady routine, respectful speech and completing begun work strengthen this Panchanga combination.'}</p>`;
const bhavaRows=[];for(let h=1;h<=12;h++){const sign=(c.lagnaRashi+h-1)%12,lord=RASHI_LORD[sign];
const occ=J_PLANETS.filter(n=>natal[n].houseLagna===h).map(n=>planetName(n)).join(', ')||'—';
bhavaRows.push([num(h),rashiName(sign),planetName(lord)+' → '+housePhrase(natal[lord].houseLagna),occ,houseTheme(h)])}
let ch3=jTable(bhavaRows,[ju('house'),ju('sign'),ju('lord'),ju('occupants'),ju('theme')]);
for(let h=1;h<=12;h++){const sign=(c.lagnaRashi+h-1)%12,lord=RASHI_LORD[sign],lx=natal[lord];
const occ=J_PLANETS.filter(n=>natal[n].houseLagna===h);
const support=[1,4,5,7,9,10].includes(lx.houseLagna),dusthana=[6,8,12].includes(lx.houseLagna);
ch3+=`<p><b>${ju('house')} ${num(h)} — ${houseTheme(h)}:</b> ${jTpl()?jTpl().house(h,houseTheme(h),rashiName(sign),planetName(lord),housePhrase(lx.houseLagna),jDignityName(lx.dignity)+(lx.retro?jTpl().retroWord:''),occ.length?jTpl().occWith(occ.map(n=>planetName(n)+' ('+jDignityName(natal[n].dignity)+')').join(', ')):jTpl().occNone,support?jTpl().support:dusthana?jTpl().dusthana:jTpl().steady):rashiName(sign)+', lord '+planetName(lord)+' in '+housePhrase(lx.houseLagna)+' ('+lx.dignity.toLowerCase()+(lx.retro?', retrograde':'')+')'+(occ.length?'; occupied by '+occ.map(n=>planetName(n)+' ('+natal[n].dignity.toLowerCase()+')').join(', '):'; no planet occupies this house')+'. '+(support?'Lord in kendra/trikona traditionally supports this area.':dusthana?'Lord in dusthana asks for patience, remedy and careful timing in this area.':'Results come through steady effort and the Dasha of the house lord.')}</p>`}
const ch4=favFound.map(x=>`<h3>${jAreaName(x.area)} (${ju('agesWord')} ${num(x.minAge)}–${num(x.maxAge)})</h3>`+
(x.top.length?jTable(x.top.map(y=>[fmtDashaDate(y.start)+' – '+fmtDashaDate(y.end),
planetName(y.maha.lord)+' ▶ '+planetName(y.antar.lord),
ju('ageWord2')+' '+ageAt(birth,y.start).text+' – '+ageAt(birth,y.end).text,num(y.score)+' / 7']),
[ju('period'),vedicLabel('mahadasha')+' ▶ '+vedicLabel('antardasha'),ju('ageRange'),ju('scoreWord')])
:'<p class="muted">'+ju('noWindow')+'</p>')).join('')
+`<p>${jTpl()?jTpl().ch4note:'Scored from Dasha/Antardasha lords ruling the relevant houses from Lagna (Career 10/6/2/11, Marriage 7/2/11, Business 7/10/11/2, House 4/2/11), benefic nature and lord placement. Confirm major steps with current Gochar (Chapter 12) and practical readiness.'}</p>`;
const cutoff=birth.getTime()+40*365.2425*86400000;let ch5='';
for(const maha of v.periods){if(maha.start.getTime()>=cutoff)break;
for(const antar of dashaAntarList(maha)){
const start=new Date(Math.max(antar.start.getTime(),birth.getTime()));
if(antar.end.getTime()<=birth.getTime()||start.getTime()>=cutoff)continue;
ch5+=`<article class="jDashaCard"><div class="jDateBanner">${fmtDashaDate(start)} - ${fmtDashaDate(antar.end)}</div>
${jLordChain([maha.lord,antar.lord])}
<div class="jDashaMeta"><span class="jDurationPill">${durationText(start,antar.end)}</span>
<span>${ju('ageWord2')} ${ageAt(birth,start).text} – ${ageAt(birth,antar.end).text}</span></div>
<p>${jTpl()?jTpl().ch5line(planetName(maha.lord),planetName(antar.lord),houseTheme(natal[maha.lord].houseLagna),houseTheme(natal[antar.lord].houseLagna)):planetName(maha.lord)+' '+vedicLabel('mahadasha')+' with '+planetName(antar.lord)+' '+vedicLabel('antardasha')+': themes of '+houseTheme(natal[maha.lord].houseLagna).toLowerCase()+' and '+houseTheme(natal[antar.lord].houseLagna).toLowerCase()+' come forward from Lagna.'}</p>
<div class="jOrnament">✦ ─── ❖ ─── ✦</div></article>`}}
const parya41=nextParyantara41(p,c,new Date());
let ch6=jSookshmaPrana(p,c)+parya41.map(x=>`<article class="jDashaCard jParyaCard">
<div class="jDateBanner">${fmtDashaDate(x.start)} - ${fmtDashaDate(x.end)}</div>
${jLordChain([x.maha.lord,x.antar.lord,x.lord])}
<div class="jParyaBody"><div class="jParyaMeta">
<span class="jDurationPill">${durationText(x.start,x.end)}</span>
<p>${ju('ageWord2')} ${ageAt(birth,x.start).text} – ${ageAt(birth,x.end).text}</p></div>
<div class="jParyaText"><p>${jParyantaraPrediction(c,natal,x.maha.lord,x.antar.lord,x.lord)}</p></div></div>
<div class="jOrnament">✦ ─── ❖ ─── ✦</div></article>`).join('');
const ch7=jTable(doshasFound.map(x=>[x.name,(x.present?'⚠ ':'✓ ')+(x.present?ju('present'):ju('notPresent'))+' — '+x.detail]),
[ju('doshaWord'),ju('resultWord')])
+doshasFound.filter(x=>x.present).map(x=>`<p><b>${x.name} ${ju('remedyWord')}:</b> ${x.remedy}</p>`).join('')
+`<p>${jTpl()?jTpl().ch7close:'Chanting Mahamrityunjaya / Hanuman Chalisa on Tuesday and Saturday is traditionally advised for Manglik and Sade Sati periods.'}</p>`;
const nr=J_NAK_REMEDY[c.nak];
const dressColour=ju({Sun:'colCopperOrange',Moon:'colWhite',Mars:'colRed',Mercury:'colGreen',Jupiter:'colYellow',Venus:'colWhiteCream',Saturn:'colDarkBlue',Rahu:'colSmokyBlue',Ketu:'colMulti'}[nakLord]);
const ch8=jTable([[t('nakshatra'),nakName(c.nak)+' '+padaPhrase(c.pada)],[ju('deity'),nr[0]],[ju('mantra'),nr[1]+' ('+jFill(ju('timesOn'),{day:jWeekday(nr[3])})+')'],
[ju('yantra'),jFill(ju('yantraValue'),{nak:nakName(c.nak)})],[ju('puja'),jFill(ju('pujaValue'),{deity:nr[0],day:jWeekday(nr[3])})],
[ju('bhajan'),jFill(ju('bhajanValue'),{deity:nr[0],day:jWeekday(nr[3])})],[ju('fasting'),jFill(ju('fastingValue'),{day:jWeekday(nr[3])})],
[ju('dressColour'),dressColour+' · '+jWeekday(nr[3])],[ju('sacredTree'),jFill(ju('treeValue'),{tree:nr[2]})],
[ju('favDay'),jWeekday(nr[3])],[ju('nakLord'),planetName(nakLord)+' — '+jRemedy(nakLord)]]);
const upcomingAntars=dashaAntarList(v.current).filter(x=>x.end.getTime()>Date.now()).slice(0,4);
const dashaRemedyRow=(lord,label,start,end)=>{const x=natal[lord];
const hard=[6,8,12].includes(x.houseLagna)||x.dignity=='Debilitated';
const lordDay={Sun:'Sunday',Moon:'Monday',Mars:'Tuesday',Mercury:'Wednesday',Jupiter:'Thursday',Venus:'Friday',Saturn:'Saturday',Rahu:'Saturday',Ketu:'Tuesday'}[lord];
return[planetName(lord)+' '+label,fmtDashaDate(start)+' – '+fmtDashaDate(end)+' · '+jFill(ju('lordInHouse'),{house:housePhrase(x.houseLagna),dignity:jDignityName(x.dignity)})+(hard?' — '+ju('unfavourable'):'')+'. '+ju('mantraRemedy')+': '+jRemedy(lord)+' '+ju('fasting')+': '+jFill(ju('fastingValue'),{day:jWeekday(lordDay)})+' '+ju('dressColour')+': '+ju({Sun:'colOrange',Moon:'colWhite',Mars:'colRed',Mercury:'colGreen',Jupiter:'colYellow',Venus:'colCream',Saturn:'colDarkBlue',Rahu:'colSmokyBlue',Ketu:'colBrown'}[lord])+'.']};
const ch9=`<p>${dashaBadge(p,c)}</p>`+jTable([
dashaRemedyRow(v.current.lord,vedicLabel('mahadasha'),v.current.start,v.current.end),
...upcomingAntars.map(x=>dashaRemedyRow(x.lord,vedicLabel('antardasha'),x.start,x.end))]);
const ch10=(yogasFound.length?yogasFound:jYogas(c,natal)).map(y=>`<p><b>✦ ${y[0]}</b><br>${y[1]}</p>`).join('');
const ashtaHead=[ju('planet'),...Array.from({length:12},(_,h)=>num(h+1)),ju('total')];
const ashtaRows=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(n=>{
const byHouse=Array.from({length:12},(_,h)=>d.ashta.bhinna[n][(c.lagnaRashi+h)%12]);
return[planetName(n),...byHouse.map(x=>num(x)),num(d.ashta.bhinna[n].reduce((s,x)=>s+x,0))]});
const sarvaByHouse=Array.from({length:12},(_,h)=>d.ashta.sarva[(c.lagnaRashi+h)%12]);
ashtaRows.push(['<b>Sarvashtakavarga</b>',...sarvaByHouse.map(x=>`<b class="${x>=28?'jStrong':x<25?'jWeak':''}">${num(x)}</b>`),'<b>'+num(d.ashta.sarva.reduce((s,x)=>s+x,0))+'</b>']);
const ch11=`<p class="muted">${ju('binduNote')}</p>`
+jTable(ashtaRows,ashtaHead)
+`<p>${jTpl()?jTpl().ch11para(sarvaByHouse.map((x,h)=>x>=28?num(h+1):null).filter(Boolean).join(', ')||'—',sarvaByHouse.map((x,h)=>x<25?num(h+1):null).filter(Boolean).join(', ')||'—'):ju('strongHouses')+': '+(sarvaByHouse.map((x,h)=>x>=28?num(h+1):null).filter(Boolean).join(', ')||'—')+'. '+ju('weakHouses')+': '+(sarvaByHouse.map((x,h)=>x<25?num(h+1):null).filter(Boolean).join(', ')||'—')+'. Planets transiting strong-bindu signs traditionally give easier results.'}</p>`;
const ch12=jTable(J_PLANETS.map(n=>{const x=d.nowTr[n];
return[planetName(n),rashiName(x.rashi),housePhrase(x.house),housePhrase(jHouse(c.lagnaRashi,x.rashi)),nakName(x.nak)+' '+padaPhrase(x.pada)]}),
[ju('planet'),ju('sign'),ju('fromJanma'),vedicLabel('fromLagna'),ju('nakshatra')])
+`<p>${horo('daily').line}</p>`;
const ch13=jTable(J_PLANETS.map(n=>{const x=natal[n];
return[planetName(n)+(x.retro?' ℞':'')+((typeof flBadges=='function')?flBadges(n,p,c,natal):''),rashiName(x.rashi),(()=>{const deg=x.lon%30,dd=Math.floor(deg),mm=Math.floor((deg-dd)*60);return num(dd)+'°'+digits(String(mm).padStart(2,'0'))+'′'})(),nakName(x.nak),num(x.pada),x.retro?ju('yesWord')+' ℞':ju('noWord'),jDignityName(x.dignity),rashiName(x.nav)]}),
[ju('planet'),ju('sign'),ju('degree'),ju('nakshatra'),ju('pada'),ju('retro'),ju('dignity'),ju('navSign')])
+combustionWarHTML(p,natal)+`<p>${ju('lagna')}: ${rashiName(c.lagnaRashi)} ${digits((c.lagnaLon%30).toFixed(2))}° · ${nakName(c.lagnaNak)} ${padaPhrase(c.lagnaPada)} · ${ju('navamshaWord')} ${rashiName(jNavSign(c.lagnaLon))}<br>${t('sidMoonLon')}: ${digits(c.sid.toFixed(2))}° · ${t('lahiriBirth')} ${digits(c.ayan.toFixed(2))}°</p>`;
const chapters=[ch1,ch2,ch3,ch4,ch5,ch6,ch7,ch8,ch9,ch10,ch11,ch12,ch13+((typeof divisionalCard=='function')?divisionalCard(p,c):'')];
const body=chapters.map((b,i)=>jChapterCard(i+1,b,unlocked,[8,9].includes(i+1))).join('');
setTimeout(()=>{if(typeof jWatchChapters=='function')jWatchChapters()},60);
return `<div class="jataka">${actions}${clickRow(ju('horoscopeOf')+' '+esc(String(p.name).toUpperCase()),cover)}${clickRow(ju('snapshot'),snapshot)}${clickRow(ju('toc'),toc)}${body}${clickRow('AstroPulse',`<p><i>${ju('disclaimer')}</i></p>`)}${actions}</div>`}
