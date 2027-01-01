function dashaChangesInYear(p,c,year,tz){const v=vimshottari(p,c),out=[];for(const maha of v.periods){for(const antar of dashaAntarList(maha)){const start=antar.start;if(tzYmd(start,tz).y==year)out.push({maha:maha.lord,antar:antar.lord,start,end:antar.end})}}return out.filter((x,i,a)=>i==0||x.start.getTime()!=a[i-1].start.getTime()).sort((a,b)=>a.start-b.start)}
function horaChogAt(date,sun){const names=AP_CHOG_L[lang]||AP_CHOG_L.en,dayStart={0:0,1:3,2:6,3:2,4:5,5:1,6:4},horaLords=['Sun','Venus','Mercury','Moon','Saturn','Jupiter','Mars'],dayLord=AP_WEEKDAY_RULER[sun.weekday];let hora,chogIdx,chogQuality;if(date>=sun.riseDate&&date<sun.setDate){const frac=(date-sun.riseDate)/(sun.setDate-sun.riseDate);hora=horaLords[(horaLords.indexOf(dayLord)+Math.floor(frac*12))%7];chogIdx=(dayStart[sun.weekday]+Math.floor(frac*8))%7}else{const start=date<sun.riseDate?new Date(sun.setDate.getTime()-86400000):sun.setDate,end=date<sun.riseDate?sun.riseDate:sun.nextRiseDate,frac=Math.max(0,Math.min(.999,(date-start)/(end-start)));hora=horaLords[(horaLords.indexOf(dayLord)+12+Math.floor(frac*12))%7];chogIdx=((dayStart[sun.weekday]+5)%7+Math.floor(frac*8))%7}chogQuality=[3,5,2].includes(chogIdx)?'good':[0,4,6].includes(chogIdx)?'caution':'mixed';return{hora,chog:names[chogIdx],quality:chogQuality}}
function dailySegments(info,c,sun){const noon=zonedTimeToUtc(info.today.y,info.today.m,info.today.d,12,0,info.tz),eveningEnd=zonedTimeToUtc(info.today.y,info.today.m,info.today.d,21,0,info.tz);const defs=[['morning',sun.riseDate,noon],['afternoon',noon,sun.setDate],['evening',sun.setDate,eveningEnd],['night',eveningEnd,sun.nextRiseDate]];return defs.map(([id,start,end])=>{const mid=new Date((start.getTime()+end.getTime())/2),tr=enrichTransits(transits(mid,c.rashi),c),hc=horaChogAt(mid,sun);const quality=(tr.Moon.house==8||hc.quality=='caution')?'caution':(GOOD.Moon.includes(tr.Moon.house)&&hc.quality=='good')?'good':'mixed';const vars={segment:ht2(id),sign:rashiName(tr.Moon.rashi),house:hHousePhrase(tr.Moon.house),hora:planetName(hc.hora),chog:hc.chog,theme:hTheme(tr.Moon.house)};return{id,start,end,mid,tr,hora:hc.hora,chog:hc.chog,quality,text:ht2body(quality=='good'?'segmentGood':quality=='caution'?'segmentCaution':'segmentMixed',vars)}})}
function proofItem(label,value){return `<div class="horoProofItem"><span>${label}</span><b>${value}</b></div>`}
function ingressText(x,tz,c){return planetName(x.planet)+' → '+rashiName(x.to)+' · '+fmtDateTimeTz(x.date,tz)+' · '+hHousePhrase(x.house)+' '+ht('fromJanma')+' · '+hHousePhrase(x.lagnaHouse)+' '+ht('fromLagna')}

// ---------- Full report builder ----------
function buildHoroscopeReport(per,date,p,c,tr,pa){
const info=horoscopePeriodInfo(per,date,p);purgeHoroscopeCache(info.keys);apHoroLastKeys=JSON.stringify(info.keys);
tr=enrichTransits(tr,c);
const dasha=vimshottari(p,c),tara=taraInfo(c.nak,tr.Moon.nak),ruler=AP_WEEKDAY_RULER[ymdWeekday(info.today)];
const dashaLine=ht('dashaLine',{maha:planetName(dasha.current.lord),antar:planetName(dasha.currentAntar.lord),end:fmtDashaDate(dasha.currentAntar.end)});
let days=[],best=null,caution=null,factLines=[],keyFacts=[];
if(per=='daily'){days=scanDays(info.start,info.end,info.tz,c);best=caution=days[0]}
else if(per=='weekly'){days=scanDays(info.start,info.end,info.tz,c);({best,caution}=bestCaution(days));
const shifts=scanIngress('Moon',info.start,info.end,info.tz,c);
keyFacts.push(ht('moonShifts')+': '+fmtYmd(info.start,info.tz)+' — '+rashiName(days[0].moon.rashi)+' · '+hHousePhrase(days[0].moon.house)+(shifts.length?'; '+shifts.map(x=>fmtYmd(x.ymd,info.tz)+' — '+rashiName(x.to)+' · '+hHousePhrase(x.house)).join('; '):''));
for(const n of['Sun','Mercury','Venus','Mars'])keyFacts.push(planetFact(tr,n));factLines={shifts}}
else if(per=='monthly'){days=scanDays(info.start,info.end,info.tz,c);({best,caution}=bestCaution(days));
const ing=[...scanIngress('Sun',info.start,info.end,info.tz,c),...scanIngress('Mars',info.start,info.end,info.tz,c),...scanIngress('Mercury',info.start,info.end,info.tz,c),...scanIngress('Venus',info.start,info.end,info.tz,c)].sort((a,b)=>a.date-b.date);
const te=tithiEvents(info.start,info.end,info.tz);
const chRanges=dateRanges(days.filter(x=>x.chandrashtama));
keyFacts.push(ht('ingress')+': '+(ing.length?ing.map(x=>planetName(x.planet)+' → '+rashiName(x.to)+' · '+fmtYmd(x.ymd,info.tz)+' · '+hHousePhrase(x.house)).join('; '):ht('noIngress')));
keyFacts.push(ht('purnima')+': '+(te.purnima.map(x=>x.label).join(', ')||'—')+'; '+ht('amavasya')+': '+(te.amavasya.map(x=>x.label).join(', ')||'—'));
keyFacts.push(ht('chandrashtama')+': '+(chRanges.length?chRanges.map(r=>fmtYmd(r.start,info.tz)+(ymdKey(r.start)==ymdKey(r.end)?'':' – '+fmtYmd(r.end,info.tz))).join('; '):'—'));
factLines={ingress:ing,tithiEvents:te,chandrashtamaRanges:chRanges}}
else{const months=[];for(let m=1;m<=12;m++){const d=zonedNoon({y:info.today.y,m,d:15},info.tz),mt=enrichTransits(transits(d,c.rashi),c);
months.push({m,date:d,label:fmtYmd({y:info.today.y,m,d:15},info.tz,{month:'long'}),tr:mt,score:horoScore(d,c).score})}
days=months.map(x=>({ymd:{y:info.today.y,m:x.m,d:15},date:x.date,label:x.label,weekday:x.label,score:x.score,tr:x.tr,moon:x.tr.Moon}));
({best,caution}=bestCaution(days));
const ing=[...scanIngress('Jupiter',info.start,info.end,info.tz,c),...scanIngress('Saturn',info.start,info.end,info.tz,c),...scanIngress('Rahu',info.start,info.end,info.tz,c),...scanIngress('Ketu',info.start,info.end,info.tz,c)].sort((a,b)=>a.date-b.date);
keyFacts.push(ht('ingress')+': '+(ing.length?ing.map(x=>planetName(x.planet)+' → '+rashiName(x.to)+' · '+fmtYmd(x.ymd,info.tz)+' · '+hHousePhrase(x.house)+' '+ht('fromJanma')+' · '+hHousePhrase(x.lagnaHouse)+' '+ht('fromLagna')).join('; '):ht('noIngress')));
keyFacts.push(months.map(x=>x.label+': '+planetName('Jupiter')+' '+hHousePhrase(x.tr.Jupiter.house)+', '+planetName('Saturn')+' '+hHousePhrase(x.tr.Saturn.house)+', '+planetName('Rahu')+' '+hHousePhrase(x.tr.Rahu.house)).join('; '));
factLines={months,ingress:ing}}
const bestDate=best?best.date:date,cautionDate=caution?caution.date:date;
const place=(typeof resolvePlace=='function')?resolvePlace(p):{city:pa.coords.name,lat:pa.coords.lat,lon:pa.coords.lon,tz:info.tz};
const sunCoords={name:place.city,lat:place.lat,lon:place.lon,tz:info.tz};
const todaySun=localSunTimes(info.today,info.tz,sunCoords),bestSun=localSunTimes(best.ymd||info.today,info.tz,sunCoords),cautionSun=localSunTimes(caution.ymd||info.today,info.tz,sunCoords);
const ratingBase=per=='daily'?horoScore(date,c).score:(best.score+caution.score)/2;
let rating=ratingBase/10+(GOOD.Jupiter.includes(tr.Jupiter.house)?0.3:-0.2)+([1,2,12].includes(tr.Saturn.house)?-0.4:GOOD.Saturn.includes(tr.Saturn.house)?0.2:0);
rating=Math.max(4.5,Math.min(9.6,Math.round(rating*10)/10));
const simpleCtx={name:p.name||'',janma:c.rashi,nak:c.nak,lagna:c.lagnaRashi,tara:tara.idx,maha:dasha.current.lord,antar:dasha.currentAntar.lord,weekday:ymdWeekday(info.today),baseHouse:per=='weekly'?(best.moon?best.moon.house:tr.Moon.house):per=='monthly'?tr.Sun.house:per=='yearly'?tr.Jupiter.house:tr.Moon.house,bestMoonHouse:best.moon?best.moon.house:tr.Moon.house,moonPath:days.map(x=>x.moon?x.moon.house:tr.Moon.house),sunHouse:tr.Sun.house,marsHouse:tr.Mars.house,jupiterHouse:tr.Jupiter.house,saturnHouse:tr.Saturn.house};
const persLucky=(typeof apPersonalLucky=='function')?apPersonalLucky(simpleCtx):null;
const lucky=persLucky?persLucky.lucky:(((pa.tithiNum+pa.nakIdx+tr.Moon.pada)%9)+1),color=persLucky&&persLucky.color?persLucky.color:hColour(ymdWeekday(info.today));
const auspicious=bestSun.abhijit+'; '+hT('favourableTime')+' '+bestSun.favourable;
const action=ht('actionLine',{date:best.label,time:auspicious});
const cautionLine=ht('cautionLine',{date:caution.label});
const taraLine=ht('taraLine',{tara:taraName(tara.idx),quality:ht(tara.quality),birth:hNak(c.nak),today:hNak(tr.Moon.nak)});
const periodFocus=ht2body('periodFocus',{best:per=='daily'?ht2('bestHour')+' '+bestSun.favourable:best.label,caution:per=='daily'?ht2('avoidHour')+' '+cautionSun.rahu:caution.label,maha:planetName(dasha.current.lord),antar:planetName(dasha.currentAntar.lord)});
let overview=[];
if(per=='daily')overview=[hFmt('overall1',{sign:rashiName(tr.Moon.rashi),nak:hNak(tr.Moon.nak),house:hHousePhrase(tr.Moon.house),janma:rashiName(c.rashi),theme:hTheme(tr.Moon.house)}),taraLine,planetFact(tr,'Jupiter'),ht('weekdayRuler')+': '+planetName(ruler)+'.',dashaLine];
else if(per=='weekly'){const prog=days.map(x=>x.weekday+': '+rashiName(x.moon.rashi)+' · '+hHousePhrase(x.moon.house)).join('; ');
overview=[ht('janmaRashi')+': '+rashiName(c.rashi)+'. '+ht('moonShifts')+': '+prog+'.',ht('bestDay')+': '+best.label+' — '+rashiName(best.moon.rashi)+' · '+hHousePhrase(best.moon.house)+'.',ht('cautionDay')+': '+caution.label+' — '+rashiName(caution.moon.rashi)+' · '+hHousePhrase(caution.moon.house)+'.',dashaLine,taraLine]}
else if(per=='monthly'){const trS=days[0].tr,trE=days[days.length-1].tr;
overview=[hFmt('monthFree',{janma:rashiName(c.rashi),from:rashiName(trS.Sun.rashi),fhouse:hHousePhrase(trS.Sun.house),to:rashiName(trE.Sun.rashi),thouse:hHousePhrase(trE.Sun.house),jupiter:hPl(tr,'Jupiter'),saturn:hPl(tr,'Saturn'),rahu:hPl(tr,'Rahu'),ftheme:hTheme(trS.Sun.house),ttheme:hTheme(trE.Sun.house)}),keyFacts[0]+'.',keyFacts[1]+'; '+keyFacts[2]+'.',ht('bestDay')+': '+best.label+'. '+ht('cautionDay')+': '+caution.label+'.',dashaLine]}
else{overview=[hFmt('yearFree',{year:num(info.today.y),janma:rashiName(c.rashi),jupiter:hPl(tr,'Jupiter'),saturn:hPl(tr,'Saturn'),rahu:hPl(tr,'Rahu'),ketu:hPl(tr,'Ketu'),stheme:hTheme(tr.Saturn.house),jtheme:hTheme(tr.Jupiter.house)}),keyFacts[0]+'.',ht2('guruStatus')+': '+(GOOD.Jupiter.includes(tr.Jupiter.house)?ht2('guruStrong'):ht2('guruMixed'))+' · '+planetFact(tr,'Jupiter'),ht2('sadeStatus')+': '+sadeSatiStatus(tr.Saturn.house)+' · '+planetFact(tr,'Saturn'),dashaLine]}
const career=[planetFact(tr,'Saturn'),tone(tr,'Saturn',hT('saturnGood'),hT('saturnCaution')),planetFact(tr,'Sun'),houseLordFact(c,tr,10),ht2body('careerDeep',{saturn:hPl(tr,'Saturn'),sun:hPl(tr,'Sun')})];
const finance=[planetFact(tr,'Jupiter'),tone(tr,'Jupiter',hT('jupiterMoneyGood'),hT('jupiterMoneyCaution')),planetFact(tr,'Venus'),houseLordFact(c,tr,11),ht2body('financeDeep',{jupiter:hPl(tr,'Jupiter'),venus:hPl(tr,'Venus')})];
const love=[planetFact(tr,'Venus'),hFmt('love1',{house:hHousePhrase(tr.Moon.house),theme:hTheme(tr.Moon.house)}),([1,2,3,4,5,7,8,9,11,12].includes(tr.Venus.house)?hT('loveGood'):hT('loveCaution')),houseLordFact(c,tr,7),ht2body('loveDeep',{venus:hPl(tr,'Venus'),moon:hPl(tr,'Moon')})];
const health=[planetFact(tr,'Mars'),planetFact(tr,'Saturn'),([6,8,12].includes(tr.Moon.house)?hFmt('healthMoonCaution',{house:hHousePhrase(tr.Moon.house)}):hT('healthMoonGood')),taraLine,ht2body('healthDeep',{mars:hPl(tr,'Mars'),saturn:hPl(tr,'Saturn')}),hT('notMedical')];
const remedyPlanet=[1,2,12,4,8].includes(tr.Saturn.house)?'Saturn':(!GOOD.Rahu.includes(tr.Rahu.house)?'Rahu':(!GOOD.Moon.includes(tr.Moon.house)?'Moon':'Jupiter'));
const remedyText=(remedyPlanet=='Saturn'?hFmt('remedySaturn',{house:hHousePhrase(tr.Saturn.house),janma:rashiName(c.rashi)}):
remedyPlanet=='Rahu'?hFmt('remedyRahu',{house:hHousePhrase(tr.Rahu.house),janma:rashiName(c.rashi)}):
remedyPlanet=='Moon'?hFmt('remedyMoon',{house:hHousePhrase(tr.Moon.house)}):
hFmt('remedyGood',{jhouse:hHousePhrase(tr.Jupiter.house),mhouse:hHousePhrase(tr.Moon.house),time:auspicious}));
const dos=[action,planetFact(tr,'Jupiter'),ht('bestDay')+': '+best.label];
const donts=[cautionLine,hFmt('cautionFree',{rahu:cautionSun.rahu,yama:cautionSun.yamaganda,gulika:cautionSun.gulika}),ht('cautionDay')+': '+caution.label];
const guide=[action,cautionLine,remedyText,ht2body('guideDeep',{mantra:AP_MANTRA[remedyPlanet],color,lucky:num(lucky),rating:digits(rating.toFixed(1))+' / 10'}),periodFocus];
const guideHtml=`<p>${guide.join(' ')}</p><div class="horoGuideGrid"><div><h4>${ht('dos')}</h4><ul>${dos.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>${ht('donts')}</h4><ul>${donts.map(x=>`<li>${x}</li>`).join('')}</ul></div></div><p><b>${ht('remedy')}:</b> ${planetName(remedyPlanet)} — ${AP_MANTRA[remedyPlanet]} (108). ${remedyText}</p><p><span class="pill">${hT('luckyNumber')}: ${num(lucky)}</span><span class="pill">${hT('luckyColour')}: ${color}</span><span class="pill">${ht2('bestHour')}: ${bestSun.abhijit}</span><span class="pill">${ht2('avoidHour')}: ${cautionSun.rahu}</span><span class="pill">${auspicious}</span><span class="pill goldPill">${ht('rating')}: ${digits(rating.toFixed(1))} / 10</span></p>`;

// Visible astronomical proof (free) + unlocked depth panels.
const ayan=((typeof ayanValue=='function')?ayanValue(date):lahiriAyanamsha(date));
const proofItems=[proofItem(ht('updated'),info.label),proofItem(ht('janmaRashi'),rashiName(c.rashi)),proofItem(ht('lagna'),rashiName(c.lagnaRashi)),proofItem(ht('birthNak'),hNak(c.nak)+' · '+(hT('pada')+' '+num(c.pada))),proofItem(ht('dasha'),planetName(dasha.current.lord)+' / '+planetName(dasha.currentAntar.lord)+' · '+ht2('ends')+' '+fmtDateTimeTz(dasha.currentAntar.end,info.tz)),proofItem(ht2('city'),esc(place.city||pa.coords.name)+' · '+ht2('sunrise')+' '+todaySun.sunrise+' · '+ht2('sunset')+' '+todaySun.sunset),proofItem(ht2('ayanamsha'),'Chitrapaksha Lahiri '+digits(ayan.toFixed(4))+'°'),proofItem(ht('rating'),digits(rating.toFixed(1))+' / 10')];
let deepData={},deepHtml='';
if(per=='daily'){
proofItems.push(proofItem(ht2('moonToday'),rashiName(tr.Moon.rashi)+' · '+degMin(tr.Moon.lon)),proofItem(ht2('nakPada'),hNak(tr.Moon.nak)+' · '+(hT('pada')+' '+num(tr.Moon.pada))),proofItem(ht2('transitHouse'),hHousePhrase(tr.Moon.house)+' '+ht('fromJanma')+' · '+hHousePhrase(tr.Moon.lagnaHouse)+' '+ht('fromLagna')),proofItem(ht('taraBala'),taraName(tara.idx)+' · '+num(tara.idx+1)+' / 9 · '+ht(tara.quality)),proofItem(ht2('chandraBala'),chandraBala(tr.Moon.house)),proofItem(ht('weekdayRuler'),planetName(ruler)));
const segments=dailySegments(info,c,todaySun);deepData={segments};
deepHtml=`<div class="horoDeep"><h3>${ht2('timeDay')}</h3><div class="horoDeepGrid">${segments.map(x=>`<article class="horoDeepCard ${x.quality}"><h4>${ht2(x.id)} · ${fmtTimeTz(x.start,info.tz)}–${fmtTimeTz(x.end,info.tz)}</h4><p><b>${rashiName(x.tr.Moon.rashi)} · ${degMin(x.tr.Moon.lon)} · ${hHousePhrase(x.tr.Moon.house)}</b> · ${ht2('hora')}: ${planetName(x.hora)} · ${ht2('choghadiya')}: ${x.chog}</p><p>${x.text}</p></article>`).join('')}</div></div>`;
}else if(per=='weekly'){
const shifts=factLines.shifts||[],path=fmtYmd(info.start,info.tz)+' — '+rashiName(days[0].moon.rashi)+' · '+hHousePhrase(days[0].moon.house)+(shifts.length?'; '+shifts.map(x=>fmtDateTimeTz(x.date,info.tz)+' → '+rashiName(x.to)+' · '+hHousePhrase(x.house)).join('; '):'');
const planetHouses=['Sun','Mars','Mercury','Venus'].map(n=>planetName(n)+' '+rashiName(days[0].tr[n].rashi)+' '+hHousePhrase(days[0].tr[n].house)+' → '+rashiName(days[6].tr[n].rashi)+' '+hHousePhrase(days[6].tr[n].house)).join('; ');
proofItems.push(proofItem(ht2('moonPath'),path),proofItem(ht2('planetHouses'),planetHouses),proofItem(ht('bestDay'),best.label+' · '+digits((best.score/10).toFixed(1))+' / 10'),proofItem(ht('cautionDay'),caution.label+' · '+digits((caution.score/10).toFixed(1))+' / 10'));
const scorecard=days.map(x=>({...x,badge:x===best?'best':(x===caution||x.chandrashtama||x.tara.quality=='caution')?'caution':'normal',focus:hTheme(x.moon.house)}));deepData={shifts,scorecard};
deepHtml=`<div class="horoDeep"><h3>${ht2('scorecard')}</h3><div class="horoTableWrap"><table class="horoTable"><thead><tr><th>${ht2('date')}</th><th>${ht2('moon')}</th><th>${ht('taraBala')}</th><th>${ht2('focus')}</th><th>${ht2('score')}</th><th>${ht2('quality')}</th></tr></thead><tbody>${scorecard.map(x=>`<tr><td>${x.label}</td><td>${rashiName(x.moon.rashi)} · ${degMin(x.moon.lon)} · ${hHousePhrase(x.moon.house)}</td><td>${taraName(x.tara.idx)} · ${num(x.tara.idx+1)} / 9</td><td>${x.focus}</td><td>${digits((x.score/10).toFixed(1))} / 10</td><td><span class="horoBadge ${x.badge}">${x.badge=='best'?ht('bestDay'):x.badge=='caution'?ht('cautionDay'):ht2('normal')}</span></td></tr>`).join('')}</tbody></table></div></div>`;
}else if(per=='monthly'){
const ing=factLines.ingress||[],te=factLines.tithiEvents||{purnima:[],amavasya:[]},ch=factLines.chandrashtamaRanges||[];
proofItems.push(proofItem(ht2('exactDates'),(ing.length?ing.map(x=>ingressText(x,info.tz,c)).join('; '):ht('noIngress'))),proofItem(ht('purnima'),te.purnima.map(x=>fmtDateTimeTz(x.date,info.tz)).join(', ')||'—'),proofItem(ht('amavasya'),te.amavasya.map(x=>fmtDateTimeTz(x.date,info.tz)).join(', ')||'—'),proofItem(ht('chandrashtama'),ch.length?ch.map(r=>fmtYmd(r.start,info.tz)+(ymdKey(r.start)==ymdKey(r.end)?'':' – '+fmtYmd(r.end,info.tz))).join('; '):'—'));
const power=[...days].filter(x=>!x.chandrashtama&&x.tara.quality!='caution').sort((a,b)=>b.score-a.score).slice(0,5).sort((a,b)=>ymdKey(a.ymd).localeCompare(ymdKey(b.ymd)));
const cautionDates=[...days].filter(x=>x.chandrashtama||x.tara.quality=='caution'||x.score<=caution.score+3).sort((a,b)=>a.score-b.score).slice(0,6).sort((a,b)=>ymdKey(a.ymd).localeCompare(ymdKey(b.ymd)));
deepData={ingress:ing,tithiEvents:te,chandrashtamaRanges:ch,power,cautionDates};
const dateRows=(arr,badge)=>arr.map(x=>`<tr><td>${x.label}</td><td>${rashiName(x.moon.rashi)} · ${degMin(x.moon.lon)} · ${hHousePhrase(x.moon.house)}</td><td>${taraName(x.tara.idx)} · ${num(x.tara.idx+1)} / 9</td><td>${hTheme(x.moon.house)}</td><td>${digits((x.score/10).toFixed(1))} / 10</td><td><span class="horoBadge ${badge}">${badge=='best'?ht2('powerDates'):ht2('cautionDates')}</span></td></tr>`).join('');
deepHtml=`<div class="horoDeep"><h3>${ht2('powerDates')}</h3><p>${ht2body('powerUse')}</p><div class="horoTableWrap"><table class="horoTable"><tbody>${dateRows(power,'best')}</tbody></table></div><h3>${ht2('cautionDates')}</h3><p>${ht2body('cautionUse')}</p><div class="horoTableWrap"><table class="horoTable"><tbody>${dateRows(cautionDates,'caution')}</tbody></table></div></div>`;
}else{
const ing=factLines.ingress||[],months=factLines.months||[],changes=dashaChangesInYear(p,c,info.today.y,info.tz);
const slow=['Jupiter','Saturn','Rahu','Ketu'].map(n=>planetName(n)+' '+rashiName(tr[n].rashi)+' '+degMin(tr[n].lon)+' · '+hHousePhrase(tr[n].house)+' '+ht('fromJanma')+' · '+hHousePhrase(tr[n].lagnaHouse)+' '+ht('fromLagna')).join('; ');
proofItems.push(proofItem(ht2('slowPlanets'),slow),proofItem(ht2('exactDates'),ing.length?ing.map(x=>ingressText(x,info.tz,c)).join('; '):ht('noIngress')),proofItem(ht2('sadeStatus'),sadeSatiStatus(tr.Saturn.house)),proofItem(ht2('guruStatus'),(GOOD.Jupiter.includes(tr.Jupiter.house)?ht2('guruStrong'):ht2('guruMixed'))+' · '+hHousePhrase(tr.Jupiter.house)),proofItem(ht2('dashaChanges'),changes.length?changes.map(x=>fmtDateTimeTz(x.start,info.tz)+' — '+planetName(x.maha)+' / '+planetName(x.antar)).join('; '):ht2('noDashaChange')));
const quarters=[0,1,2,3].map(q=>{const ms=months.slice(q*3,q*3+3),avg=ms.reduce((a,x)=>a+x.score,0)/3,mid=ms[1],start=zonedNoon({y:info.today.y,m:q*3+1,d:1},info.tz),end=zonedNoon({y:info.today.y,m:q*3+3,d:28},info.tz);const qChanges=changes.filter(x=>x.start>=start&&x.start<=new Date(end.getTime()+4*86400000));const dashaText=qChanges.length?qChanges.map(x=>planetName(x.maha)+' / '+planetName(x.antar)).join(', '):planetName(dasha.current.lord)+' / '+planetName(dasha.currentAntar.lord);const text=ht2body('quarter',{q:ht2('quarter')+' '+num(q+1),months:ms.map(x=>x.label).join('–'),score:digits((avg/10).toFixed(1))+' / 10',jupiter:pl(mid.tr,'Jupiter'),saturn:pl(mid.tr,'Saturn'),rahu:pl(mid.tr,'Rahu'),dasha:dashaText});return{q:q+1,months:ms,avg,mid,changes:qChanges,text}});
deepData={ingress:ing,months,dashaChanges:changes,quarters};
deepHtml=`<div class="horoDeep"><h3>${ht2('quarters')}</h3><div class="horoDeepGrid">${quarters.map(x=>`<article class="horoDeepCard"><h4>${ht2('quarter')} ${num(x.q)} · ${x.months.map(m=>m.label).join('–')} · ${digits((x.avg/10).toFixed(1))} / 10</h4><p><b>${planetName('Jupiter')} ${hHousePhrase(x.mid.tr.Jupiter.house)} · ${planetName('Saturn')} ${hHousePhrase(x.mid.tr.Saturn.house)} · ${planetName('Rahu')} ${hHousePhrase(x.mid.tr.Rahu.house)} · ${planetName('Ketu')} ${hHousePhrase(x.mid.tr.Ketu.house)}</b></p><p>${x.text}</p></article>`).join('')}</div></div>`;
}
const proofHtml=`<section class="horoProof" aria-label="${ht2('proof')}"><h3>${ht2('proof')}</h3><div class="horoProofGrid">${proofItems.join('')}</div><p class="muted">${ht2body('proofNote',{city:esc(place.city||pa.coords.name),ayan:digits(ayan.toFixed(4))+'°'})}</p></section>`;

const cardDefs=[['overview',ht('overview'),overview],['career',ht('career'),career],['finance',ht('finance'),finance],['love',ht('love'),love],['health',ht('health'),health],['guide',ht('guide'),guide,guideHtml]];
const cards=cardDefs.map(([id,title,sentences,html])=>({id,title,sentences,text:sentences.join(' '),html:html||sentences.map(s=>`<p>${s}</p>`).join(''),preview:sentences[0]}));
const sections={overall:cards[0].text,freeOverall:cards[0].text,career:cards[1].text,money:cards[2].text,love:cards[3].text,health:cards[4].text,remedy:remedyText,timing:hFmt('timingLine',{fav:pa.favourable,rahu:pa.rahu,yama:pa.yamaganda,gulika:pa.gulika}),guide:cards[5].text,meta:{days,best,caution,...factLines,deep:deepData}};
const simple=(typeof apSimpleSummary=='function')?apSimpleSummary(per,{rating,lucky,color,best,caution,ctx:simpleCtx,bestDate:fmtYmd(best.ymd||info.today,info.tz,{day:'numeric',month:'long',year:'numeric'}),cautionDate:fmtYmd(caution.ymd||info.today,info.tz,{day:'numeric',month:'long',year:'numeric'}),deep:deepData},tr):null;
return{info,simple,cards,sections,tara,ruler,dasha,best,caution,keyFacts,rating,lucky,color,auspicious,remedyPlanet,proofHtml,deepHtml,deep:deepData,sun:todaySun,bestSun,cautionSun,place}}

// ---------- Collapsed-by-default accordion for the 6 prediction cards ----------
function horoAccToggle(el){try{if(!el.open)return;const wrap=el.closest('.horoAccWrap');if(!wrap)return;
wrap.querySelectorAll('details.horoCard[open]').forEach(d=>{if(d!==el)d.open=false})}catch(e){}}
function horoscopeReportHTML(h,unlocked){
const r=h.report,info=r.info;
const alertHtml=h.transits.Moon.house==8?`<div class="horoAlert" role="alert">⚠️ ${ht('chandrashtamaWarn')}</div>`:'';
const keyHtml=r.keyFacts.length?`<div class="horoKeyFacts"><h3>${ht('keyDates')}</h3><ul>${r.keyFacts.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';
const cta=period=='daily'?`<button onclick="unlockDaily()">${hFmt('unlockDailyCTA',{n:num(5)})}</button> <button class="ghost" onclick="openPricing('trial')">${gtxt('upgrade')}</button>`:
period=='weekly'?`<button onclick="openPricing('trial')">${gtxt('upgrade')}</button>`:
`<button onclick="openPricing('level3')">${gtxt('upgrade')}</button>`;
// Every section is a collapsed-by-default tap-to-open row: zero preview text
// is visible until the user taps the row (no `open` attribute anywhere).
const row=(title,body,cls,id)=>`<details${id?' id="'+id+'"':''} class="horoCard${cls?' '+cls:''}" ontoggle="horoAccToggle(this)"><summary><span class="horoArrow" aria-hidden="true"></span>${title}</summary><div class="horoCardBody">${body}</div></details>`;
const stripH3=s=>String(s||'').replace(/<h3>[\s\S]*?<\/h3>/,'');
const proofTitle=ht2('proof')+' & '+ht('overview');
const simpleRow=r.simple?row(r.simple.title,r.simple.html,'horoWide simpleSummaryCard','simpleSummary'+period.charAt(0).toUpperCase()+period.slice(1)):'';
const proofRow=row(proofTitle,alertHtml+stripH3(r.proofHtml)+r.cards[0].html+keyHtml,'horoWide');
const deepTitle=period=='daily'?ht2('timeDay')+' ('+ht2('morning')+' · '+ht2('afternoon')+' · '+ht2('evening')+' · '+ht2('night')+')':period=='weekly'?ht2('scorecard'):period=='monthly'?ht2('powerDates')+' / '+ht2('cautionDates'):ht2('quarters');
const deepRow=unlocked?row(deepTitle,period=='monthly'?r.deepHtml:stripH3(r.deepHtml),'horoWide')
:row('🔒 '+deepTitle,`<p class="blur" aria-hidden="true">${hT('blurText')}</p>${cta}`,'lockcard horoWide horoDeepLocked');
const cards=r.cards.slice(1).map(card=>{
if(unlocked)return row(card.title,card.html);
return row('🔒 '+card.title,`<p>${card.preview}</p><p class="blur" aria-hidden="true">${hT('blurText')}</p>${cta}`,'lockcard')}).join('');
return `<div class="horoAccWrap"><div class="horoGrid">${simpleRow}${proofRow}${deepRow}${cards}</div></div><p class="muted">${ht('traditional')} ${hT('luckyNote')}</p>`}