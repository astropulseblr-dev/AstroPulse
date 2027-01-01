function reportCareer(ctx){const jobScore=Math.round((pStrength(ctx.natal,hLord(ctx.c,10))+pStrength(ctx.natal,'Saturn')+pStrength(ctx.natal,'Sun'))/3);
const bizScore=Math.round((pStrength(ctx.natal,hLord(ctx.c,7))+pStrength(ctx.natal,'Mercury')+pStrength(ctx.natal,hLord(ctx.c,11)))/3);
const verdict=bizScore>jobScore+6?hub('careerBizVerdict'):jobScore>bizScore+6?hub('careerJobVerdict'):hub('careerBothVerdict');
const industries=null;
return `<h3>${hubt('horoscopeSuffix',{name:hub('career')})}</h3><p><span class="pill goldPill">${hubt('jobStrength',{n:num(jobScore)})}</span><span class="pill goldPill">${hubt('bizStrength',{n:num(bizScore)})}</span></p><p><b>${verdict}</b></p>
<table><tr><th>${hub('house')}</th><th>${hub('lordPlacement')}</th><th>${hub('occupants')}</th><th>${hub('strength')}</th></tr>${houseLine(ctx,10,hub('hCareer'))}${houseLine(ctx,7,hub('hBizPartners'))}${houseLine(ctx,6,hub('hServiceComp'))}${houseLine(ctx,11,hub('hGains'))}</table>
<p>${hubt('satMercCareer',{saturn:planetName('Saturn'),ssign:rashiName(ctx.natal.Saturn.rashi),shouse:housePhrase(ctx.natal.Saturn.houseLagna),sdig:hubDignity(ctx.natal.Saturn.dignity),mercury:planetName('Mercury'),msign:rashiName(ctx.natal.Mercury.rashi),mhouse:housePhrase(ctx.natal.Mercury.houseLagna),mdig:hubDignity(ctx.natal.Mercury.dignity)})}</p>
<p><b>${hubt('idealIndustries',{ind:hubIndustry(hLord(ctx.c,10)),lord:planetName(hLord(ctx.c,10)),ind2:hubIndustry(ctx.v.current.lord),dasha:planetName(ctx.v.current.lord)})}</b></p>
<p>${transitLine(ctx,'Saturn')} ${transitLine(ctx,'Jupiter')}</p>
<h4>${hub('promotionWindows')}</h4>${favHTML(ctx,[10,11,6],15,60)}
<p class="muted">${hubt('currentDashaUntil',{lord:planetName(ctx.v.current.lord),antar:planetName(ctx.v.currentAntar.lord),date:fmtDashaDate(ctx.v.currentAntar.end)})}</p>`}
function reportWealth(ctx){const yogas=jYogas(ctx.c,ctx.natal).filter(y=>/Dhana|Lakshmi|Rajayoga|Gajakesari/.test(y[0]));
return `<h3>${hubt('horoscopeSuffix',{name:hub('wealth')})}</h3>
<table><tr><th>${hub('house')}</th><th>${hub('lordPlacement')}</th><th>${hub('occupants')}</th><th>${hub('strength')}</th></tr>${houseLine(ctx,2,hub('hWealthSavings'))}${houseLine(ctx,5,hub('hSpecPunya'))}${houseLine(ctx,9,hub('hFortune'))}${houseLine(ctx,11,hub('hIncomeGains'))}${houseLine(ctx,12,hub('hExpenses'))}</table>
<p><b>${hub('dhanaYogas')}</b> ${yogas.length?yogas.map(y=>y[0]).join(', '):hub('noDhana')}</p>
<p>${transitLine(ctx,'Jupiter')} ${transitLine(ctx,'Saturn')}</p>
<h4>${hub('incomeWindows')}</h4>${favHTML(ctx,[2,9,11],15,70)}
<h4>${hub('propertyWindows')}</h4>${favHTML(ctx,[4,11,2],18,75)}
<p class="muted">${hubt('wealthCaution',{lord:planetName(ctx.v.current.lord)})}</p>`}
function reportEducation(ctx){return `<h3>${hubt('horoscopeSuffix',{name:hub('education')})}</h3>
<table><tr><th>${hub('house')}</th><th>${hub('lordPlacement')}</th><th>${hub('occupants')}</th><th>${hub('strength')}</th></tr>${houseLine(ctx,4,hub('hBasicEdu'))}${houseLine(ctx,5,hub('hIntelHigher'))}${houseLine(ctx,9,hub('hHigherGuru'))}</table>
<p>${hubt('eduBody',{mercury:planetName('Mercury'),msign:rashiName(ctx.natal.Mercury.rashi),mhouse:housePhrase(ctx.natal.Mercury.houseLagna),mdig:hubDignity(ctx.natal.Mercury.dignity),mstr:num(pStrength(ctx.natal,'Mercury')),jupiter:planetName('Jupiter'),jsign:rashiName(ctx.natal.Jupiter.rashi),jhouse:housePhrase(ctx.natal.Jupiter.houseLagna),jdig:hubDignity(ctx.natal.Jupiter.dignity),jstr:num(pStrength(ctx.natal,'Jupiter'))})}</p>
<p><b>${hub('focusAreas')}</b> ${hub(pStrength(ctx.natal,'Mercury')>=pStrength(ctx.natal,'Jupiter')?'focusAnalytical':'focusConceptual')}</p>
<h4>${hub('higherWindows')}</h4>${favHTML(ctx,[4,5,9],10,45)}
<p class="muted">${hub('eduRemedy')}</p>`}
function reportMarriage(ctx){const mg=manglik(ctx.p,ctx.c);const karaka=ctx.p.gender=='female'?'Jupiter':'Venus';
const spouseSign=hSign(ctx.c,7);
return `<h3>${hubt('horoscopeSuffix',{name:hub('marriage')})}</h3>
<table><tr><th>${hub('house')}</th><th>${hub('lordPlacement')}</th><th>${hub('occupants')}</th><th>${hub('strength')}</th></tr>${houseLine(ctx,7,hub('hMarriageSpouse'))}${houseLine(ctx,2,hub('hFamily'))}${houseLine(ctx,8,hub('hLongevityInlaws'))}</table>
<p><b>${hubt('spouseTraits',{sign:rashiName(spouseSign),theme:houseTheme(7),lord:planetName(hLord(ctx.c,7)),lsign:rashiName(ctx.natal[hLord(ctx.c,7)].rashi),lhouse:housePhrase(ctx.natal[hLord(ctx.c,7)].houseLagna),karaka:planetName(karaka),ksign:rashiName(ctx.natal[karaka].rashi),khouse:housePhrase(ctx.natal[karaka].houseLagna),kdig:hubDignity(ctx.natal[karaka].dignity)})}</b></p>
<p><b>${hub('manglik')}</b> ${hubt('manglikLine',{mars:planetName('Mars'),sign:rashiName(mg.marsRashi),moonHouse:housePhrase(mg.houseMoon),moon:planetName('Moon'),moonPresent:hub(mg.isMoon?'present':'notPresent'),lagnaHouse:housePhrase(mg.houseLagna),lagnaPresent:hub(mg.isLagna?'present':'notPresent'),advice:hub(mg.is?'manglikAdvice':'noManglik')})}</p>
<p>${transitLine(ctx,'Jupiter')} ${transitLine(ctx,'Venus')}</p>
<h4>${hub('marriageWindows')}</h4>${favHTML(ctx,[7,2,11],18,60)}`}
function reportStock(ctx){const pa=panchanga(new Date());const moonTr=ctx.tr.Moon;
const spec=Math.round((pStrength(ctx.natal,hLord(ctx.c,5))+pStrength(ctx.natal,hLord(ctx.c,11))+pStrength(ctx.natal,'Mercury')+pStrength(ctx.natal,'Rahu'))/4);
const dayTone=hub([1,2,3,5,9,11].includes(moonTr.house)?'supportive':'cautious');
return `<h3>${hub('stock')}</h3>
<p><span class="pill goldPill">${hubt('specSuit',{n:num(spec)})}</span><span class="pill">${hubt('todayTone',{tone:dayTone})}</span></p>
<table><tr><th>${hub('house')}</th><th>${hub('lordPlacement')}</th><th>${hub('occupants')}</th><th>${hub('strength')}</th></tr>${houseLine(ctx,5,hub('hSpeculation'))}${houseLine(ctx,11,hub('hGains'))}${houseLine(ctx,2,hub('wealth'))}${houseLine(ctx,8,hub('hSudden'))}</table>
<p>${hubt('stockBody',{mercury:planetName('Mercury'),mstr:num(pStrength(ctx.natal,'Mercury')),rahu:planetName('Rahu'),rsign:rashiName(ctx.natal.Rahu.rashi),rhouse:housePhrase(ctx.natal.Rahu.houseLagna),moon:planetName('Moon'),msign:rashiName(moonTr.rashi),mnak:nakName(moonTr.nak),mhouse:housePhrase(moonTr.house),tithi:pa.tithi})}</p>
<p>${hub(spec>=65?'specHigh':spec>=45?'specMid':'specLow')}</p>
<p>${transitLine(ctx,'Mercury')} ${transitLine(ctx,'Rahu')}</p>
<p class="muted"><b>${hub('stockDisclaimer')}</b></p>`}
// Chinese zodiac: CNY = new moon between Jan 21 and Feb 20 (elongation crossing).
function chineseNewYear(y){let prev=null;
for(let d=0;d<45;d++){const date=new Date(Date.UTC(y,0,15+d,6,30));
const elong=norm360(moonLon(date)-sunLon(date));
if(prev!==null&&prev>300&&elong<60){const p=istParts(date);if((p.m==0&&p.d>=21)||(p.m==1&&p.d<=20))return date}
prev=elong}
return new Date(Date.UTC(y,1,1,6,30))}
const CN_ANIMALS=['Rat','Ox','Tiger','Rabbit','Dragon','Snake','Horse','Goat','Monkey','Rooster','Dog','Pig'];
const CN_ELEMENTS=['Wood','Wood','Fire','Fire','Earth','Earth','Metal','Metal','Water','Water'];
function chineseSign(dobStr){const[y,m,d]=dobStr.split('-').map(Number);
const date=new Date(Date.UTC(y,m-1,d,6,30));let cy=y;
if(date<chineseNewYear(y))cy=y-1;
return{year:cy,animal:CN_ANIMALS[((cy-4)%12+12)%12],element:CN_ELEMENTS[((cy-4)%10+10)%10],cny:chineseNewYear(cy)}}
function chineseCompat(a,b){const trines=[['Rat','Dragon','Monkey'],['Ox','Snake','Rooster'],['Tiger','Horse','Dog'],['Rabbit','Goat','Pig']];
const clash={Rat:'Horse',Ox:'Goat',Tiger:'Monkey',Rabbit:'Rooster',Dragon:'Dog',Snake:'Pig',Horse:'Rat',Goat:'Ox',Monkey:'Tiger',Rooster:'Rabbit',Dog:'Dragon',Pig:'Snake'};
let s=60;if(a.animal==b.animal)s=78;
else if(trines.some(g=>g.includes(a.animal)&&g.includes(b.animal)))s=92;
else if(clash[a.animal]==b.animal)s=35;
const gen={Wood:'Fire',Fire:'Earth',Earth:'Metal',Metal:'Water',Water:'Wood'};
if(gen[a.element]==b.element||gen[b.element]==a.element)s+=6;
if(a.element==b.element)s+=3;return Math.max(20,Math.min(98,s))}
function reportChinese(ctx){const mine=chineseSign(ctx.p.dob);const now=chineseSign(istDateKey(new Date()));const y27=chineseSign('2027-06-01');
return `<h3>${hubt('chineseCompatTitle',{name:hub('chinese')})}</h3>
<p><span class="pill goldPill">${hubCnSign(mine)}</span><span class="pill">${hubt('chineseYearFrom',{year:num(mine.year),date:fmtDashaDate(mine.cny)})}</span></p>
<p>${hubt('yourChineseSign',{sign:hubCnSign(mine),animal:hubCnAnimal(mine.animal),trait:hubCnTrait(mine.animal),element:hubCnElement(mine.element)})}</p>
<p><b>${hub('currentChineseYear')}</b> ${hubCnSign(now)}. <b>${hubt('compat2027',{sign:hubCnSign(y27),n:num(chineseCompat(mine,y27)),verdict:hub(chineseCompat(mine,y27)>=70?'cnYearSupport':chineseCompat(mine,y27)>=50?'cnYearSteady':'cnYearPatience')})}</b></p>
<h4>${hub('cnCompatCheck')}</h4>
<div class="profileGrid"><div><label>${hub('partnerDob')}</label><input id="cnDob" type="date"></div></div>
<button onclick="chineseCompatCalc()">${hub('checkCompat')}</button><div id="cnOut"></div>`}
function chineseCompatCalc(){if(!requirePaidPlan('level2','reports'))return;const dob=document.getElementById('cnDob').value;if(!dob){showToast(hub('enterPartnerDob'));return}
const mine=chineseSign(profile().dob),other=chineseSign(dob),s=chineseCompat(mine,other);
document.getElementById('cnOut').innerHTML=`<p><span class="pill goldPill">${hubCnSign(mine)}</span> × <span class="pill goldPill">${hubCnSign(other)}</span></p><div class="big">${num(s)}%</div><p>${hub(s>=80?'cnCompatExcellent':s>=60?'cnCompatGood':s>=45?'cnCompatModerate':'cnCompatClash')}</p>`}
function reportsHTML(){const ctx=hubCtx();if(!ctx)return '<p class="muted">'+hub('saveBirthFirst')+'</p>';
const tabs=[['career',hub('career')],['wealth',hub('wealth')],['education',hub('education')],['marriage',hub('marriage')],['stock',hub('stock')],['chinese',hub('chinese')]];
const body=apReport=='career'?reportCareer(ctx):apReport=='wealth'?reportWealth(ctx):apReport=='education'?reportEducation(ctx):apReport=='marriage'?reportMarriage(ctx):apReport=='stock'?reportStock(ctx):reportChinese(ctx);
return `<div class="chips">${tabs.map(([k,v])=>`<button class="${apReport==k?'':'ghost'}" onclick="setReport('${k}')">${v}${lockBadge('level2')}</button>`).join('')}</div>
<p class="muted">${esc(ctx.p.name)} · ${vedicLabel('lagna')} ${rashiName(ctx.c.lagnaRashi)} · ${hub('janmaWord')} ${rashiName(ctx.c.rashi)} · ${nakName(ctx.c.nak)} ${padaPhrase(ctx.c.pada)} · ${planetName(ctx.v.current.lord)} ▶ ${planetName(ctx.v.currentAntar.lord)} ${hub('dasha')}</p>${body}`}
// ---- matching suite ----
function porutham(b,g){const count=((b.nak-g.nak+27)%27)+1; // from girl star to boy star
const dina=[2,4,6,8,9,11,13,15,18,20,22,24,26].includes(count)||count%9==0;
const ganaM={Deva:{Deva:1,Manushya:1,Rakshasa:0},Manushya:{Deva:1,Manushya:1,Rakshasa:0},Rakshasa:{Deva:0,Manushya:0,Rakshasa:1}};
const gana=!!ganaM[GANA[g.nak]][GANA[b.nak]];
const mahendra=[4,7,10,13,16,19,22,25].includes(count);
const stree=count>=13;
const yoni=YONI[b.nak]==YONI[g.nak]||YONI_ENEMY[YONI[b.nak]]!=YONI[g.nak];
const rasiDist=((b.rashi-g.rashi+12)%12)+1;
const rasi=![6,8].includes(rasiDist)&&rasiDist!=2;
const bl=RASHI_LORD[b.rashi],gl=RASHI_LORD[g.rashi];
const rasyadhipati=bl==gl||FRIENDS[bl].includes(gl)||FRIENDS[gl].includes(bl);
const vasya=VASHYA[b.rashi]==VASHYA[g.rashi]||(VASHYA[g.rashi]=='Manava'&&VASHYA[b.rashi]!='Vanachara');
const rajjuGroups=[[0,8,17],[1,7,16,25],[2,6,15,24],[3,5,14,23],[4,13,22,26],[9,12,21],[10,11,20],[18,19]];
const rajjuOf=n=>rajjuGroups.findIndex(gr=>gr.includes(n));
const rajju=rajjuOf(b.nak)!=rajjuOf(g.nak);
const vedhaPairs=[[0,17],[1,16],[2,15],[3,14],[4,13],[5,12],[6,11],[7,10],[8,9],[18,26],[19,25],[20,24],[21,23]];
const vedha=!vedhaPairs.some(([x,y])=>(b.nak==x&&g.nak==y)||(b.nak==y&&g.nak==x));
const rows=[['Dina '+hub('poruthamWord'),dina,hubt('dinaDesc',{n:num(count)})],['Gana '+hub('poruthamWord'),gana,kootaName(GANA[g.nak])+' × '+kootaName(GANA[b.nak])],['Mahendra '+hub('poruthamWord'),mahendra,hub('mahendraDesc')],['Stree Deergha',stree,hub('streeDesc')],['Yoni '+hub('poruthamWord'),yoni,kootaName(YONI[g.nak])+' × '+kootaName(YONI[b.nak])],['Rasi '+hub('poruthamWord'),rasi,hubt('rasiDesc',{n:num(rasiDist)})],['Rasyadhipati',rasyadhipati,planetName(gl)+' × '+planetName(bl)],['Vasya '+hub('poruthamWord'),vasya,hub('vasyaDesc')],['Rajju '+hub('poruthamWord'),rajju,hub(rajju?'rajjuSafe':'rajjuSame')],['Vedha '+hub('poruthamWord'),vedha,hub(vedha?'vedhaNone':'vedhaPair')]]
const score=rows.filter(r=>r[1]).length;
return{rows,score,verdict:hub(score>=8?'verdictMatch':score>=6?'verdictModerate':'verdictAvoid')}}
function matchInputsHTML(prefix){return `<div class="matchGrid">
<div class="personBox"><h3>${t('boyDetails')}</h3><label>${t('name')}</label><input id="${prefix}bn"><label>${t('dob')}</label><input id="${prefix}bd" type="date"><label>${t('timeWord')}</label><input id="${prefix}bt" type="time"><label>${t('city')}</label><input id="${prefix}bc" list="cityList"></div>
<div class="personBox"><h3>${t('girlDetails')}</h3><label>${t('name')}</label><input id="${prefix}gn"><label>${t('dob')}</label><input id="${prefix}gd" type="date"><label>${t('timeWord')}</label><input id="${prefix}gt" type="time"><label>${t('city')}</label><input id="${prefix}gc" list="cityList">${cityDatalist()}</div></div>`}
function readPair(prefix){const v=id=>document.getElementById(id)?.value||'';
if(!v(prefix+'bd')||!v(prefix+'gd')){showToast(t('fillBothDob'));return null}
const bp={name:v(prefix+'bn')||'Boy',dob:v(prefix+'bd'),time:v(prefix+'bt')||'12:00',unknownTime:!v(prefix+'bt'),city:v(prefix+'bc')||'Bangalore'};
const gp={name:v(prefix+'gn')||'Girl',dob:v(prefix+'gd'),time:v(prefix+'gt')||'12:00',unknownTime:!v(prefix+'gt'),city:v(prefix+'gc')||'Bangalore'};
return{bp,gp,b:chart(bp),g:chart(gp)}}
function poruthamCalc(){if(!requirePaidPlan('level2','match'))return;const x=readPair('po');if(!x)return;const r=porutham(x.b,x.g);
apHubOut=`<div class="scoreHead"><div class="big">${num(r.score)} / ${num(10)}</div><span class="scoreBadge ${r.verdict==hub('verdictMatch')?'scoreGood':'scoreMid'}">${r.verdict}</span></div>
<p>${t('boy')}: ${rashiName(x.b.rashi)}, ${nakName(x.b.nak)} ${padaPhrase(x.b.pada)} · ${t('girl')}: ${rashiName(x.g.rashi)}, ${nakName(x.g.nak)} ${padaPhrase(x.g.pada)}</p>
<table>${r.rows.map(row=>`<tr><td>${row[0]}<br><span class="muted">${row[2]}</span></td><td>${row[1]?'✓':'✗'}</td></tr>`).join('')}</table>
<p class="muted">${hub('rajjuNote')}</p>`;render()}
function nakRasiCalc(){if(!requirePaidPlan('level2','match'))return;const bn=+document.getElementById('nrb').value,gn=+document.getElementById('nrg').value;
const b={nak:bn,rashi:Math.floor(bn*(40/3)/30)},g={nak:gn,rashi:Math.floor(gn*(40/3)/30)};
const r=porutham(b,g);const dist=((b.rashi-g.rashi+12)%12)+1;
apHubOut=`<div class="scoreHead"><div class="big">${num(r.score)} / ${num(10)}</div><span class="scoreBadge ${r.verdict==hub('verdictMatch')?'scoreGood':'scoreMid'}">${r.verdict}</span></div>
<p><b>${hubt('nakPoruthamLine',{girl:nakName(gn),girlWord:t('girl'),boy:nakName(bn),boyWord:t('boy'),n:num(((bn-gn+27)%27)+1)})}</b></p>
<p><b>${hubt('rasiPoruthamLine',{girl:rashiName(g.rashi),boy:rashiName(b.rashi),n:num(dist),verdict:hub([6,8].includes(dist)?'shadashtaka':dist==2?'dwidwadasha':'supportive')})}</b></p>
<table>${r.rows.map(row=>`<tr><td>${row[0]}</td><td>${row[1]?'✓':'✗'}</td></tr>`).join('')}</table>`;render()}
function nameRashi(name){const s=String(name).trim().toLowerCase();if(!s)return null;
let best=null;NAK_SYLLABLES.forEach((padas,nak)=>padas.forEach((syl,pada)=>{
if(s.startsWith(syl.toLowerCase())&&(!best||syl.length>best.syl.length))best={syl,nak,pada:pada+1}}));
if(!best)return null;
return{...best,rashi:Math.floor((best.nak*(40/3)+(best.pada-1)*(10/3))/30)}}
function nameMatchCalc(){if(!requirePaidPlan('level2','match'))return;const bn=document.getElementById('nmb').value.trim(),gn=document.getElementById('nmg').value.trim();
if(!bn||!gn){showToast(hub('enterBothNames'));return}
const b=nameRashi(bn),g=nameRashi(gn);if(!b||!g){apHubOut=`<p class="muted">${hub('namaNote')}</p>`;render();return}
const nb=numerology({name:bn,dob:'2000-01-01'},{nak:b.nak}),ng=numerology({name:gn,dob:'2000-01-01'},{nak:g.nak});
const dist=((b.rashi-g.rashi+12)%12)+1;let score=55;
if(![6,8].includes(dist))score+=15;if(dist==2)score-=8;
if(GANA[b.nak]==GANA[g.nak])score+=10;if(NADI[b.nak]!=NADI[g.nak])score+=10;
if(nb.namank&&ng.namank&&(nb.namank==ng.namank||[2,4,6,8].includes(Math.abs(nb.namank-ng.namank))))score+=8;
score=Math.max(0,Math.min(100,score));
apHubOut=`<div class="scoreHead"><div class="big">${num(score)}%</div><span class="scoreBadge ${score>=70?'scoreGood':'scoreMid'}">${hub(score>=80?'excellentName':score>=65?'goodName':score>=50?'moderateWord':'needsCare')}</span></div>
<p>${hubt('syllableLine',{name:esc(bn),syl:b.syl,nak:nakName(b.nak),pada:padaPhrase(b.pada),sign:rashiName(b.rashi),n:num(nb.namank||0)})}<br>
${hubt('syllableLine',{name:esc(gn),syl:g.syl,nak:nakName(g.nak),pada:padaPhrase(g.pada),sign:rashiName(g.rashi),n:num(ng.namank||0)})}</p>
<p class="muted">${hub('namaNote')}</p>`;render()}
function loveCalc(){if(!requirePaidPlan('level2','match'))return;const x=readPair('lv');if(!x)return;
const bVenus=Math.floor(sidLon('Venus',birthUtc(x.bp))/30),gVenus=Math.floor(sidLon('Venus',birthUtc(x.gp))/30);
const moonDist=((x.b.rashi-x.g.rashi+12)%12)+1,venusDist=((bVenus-gVenus+12)%12)+1;
let romance=50;if([1,3,5,7,9,11].includes(moonDist))romance+=18;if([1,5,7,9].includes(venusDist))romance+=16;
if(GANA[x.b.nak]==GANA[x.g.nak])romance+=8;if(NADI[x.b.nak]!=NADI[x.g.nak])romance+=8;
romance=Math.max(0,Math.min(100,romance));
const por=porutham(x.b,x.g),papB=papasamya(x.bp,x.b),papG=papasamya(x.gp,x.g);
const harmony=Math.max(0,Math.min(100,Math.round(por.score*7+romance*0.3-Math.abs(papB.total-papG.total)*2)));
apHubOut=`<div class="scoreHead"><div class="big">${num(romance)}%</div><span class="scoreBadge ${romance>=70?'scoreGood':'scoreMid'}">${hub('loveScore')}</span></div>
<p>${hubt('moonVenusLine',{moon:planetName('Moon'),gsign:rashiName(x.g.rashi),bsign:rashiName(x.b.rashi),mdist:num(moonDist),venus:planetName('Venus'),gvenus:rashiName(gVenus),bvenus:rashiName(bVenus),vdist:num(venusDist)})}</p>
<h4>${hubt('marriedHarmony',{n:num(harmony)})}</h4>
<p>${hubt('poruthamPapaLine',{score:num(por.score),verdict:por.verdict,boy:t('boy'),pb:num(papB.total),girl:t('girl'),pg:num(papG.total),advice:hub(harmony>=70?'harmonyStrong':harmony>=55?'harmonyGood':'harmonyWork')})}</p>
<p class="muted">${hub('loveNote')}</p>`;render()}
function matchingHTML(){const tabs=[['ashtakoota',hub('ashtakoota')],['porutham',hub('porutham10')],['nakrasi',hub('nakRasiShort')],['name',hub('nameMatching')],['love',hub('loveMarriedShort')]];
let body='';
if(apMatchSys=='ashtakoota')body=`<p>${hub('ashtakootaBody')}</p><button onclick="go('match')">${t('match')}</button>`;
else if(apMatchSys=='porutham')body=`<h3>${hub('southPoruthamTitle')}</h3>${matchInputsHTML('po')}<button style="width:100%" onclick="poruthamCalc()">${hub('check10')}</button>`;
else if(apMatchSys=='nakrasi'){const opts=sel=>NAK.map((n,i)=>`<option value="${i}">${nakName(i)}</option>`).join('');
body=`<h3>${hub('nakRasiTitle')}</h3><p class="muted">${hub('noBirthTime')}</p>
<div class="profileGrid"><div><label>${hub('boyNak')}</label><select id="nrb">${opts()}</select></div>
<div><label>${hub('girlNak')}</label><select id="nrg">${opts()}</select></div></div>
<button style="width:100%" onclick="nakRasiCalc()">${hub('checkPorutham')}</button>`}
else if(apMatchSys=='name')body=`<h3>${hub('nameMatchingTitle')}</h3>
<div class="profileGrid"><div><label>${hub('boyName')}</label><input id="nmb"></div><div><label>${hub('girlName')}</label><input id="nmg"></div></div>
<button style="width:100%" onclick="nameMatchCalc()">${hub('checkNameMatch')}</button>`;
else body=`<h3>${hub('loveTitle')}</h3>${matchInputsHTML('lv')}<button style="width:100%" onclick="loveCalc()">${hub('checkLove')}</button>`;
return `<div class="chips">${tabs.map(([k,v])=>`<button class="${apMatchSys==k?'':'ghost'}" onclick="setMatchSys('${k}')">${v}${k!='ashtakoota'?lockBadge('level2'):''}</button>`).join('')}</div>${body}<div id="hubOut">${apHubOut}</div>`}
// ---- Pathfinder Q&A ----
const PATH_Q={
path:[['qMarriageAge','marriageAge'],['qSpouse','spouse'],['qJobBiz','jobBiz'],['qChildren','children'],['qAbroad','abroad'],['qPromotion','promotion'],['qJobChange','jobChange'],['qYogaDosha','yogaDosha'],['qRetirement','retirement']],
y2027:[['q27Career','c27career'],['q27Change','c27change'],['q27Abroad','c27abroad'],['q27Edu','c27edu'],['q27Love','c27love'],['q27Property','c27property']],
jupiter:[['qJupCareer','jupCareer'],['qJupFinance','jupFinance'],['qJupMarriage','jupMarriage'],['qJupEdu','jupEdu']],
saturn:[['qSatCareer','satCareer'],['qSatAbroad','satAbroad'],['qSatMarriage','satMarriage'],['qSatFinance','satFinance'],['qSatProperty','satProperty']]}
function transit2027House(ctx,planet){const janma=ctx.c.rashi;
const start=Math.floor(sidLon(planet,new Date(Date.UTC(2027,0,1,6,30)))/30);
const ing=ingress2027(planet);
return{start,house:((start-janma+12)%12)+1,ing}}
function pathAnswer(ctx,key){const{p,c,natal,v}=ctx;const ageNow=Math.floor((Date.now()-birthUtc(p))/31557600000);
const sat27=transit2027House(ctx,'Saturn'),jup27=transit2027House(ctx,'Jupiter'),rahu27=transit2027House(ctx,'Rahu');
const sade=[12,1,2].includes(sat27.house),dhaiya=[4,8].includes(sat27.house);
switch(key){
case 'marriageAge':return hubt('paMarriageAge',{sign:rashiName(hSign(c,7)),lord:planetName(hLord(c,7)),house:housePhrase(natal[hLord(c,7)].houseLagna)})+'<br>'+favHTML(ctx,[7,2,11],18,60)+hub('paMarriageAgeTail');
case 'spouse':return reportMarriage(ctx);
case 'jobBiz':return reportCareer(ctx);
case 'children':return hubt('paChildren',{sign:rashiName(hSign(c,5)),lord:planetName(hLord(c,5)),lsign:rashiName(natal[hLord(c,5)].rashi),lhouse:housePhrase(natal[hLord(c,5)].houseLagna),lstr:num(pStrength(natal,hLord(c,5))),jupiter:planetName('Jupiter'),jsign:rashiName(natal.Jupiter.rashi),jhouse:housePhrase(natal.Jupiter.houseLagna)})+favHTML(ctx,[5,9,2],20,50)+hub('paChildrenTail');
case 'abroad':return hubt('paAbroad',{sign:rashiName(hSign(c,12)),lord:planetName(hLord(c,12)),lhouse:housePhrase(natal[hLord(c,12)].houseLagna),rahu:planetName('Rahu'),rsign:rashiName(natal.Rahu.rashi),rhouse:housePhrase(natal.Rahu.houseLagna),verdict:hub([3,9,12].includes(natal.Rahu.houseLagna)||[3,9,12].includes(natal[hLord(c,12)].houseLagna)?'paAbroadYes':'paAbroadMid')})+'<br>'+favHTML(ctx,[12,9,3],18,60);
case 'promotion':return hubt('paPromotion',{lord:planetName(hLord(c,10)),str:num(pStrength(natal,hLord(c,10))),sat:transitLine(ctx,'Saturn'),jup:transitLine(ctx,'Jupiter')})+'<br>'+favHTML(ctx,[10,11,2],15,65);
case 'jobChange':return hubt('paJobChange',{lord:planetName(v.current.lord),antar:planetName(v.currentAntar.lord),date:fmtDashaDate(v.currentAntar.end),verdict:hub([6,8,12].includes(ctx.tr.Saturn.house)?'paJobCaution':'paJobOk')})+'<br>'+favHTML(ctx,[10,6,11],18,60);
case 'yogaDosha':{const yogas=jYogas(c,natal),doshas=jDoshas(p,c,natal,ctx.tr);
return '<b>'+hubt('paYogaDosha',{n:num(yogas.length),yogas:yogas.length?yogas.map(y=>y[0]).join(', '):hub('paNoneMajor'),doshas:doshas.filter(d=>d.present).length?doshas.filter(d=>d.present).map(d=>d.name).join(', '):hub('paNoDosha')})+'</b>'}
case 'retirement':return hubt('paRetirement',{lord:planetName(hLord(c,9)),str:num(pStrength(natal,hLord(c,9))),saturn:planetName('Saturn'),house:housePhrase(natal.Saturn.houseLagna)})+favHTML(ctx,[9,5,1],55,90)+hub('paRetirementTail');
case 'c27career':return hubt('pa27Career',{saturn:planetName('Saturn'),ssign:rashiName(sat27.start),shouse:housePhrase(sat27.house),jupiter:planetName('Jupiter'),jsign:rashiName(jup27.start),jhouse:housePhrase(jup27.house),satVerdict:hub([3,6,11].includes(sat27.house)?'pa27SatGood':sade?'pa27SatSade':'pa27SatSteady'),jupVerdict:[2,5,7,9,11].includes(jup27.house)?hub('pa27JupGood'):''});
case 'c27change':return hub([3,6,10,11].includes(sat27.house)||[2,5,9,11].includes(jup27.house)?'pa27ChangeFav':'pa27ChangeStable')+' '+hubt('paSatIngress',{list:sat27.ing.length?sat27.ing.map(x=>fmtDashaDate(x.date)+' → '+rashiName(x.to)).join('; '):hub('paNoSignChange')});
case 'c27abroad':return hubt('pa27Abroad',{rahu:planetName('Rahu'),sign:rashiName(rahu27.start),house:housePhrase(rahu27.house),verdict:hub([3,9,12].includes(rahu27.house)?'pa27AbroadYes':'pa27AbroadMid'),lord:planetName(hLord(c,12))});
case 'c27edu':return hubt('pa27Edu',{jupiter:planetName('Jupiter'),jhouse:housePhrase(jup27.house),jverdict:hub([2,5,9,11].includes(jup27.house)?'pa27EduGood':'pa27EduAsk'),saturn:planetName('Saturn'),shouse:housePhrase(sat27.house),sverdict:hub(sade||dhaiya?'pa27HealthCaution':'pa27HealthSteady')});
case 'c27love':return hubt('pa27Love',{jupiter:planetName('Jupiter'),house:housePhrase(jup27.house),verdict:hub([2,5,7,9,11].includes(jup27.house)?'pa27LoveGood':'pa27LoveSlow'),venus:planetName('Venus'),lord:planetName(hLord(c,7))})+favHTML(ctx,[7,5,11],18,60);
case 'c27property':return hubt('pa27Property',{saturn:planetName('Saturn'),shouse:housePhrase(sat27.house),jupiter:planetName('Jupiter'),jhouse:housePhrase(jup27.house),verdict:hub([4,11].includes(jup27.house)||[3,6,11].includes(sat27.house)?'pa27PropertyYes':'pa27PropertyWait')})+'<br>'+favHTML(ctx,[4,11,2],18,75);
case 'jupCareer':case 'jupFinance':case 'jupMarriage':case 'jupEdu':return hubt('paJupiter',{transit:transitLine(ctx,'Jupiter'),jupiter:planetName('Jupiter'),house:housePhrase(ctx.tr.Jupiter.house),verdict:hub([2,5,7,9,11].includes(ctx.tr.Jupiter.house)?'paJupBless':'paJupPatience'),sign:rashiName(jup27.start),house27:housePhrase(jup27.house),ingress:jup27.ing.length?hubt('paIngress',{list:jup27.ing.map(x=>fmtDashaDate(x.date)+' → '+rashiName(x.to)).join('; ')}):''});
case 'satCareer':return hubt('paSatCareer',{transit:transitLine(ctx,'Saturn'),verdict:hub(sade?'paSatSade':dhaiya?'paSatDhaiya':'paSatSteady')});
case 'satAbroad':return hubt('paSatAbroad',{saturn:planetName('Saturn'),shouse:housePhrase(sat27.house),rahu:planetName('Rahu'),rhouse:housePhrase(rahu27.house),verdict:hub([3,9,12].includes(rahu27.house)?'paSatAbroadYes':'paSatAbroadMid')});
case 'satMarriage':return hubt('paSatMarriage',{saturn:planetName('Saturn'),house:housePhrase(sat27.house),verdict:hub([7,8].includes(sat27.house)?'paSatMarriageHard':'paSatMarriageOk'),lord:planetName(hLord(c,7)),str:num(pStrength(natal,hLord(c,7)))});
case 'satFinance':return hubt('paSatFinance',{status:hub(sade?'paSadeActive':dhaiya?'paDhaiyaActive':'paNoSade'),saturn:planetName('Saturn'),house:housePhrase(sat27.house)})+favHTML(ctx,[2,11,9],18,70);
case 'satProperty':return hubt('paSatProperty',{rahu:planetName('Rahu'),sign:rashiName(rahu27.start),house:housePhrase(rahu27.house),ketu:planetName('Ketu'),verdict:hub([4,8].includes(rahu27.house)?'paPropertyVerify':'paPropertySafe'),lord:planetName(hLord(c,4)),str:num(pStrength(natal,hLord(c,4)))});
default:return hub('selectQuestion')}}
async function pathAskAI(){const ctx=hubCtx();if(!ctx||apPathIdx<0)return;
const q=hub(PATH_Q[apPathTab][apPathIdx][0]);
apPathAIOut='<p class="muted">'+hub('askingAI')+'</p>';render();
const summary=('Janma Rashi: '+RASHI[ctx.c.rashi]+'; Lagna: '+RASHI[ctx.c.lagnaRashi]+'; Nakshatra: '+NAK[ctx.c.nak]+' Pada '+ctx.c.pada+'; Mahadasha: '+ctx.v.current.lord+'; Antardasha: '+ctx.v.currentAntar.lord+'; Saturn 2027 house '+transit2027House(ctx,'Saturn').house+' from Janma; Jupiter 2027 house '+transit2027House(ctx,'Jupiter').house).slice(0,800);
try{const j=await api('askAI',{question:q,language:lang,chartSummary:summary});
applyServerUser(j.user,null);apPathAIOut=`<div class="bubble aiBubble"><b>✦ AstroPulse ${t('ai')}</b><br>${esc(j.answer)}</div>`}
catch(e){if(e.code=='insufficient_credits'){showToast(t('notEnoughCredits'));go('profile');return}
apPathAIOut='<p class="muted">'+hub('aiUnavailablePath')+'</p>'}
render()}
function pathfinderHTML(){const ctx=hubCtx();if(!ctx)return '<p class="muted">'+hub('saveBirthFirst')+'</p>';
const tabs=[['path',hub('tabPathfinder')],['y2027',hub('lifePath2027')],['jupiter',hub('tabJupiterTransit')],['saturn',hub('tabSaturnRahu')]];
const qs=PATH_Q[apPathTab];
return `<div class="chips">${tabs.map(([k,v])=>`<button class="${apPathTab==k?'':'ghost'}" onclick="setPathTab('${k}')">${v}</button>`).join('')}</div>
<div class="chips" style="flex-wrap:wrap;overflow:visible">${qs.map((q,i)=>`<button class="${apPathIdx==i?'':'ghost'}" style="flex:1 1 45%" onclick="apPathIdx=${i};apPathAIOut='';render()">${hub(q[0])}</button>`).join('')}</div>
${apPathIdx>=0?`<div class="card" style="margin:10px 0"><h3>${hub(qs[apPathIdx][0])}</h3>${pathAnswer(ctx,qs[apPathIdx][1])}
<p><button class="ghost" onclick="pathAskAI()">✦ ${hub('askAI')}</button></p><div>${apPathAIOut}</div></div>`:'<p class="muted">'+hub('tapQuestion')+'</p>'}`}
// ---- Festivals 2027 ----
function tithiAt(date){const elong=norm360(moonLon(date)-sunLon(date));return Math.floor(elong/12)+1}
function findFestival(sunSigns,tithiNum){for(let d=0;d<365;d++){const date=istNoon(2027,0,1+d);
const sunSign=Math.floor(sidLon('Sun',date)/30);
if(sunSigns.includes(sunSign)&&tithiAt(date)==tithiNum)return date}return null}
function sankrantiDates(){const out=[];let prev=Math.floor(sidLon('Sun',istNoon(2027,0,1))/30);
for(let d=1;d<365;d++){const date=istNoon(2027,0,1+d),s=Math.floor(sidLon('Sun',date)/30);
if(s!=prev){out.push({date,sign:s});prev=s}}return out}
function festivals2027(){const F=[];const add=(date,name,states)=>{if(date)F.push({date,name,states})};
add(istNoon(2027,0,14),'Makar Sankranti / Pongal',['all','tn','ka','ap','mh','gj','od','wb','up']);
add(findFestival([11,0],23),'Maha Shivaratri',['all','ka','tn','kl','ap','mh','gj','od','wb','as','up']);
add(findFestival([11],15),'Holi (Phalguna Purnima)',['all','up','mh','gj','wb','od','as','ka']);
const ugadi=findFestival([11,0],1);add(ugadi,'Ugadi / Gudi Padwa (Hindu New Year)',['ka','ap','mh','tn']);
add(istNoon(2027,3,14),'Puthandu (Tamil New Year)',['tn']);
add(istNoon(2027,3,14),'Vishu',['kl']);
add(istNoon(2027,3,14),'Bihu (Bohag / Rongali)',['as']);
add(findFestival([2],2),'Rath Yatra',['od','all']);
add(findFestival([4],4),'Ganesh Chaturthi',['mh','ka','ap','tn','gj','all']);
add(findFestival([5],10),'Dasara / Vijayadashami',['ka','ap','tn','mh','gj','up','all']);
add(findFestival([5],7),'Durga Puja Saptami',['wb','as','od','up','all']);
add(findFestival([6],30),'Diwali (Deepavali Amavasya)',['all','ka','tn','kl','ap','mh','gj','od','wb','as','up']);
add(findFestival([7],8),'Janmashtami (Krishna Janmashtami)',['all','up','mh','gj','ka','ap','tn','kl','wb','as','od']);
// Onam: Thiruvonam (Shravana nakshatra) in Chingam (mid-Aug to mid-Sep)
for(let d=0;d<40;d++){const date=istNoon(2027,7,15+d);
if(Math.floor(sidLon('Moon',date)/(40/3))==21){add(date,'Onam (Thiruvonam)',['kl','tn']);break}}
// Tithi vrats all year
for(let d=0;d<365;d++){const date=istNoon(2027,0,1+d),tn=tithiAt(date),shukla=tn<=15,tithi=((tn-1)%15)+1;
if(tithi==11)add(date,shukla?'Shukla Ekadashi':'Krishna Ekadashi',['all']);
if(tn==15&&date.getTime()!==(findFestival([11],15)||0))add(date,'Purnima',['all']);
if(tn==30)add(date,'Amavasya',['all']);
if(tithi==13)add(date,'Pradosh Vrat',['all']);
if(!shukla&&tithi==4)add(date,'Sankashti Chaturthi',['all','mh','ka'])}
for(const s of sankrantiDates())add(s.date,'__sankranti__'+s.sign,['all']);
F.sort((a,b)=>a.date-b.date);
// de-duplicate same date+name
return F.filter((x,i)=>i==0||x.name!=F[i-1].name||istDateKey(x.date)!=istDateKey(F[i-1].date))}
let _festCache=null;
function festivalsHTML(){if(!_festCache)_festCache=festivals2027();
const states=[['all'],['ka'],['tn'],['kl'],['ap'],['mh'],['gj'],['od'],['wb'],['as'],['up']];
const list=_festCache.filter(f=>apFestState=='all'||f.states.includes(apFestState)||f.states.includes('all')&&apFestState=='all');
const shown=apFestState=='all'?list:list.filter(f=>f.states.includes(apFestState));
let lastMonth='';
const rows=shown.map(f=>{const m=fmtMonthYear(2027,istParts(f.date).m);
const head=m!=lastMonth?`<tr><td colspan="2"><b style="color:#f2c94c">${m}</b></td></tr>`:'';lastMonth=m;
const fname=f.name.startsWith('__sankranti__')?hubt('sankrantiSun',{sign:rashiName(+f.name.slice(13))}):hubFestName(f.name);
return head+`<tr><td>${fmtDashaDate(f.date)}<br><span class="muted">${fmtWeekday(f.date)}</span></td><td><b>${fname}</b></td></tr>`}).join('');
return `<h3>${hub('festivals')}</h3>
<label>${hub('state')}</label><select onchange="apFestState=this.value;render()">${states.map(([k])=>`<option value="${k}" ${apFestState==k?'selected':''}>${hubState(k)}</option>`).join('')}</select>
<p class="muted">${hub('festNote')}</p>
<table>${rows||'<tr><td>'+hub('noFestivals')+'</td></tr>'}</table>`}
// ---- Hub page ----
function closeHubSection(){apHubSection='';if(typeof apTool!='undefined')apTool='';render();scrollTo(0,0)}
function hubPage(){const sections=[['reports',hub('reports')],['matching',hub('matching')],['pathfinder',hub('pathfinder')],['festivals',hub('festivals')],['global',apg('globalTools')],['tools',apf('tools')]];
const reqs={reports:'level2',pathfinder:'level2',global:'level3'};
if(!apHubSection||!sections.some(x=>x[0]==apHubSection))return `<h1 class="homeCompactTitle">✦ ${hub('explore')}</h1><div class="toolGrid">${sections.map(([k,v])=>`<button type="button" class="ghost" onclick="setHubSection('${k}')">${v}${reqs[k]?lockBadge(reqs[k]):''}</button>`).join('')}</div>`;
if(apHubSection=='matching'&&apMatchSys!='ashtakoota'&&!hasPaidTier('level2'))apMatchSys='ashtakoota';
const body=apHubSection=='reports'?reportsHTML():apHubSection=='matching'?matchingHTML():apHubSection=='pathfinder'?pathfinderHTML():apHubSection=='festivals'?festivalsHTML():apHubSection=='global'?globalHTML():toolsPage();
const title=(sections.find(x=>x[0]==apHubSection)||[])[1]||hub('explore');
return `<div class="toolBackRow"><button type="button" class="ghost" onclick="closeHubSection()">← ${t('back')}</button><h1>✦ ${title}</h1></div>${apHubSection=='tools'?body:`<div class="card">${body}</div>`}`}
function hubHomeCard(){return `<button type="button" onclick="apHubSection='';navTo('hub')">${hub('allTools')}</button>`}

function globalHTML(){const p=profile();if(!p)return `<p class="muted">${t('fillProfile')}</p>`;
const c=chart(p);return clickRow(apg('settings'),chartSettingsCard())+clickRow(apg('western'),westernCard(p))+clickRow(apg('moonPhase'),moonTarotCard(p))+clickRow(apg('divisional'),divisionalCard(p,c))+clickRow(hub('chineseZodiac'),`<p class="muted">${hub('chineseZodiacNote')}</p><button onclick="setHubSection('reports')">${hub('reports')}</button>`)}
