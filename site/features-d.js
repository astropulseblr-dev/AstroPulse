function profileFormHTML(p){return `<div class="profileGrid"><div><label>${t('name')}</label><input id="pn" value="${esc(p.name||'')}"></div>
<div><label>${t('gender')}</label><select id="pg"><option value="" ${!p.gender?'selected':''}>${t('selectGender')}</option><option value="Male" ${p.gender=='Male'?'selected':''}>${t('male')}</option><option value="Female" ${p.gender=='Female'?'selected':''}>${t('female')}</option><option value="Other" ${p.gender=='Other'?'selected':''}>${typeof apEditTxt=='function'?apEditTxt('other'):'Other'}</option></select>
<label>${t('dob')}</label><input id="pd" type="date" value="${esc(p.dob||'')}"></div>
<div><label>${t('birthTime')}</label><input id="pt" type="time" value="${esc(p.time||'')}">${unknownTimeCheck('put',p.unknownTime,false)}
${placeSelectorHTML(p,false)}</div></div>${typeof apTermsCheckboxHTML=='function'?apTermsCheckboxHTML('apTermsProfile'):''}<button onclick="saveProfile(this)">${t('save')}</button>`}
const AP_PROFILE_BIRTH_L={en:'Personal & Birth Details',hi:'व्यक्तिगत और जन्म विवरण',kn:'ವೈಯಕ್ತಿಕ ಮತ್ತು ಜನ್ಮ ವಿವರಗಳು',te:'వ్యక్తిగత & జన్మ వివరాలు',ta:'தனிப்பட்ட & பிறப்பு விவரங்கள்',bn:'ব্যক্তিগত ও জন্ম বিবরণ',mr:'वैयक्तिक आणि जन्म तपशील',gu:'વ્યક્તિગત અને જન્મ વિગતો',ml:'വ്യക്തിഗത & ജനന വിവരങ്ങൾ',or:'ବ୍ୟକ୍ତିଗତ ଏବଂ ଜନ୍ମ ବିବରଣୀ',pa:'ਨਿੱਜੀ ਅਤੇ ਜਨਮ ਵੇਰਵੇ',as:'ব্যক্তিগত আৰু জন্ম বিৱৰণ',es:'Datos personales y de nacimiento',fr:'Informations personnelles et de naissance',de:'Persönliche Daten & Geburtsdaten',pt:'Dados pessoais e de nascimento',ar:'البيانات الشخصية وبيانات الولادة',ja:'個人情報と出生情報',zh:'个人与出生资料',id:'Data Pribadi & Kelahiran'};
let apProfileBirthOpen=false;
function profileBirthLabel(){return digits(AP_PROFILE_BIRTH_L[lang]||AP_PROFILE_BIRTH_L.en)}
function profileModalHTML(){const a=acct(),p=a.profile;
const initial=esc(String((p&&p.name)||(session&&session.email)||'A').trim().charAt(0).toUpperCase()||'A');
let birth='';
if(!p){birth=`<section class="profileModalSec"><h3>${apm('setupProfile')}</h3><p class="muted">${t('checkDetails')}</p>${profileFormHTML({name:'',gender:'',dob:'',time:'',city:'Bangalore',state:'Karnataka',country:'India'})}</section>`}
else{let astro='';try{const c=chart(p);astro=`<tr><td>${t('janmaRashi')}</td><td>${rashiName(c.rashi)}</td></tr><tr><td>${vedicLabel('lagna')}</td><td>${rashiName(c.lagnaRashi)}</td></tr><tr><td>${t('nakshatra')}</td><td>${nakName(c.nak)} ${padaPhrase(c.pada)}</td></tr>`}catch(e){}
birth=`<details class="profileBirthDetails"${apProfileBirthOpen?' open':''} ontoggle="apProfileBirthOpen=this.open"><summary><span class="profileBirthArrow" aria-hidden="true">▶</span><span>${profileBirthLabel()}</span></summary><div class="profileBirthBody">
<table class="profileTable"><tr><td>${t('name')}</td><td>${esc(p.name)}</td></tr>
<tr><td>${t('gender')}</td><td>${esc(typeof apGenderLabel=='function'?apGenderLabel(p.gender):(p.gender||'—'))}</td></tr>
<tr><td>${t('dob')}</td><td>${digits(p.dob)}</td></tr>
<tr><td>${t('birthTime')}</td><td>${p.unknownTime?unknownTimeLabel():digits(p.time||'')}</td></tr>
<tr><td>${t('birthCity')}</td><td>${esc([p.city,p.state,p.country].filter(Boolean).join(', '))}</td></tr>${astro}</table>
${p.unknownTime?`<p><button type="button" class="ghost" onclick="closeProfileModal();apTool='rectify';navTo('tools')">${fl('rectify')}</button></p>`:''}
<button type="button" class="ghost profileEditBtn" onclick="openOwnProfileEdit()">${typeof apEditTxt=='function'?apEditTxt('editDetails'):'Edit Details'} ✏️</button></div></details>`}
const planName=isFamily()?t('fullAccess'):(a.planId?planLabel(a.planId):a.pro?t('pro'):apm('freePlan'));
const owner=(session&&session.owner&&apOwnerCenterOpen)?`<section class="profileModalSec ownerCenter">${ownerSection()}</section>`:'';
const status=`<div class="profileStatusPill"><span class="planBadge">${esc(planName)}</span><span class="profilePlanCredits">${session&&session.owner?esc(t('ownerWord'))+' · ':''}${num(a.credits)} ${t('credits')}${a.planExpiresAt?' · '+digits(String(a.planExpiresAt).slice(0,10)):''}</span></div>`;
const actions=`<section class="profileModalSec profileActionsSec"><div class="profileActions">${upgradeBtnHTML()}${familyProfilesBtnHTML()}${helpBtnHTML()}${typeof termsBtnHTML=='function'?termsBtnHTML('ghost'):''}${typeof downloadsBtnHTML=='function'?downloadsBtnHTML():''}${session&&session.owner?`<button type="button" class="ghost profileOwnerBtn" onclick="openOwnerCenter()">👑 ${apm('ownerCenter')}</button>`:''}</div></section>`;
return `<div class="modalOverlay profileOverlay" role="dialog" aria-modal="true" aria-label="${esc(t('profile'))}" onclick="if(event.target==this)closeProfileModal()"><div class="modalBox profileModalBox">
${apModalBackHTML()}<button type="button" class="modalClose ghost" aria-label="${apm('close')}" onclick="closeProfileModal()">✕</button>
<div class="profileModalHead"><div class="avatarBig" aria-hidden="true">${initial}</div><div class="profileHeadText"><h2>${esc(p&&p.name?p.name:t('profile'))}</h2><p class="profileEmail">${esc(session?(session.identifier||session.email):'')}${session&&session.owner?' · '+t('ownerWord'):''}${isFamily()?' · '+t('fullAccess'):''}</p></div></div>
${status}
${birth}
${actions}
${owner}
${session?`<div class="profileFooter"><button type="button" class="signoutBtn profileLogoutBtn" onclick="confirmSignOut()">${t('signout')}</button><p class="profileVersion"><span>AstroPulse v${typeof apDisplayVersion=='function'?apDisplayVersion():(window.AP_WEB_VERSION||'6.9.3')}</span></p></div>`:''}
</div></div>`}
function syncProfileModal(){const el=document.getElementById('profileModal');if(!el)return;
if(session&&apProfileModalOpen&&window.apActiveModal=='profile'){el.innerHTML=profileModalHTML();document.body.classList.add('modalOpen')}
else el.innerHTML=''}
function openProfileModal(){if(!session){authMode='signin';if(page!='home')navTo('home');else render();scrollTo(0,0);return}
apProfileReturnPage=(page&&page!='profile')?page:'home';apModalBeforeOpen('profile',()=>openProfileModal(),()=>{apProfileModalOpen=false;apProfileBirthOpen=false;apProfileEditOpen=false});apProfileModalOpen=true;apProfileBirthOpen=false;apProfileEditOpen=false;syncProfileModal();
if(session&&session.owner&&typeof loadOwner=='function')loadOwner()}
function closeProfileModal(){apProfileModalOpen=false;apProfileBirthOpen=false;apProfileEditOpen=false;apOwnerCenterOpen=false;apModalClose('profile')}
// ---- Numerology + deity mantra ----
function rootNum(n){n=Math.abs(Math.round(n));while(n>9)n=String(n).split('').reduce((s,d)=>s+ +d,0);return n||9}
const NUM_INFO={1:['Sun',['colGold','colOrange'],'wdSunday'],2:['Moon',['colWhite','colSilver'],'wdMonday'],3:['Jupiter',['colYellow'],'wdThursday'],4:['Rahu',['colBlue','colGrey'],'wdSaturday'],5:['Mercury',['colGreen'],'wdWednesday'],6:['Venus',['colWhite','colPink'],'wdFriday'],7:['Ketu',['colSmoky','colMulti'],'wdTuesday'],8:['Saturn',['colBlack','colDarkBlue'],'wdSaturday'],9:['Mars',['colRed'],'wdTuesday']};
function numerology(p,c){const[y,m,d]=p.dob.split('-').map(Number);
const mulank=rootNum(d),bhagyank=rootNum(String(y)+String(m)+String(d));
const chaldean={a:1,b:2,c:3,d:4,e:5,f:8,g:3,h:5,i:1,j:1,k:2,l:3,m:4,n:5,o:7,p:8,q:1,r:2,s:3,t:4,u:6,v:6,w:6,x:5,y:1,z:7};
let nameSum=0;for(const ch of String(p.name).toLowerCase())if(chaldean[ch])nameSum+=chaldean[ch];
const namank=nameSum?rootNum(nameSum):null;
const nr=(typeof J_NAK_REMEDY!='undefined')?J_NAK_REMEDY[c.nak]:null;
return{mulank,bhagyank,namank,deity:nr?nr[0]:'',deityIdx:c.nak,mantra:nr?nr[1]:''}}
function numerologyCard(p,c){const n=numerology(p,c);
const cell=(label,val)=>{const info=NUM_INFO[val];return `<div><span class="muted">${label}</span><div class="big">${num(val)}</div><div class="muted">${planetName(info[0])} · ${info[1].map(k=>apf(k)).join(' / ')} · ${apf(info[2])}</div></div>`};
return `<div class="card"><h2>${apf('numerology')}</h2>
<div class="luckyStrip" style="margin:0">${cell(apf('mulank'),n.mulank)}${cell(apf('bhagyank'),n.bhagyank)}${n.namank?cell(apf('namank'),n.namank):'<div></div>'}</div>
<p><b>${apf('deity')}:</b> ${esc(apfDeity(n.deityIdx,n.deity))} (${nakName(c.nak)})<br><b>${apf('mantra')}:</b> ${esc(n.mantra)}</p>
<p class="muted">${apf('chaldeanNote')}</p></div>`}
// ---- Papasamya + Dasha Sandhi (Kundali Match) ----
function papasamya(p,c){const utc=birthUtc(p);
const malefics=['Mars','Saturn','Rahu','Ketu','Sun'];
const refs={[vedicLabel('lagna')]:c.lagnaRashi,[planetName('Moon')]:c.rashi,[planetName('Venus')]:Math.floor(sidLon('Venus',utc)/30)};
let total=0;const detail=[];
for(const ref in refs){let pts=0;const hits=[];
for(const n of malefics){const sign=Math.floor(sidLon(n,utc)/30),house=((sign-refs[ref]+12)%12)+1;
if([1,2,4,7,8,12].includes(house)){pts++;hits.push(planetName(n)+' ('+housePhrase(house)+')')}}
total+=pts;detail.push(ref+': '+num(pts)+(hits.length?' — '+hits.join(', '):''))}
return{total,detail}}
function dashaSandhi(p,c){const v=vimshottari(p,c),now=Date.now(),day=86400000;
const mahaEnd=(v.current.end.getTime()-now)/day,mahaStart=(now-v.current.start.getTime())/day;
const antarEnd=(v.currentAntar.end.getTime()-now)/day;
const inSandhi=mahaEnd<=180||mahaStart<=90;
return{inSandhi,maha:v.current,antar:v.currentAntar,mahaEndDays:Math.round(mahaEnd),antarEndDays:Math.round(antarEnd),
text:inSandhi?(mahaEnd<=180?apft('sandhiEnds',{lord:planetName(v.current.lord),days:num(Math.round(mahaEnd)),date:fmtDashaDate(v.current.end)}):apft('sandhiBegan',{lord:planetName(v.current.lord),date:fmtDashaDate(v.current.start)})):apft('noSandhi',{lord:planetName(v.current.lord),date:fmtDashaDate(v.current.end),antar:planetName(v.currentAntar.lord),adate:fmtDashaDate(v.currentAntar.end)})}}
function matchExtraHTML(bp,b,gp,g){const pb=papasamya(bp,b),pg=papasamya(gp,g);
const diff=Math.abs(pb.total-pg.total);
const verdict=diff<=2?apf('papaBalanced'):(pb.total>pg.total?apf('papaBoyHigher'):apf('papaGirlHigher'));
return `<h3>${apf('papasamyaTitle')}</h3>
<table><tr><td>${t('boy')}</td><td><b>${num(pb.total)}</b> ${apf('points')}<br><span class="muted">${pb.detail.join('<br>')}</span></td></tr>
<tr><td>${t('girl')}</td><td><b>${num(pg.total)}</b> ${apf('points')}<br><span class="muted">${pg.detail.join('<br>')}</span></td></tr></table>
<p>${verdict} <span class="muted">${apft('papaCounted',{planets:['Mars','Saturn','Rahu','Ketu','Sun'].map(n=>planetName(n)).join(', '),moon:planetName('Moon'),venus:planetName('Venus')})}</span></p>
<h3>${apf('dashaSandhiTitle')}</h3>
<p><b>${t('boy')}:</b> ${dashaSandhi(bp,b).text}</p>
<p><b>${t('girl')}:</b> ${dashaSandhi(gp,g).text}</p>`}
// ---- Combustion + Graha Yuddha (Chapter 13) ----
function combustionWarHTML(p,natal){const utc=birthUtc(p),sun=natal.Sun.lon;
const limits={Moon:12,Mars:17,Mercury:natal.Mercury.retro?12:14,Jupiter:11,Venus:natal.Venus.retro?8:10,Saturn:15};
const sep=n=>{let d=Math.abs(norm360(natal[n].lon-sun));return d>180?360-d:d};
const rows=Object.keys(limits).map(n=>{const s=sep(n),comb=s<=limits[n];
return[planetName(n),digits(s.toFixed(2))+'°',num(limits[n])+'°',comb?'<b class="jWeak">'+apf('combust')+'</b>':apf('notCombust')]});
const tara=['Mars','Mercury','Jupiter','Venus','Saturn'],wars=[];
const elat=n=>{try{return Astronomy.Ecliptic(Astronomy.GeoVector(n,utc,true)).elat}catch(e){return 0}};
for(let i=0;i<tara.length;i++)for(let j=i+1;j<tara.length;j++){
let d=Math.abs(norm360(natal[tara[i]].lon-natal[tara[j]].lon));if(d>180)d=360-d;
if(d<=1){const winner=elat(tara[i])>=elat(tara[j])?tara[i]:tara[j];
wars.push('<p><b>'+apft('warText',{a:planetName(tara[i]),b:planetName(tara[j]),deg:digits(d.toFixed(2)),winner:planetName(winner)})+'</b></p>')}}
return `<h3>${apf('combustionTitle')}</h3>`+jTable(rows,[ju('planet'),apf('distSun'),apf('combLimit'),apf('status')])
+`<h3>${apf('grahaYuddhaTitle')}</h3>`+(wars.length?wars.join(''):'<p>'+apft('noWar',{planets:tara.map(n=>planetName(n)).join(', ')})+'</p>')}
// ================= VEDIC TOOLS =================
let apTool='';
function closeTool(){apTool='';render();scrollTo(0,0)}
function setTool(x){const req={transit2027:'trial',shadbala:'level3',varshaphal:'level3',lal:'level3',vastu:'level3',muhurat:'trial',prashna:'trial',sade:'trial'}[x];if(req&&!requirePaidPlan(req,x=='transit2027'?'transit':'advanced'))return;apTool=x;render()}
const NAK_SYLLABLES=[['Chu','Che','Cho','La'],['Li','Lu','Le','Lo'],['A','Ee','U','Ea'],['O','Va','Vi','Vu'],['Ve','Vo','Ka','Ki'],['Ku','Gha','Ng','Chha'],['Ke','Ko','Ha','Hi'],['Hu','He','Ho','Da'],['Di','Du','De','Do'],['Ma','Mi','Mu','Me'],['Mo','Ta','Ti','Tu'],['Te','To','Pa','Pi'],['Pu','Sha','Na','Tha'],['Pe','Po','Ra','Ri'],['Ru','Re','Ro','Ta'],['Ti','Tu','Te','To'],['Na','Ni','Nu','Ne'],['No','Ya','Yi','Yu'],['Ye','Yo','Ba','Bi'],['Bu','Dha','Bha','Dha'],['Be','Bo','Ja','Ji'],['Ju','Je','Jo','Gha'],['Ga','Gi','Gu','Ge'],['Go','Sa','Si','Su'],['Se','So','Da','Di'],['Du','Tha','Jha','Na'],['De','Do','Cha','Chi']];
const NAME_IDEAS={Chu:['Chudamani','Chunni'],Che:['Chetan','Chetna'],Cho:['Chola','Chotu'],La:['Lakshman','Lakshmi','Lavanya'],Li:['Likhith','Lisha'],Lu:['Luv','Lucky'],Le:['Leela','Lekha'],Lo:['Lokesh','Lohitha'],A:['Arjun','Ananya','Aditya'],Ee:['Eeshwar','Eesha'],U:['Uday','Uma'],Ea:['Eashan','Eashwari'],O:['Omkar','Omisha'],Va:['Varun','Vaishnavi','Vasudha'],Vi:['Vikram','Vidya','Vinay'],Vu:['Vuday','Vunisha'],Ve:['Ved','Vedika','Veena'],Vo:['Vomesh','Vonisha'],Ka:['Karthik','Kavya','Kiran'],Ki:['Kishore','Kiranmai'],Ku:['Kunal','Kumud','Kusum'],Gha:['Ghanashyam','Ghanavi'],Ng:['Nganesh','Ngamya'],Chha:['Chhatra','Chhavi'],Ke:['Keshav','Keshini'],Ko:['Koushik','Komal'],Ha:['Harish','Harini','Hamsa'],Hi:['Hitesh','Himani'],Hu:['Hukum','Huma'],He:['Hemant','Hema'],Ho:['Homesh','Homika'],Da:['Darshan','Daksha','Damini'],Di:['Divya','Dilip','Disha'],Du:['Durga','Dushyant'],De:['Dev','Devika','Deepa'],Do:['Doresh','Dona'],Ma:['Madhav','Madhuri','Manjunath'],Mi:['Mithun','Mithila','Mina'],Mu:['Mukund','Mukta'],Me:['Megha','Meghana','Mohan'],Mo:['Mohan','Mohini'],Ta:['Tarun','Tara','Tanvi'],Ti:['Tilak','Tina'],Tu:['Tushar','Tulasi'],Te:['Tejas','Tejaswini'],To:['Toshit','Toshika'],Pa:['Pavan','Pallavi','Padma'],Pi:['Piyush','Pinky'],Pu:['Puneet','Punitha','Pushpa'],Sha:['Shankar','Shalini','Sharanya'],Na:['Nagaraj','Nagaveni','Nandini'],Tha:['Tharun','Thanuja'],Pe:['Perumal','Pema'],Po:['Ponnappa','Poornima'],Ra:['Ramesh','Radha','Rakesh'],Ri:['Rishi','Ritu','Ritika'],Ru:['Rudra','Rukmini','Rupesh'],Re:['Revanth','Rekha'],Ro:['Rohit','Rohini'],Ni:['Nikhil','Nithya','Nirmala'],Nu:['Nutan','Nupur'],Ne:['Nehru','Neha','Nethra'],No:['Nomal','Nomika'],Ya:['Yash','Yashoda','Yamini'],Yi:['Yishan','Yisha'],Yu:['Yuvraj','Yukta'],Ye:['Yeshwanth','Yeshika'],Yo:['Yogesh','Yogitha'],Ba:['Balaji','Bhavya','Basavaraj'],Bi:['Bindu','Binod'],Bu:['Budhan','Buvana'],Dha:['Dhanush','Dhanalakshmi','Dhanya'],Bha:['Bhaskar','Bhavana','Bharath'],Be:['Benak','Benaka'],Bo:['Bopanna','Bopika'],Ja:['Jagadish','Janani','Jayanth'],Ji:['Jithesh','Jithya'],Ju:['Jugal','Juhi'],Je:['Jeevan','Jeevitha'],Jo:['Jogesh','Joshitha'],Ga:['Ganesh','Gayathri','Ganga'],Gi:['Girish','Girija'],Gu:['Guru','Guruprasad','Guna'],Ge:['Geetha','Geethanjali'],Go:['Gopal','Gopika','Govind'],Sa:['Sandeep','Sandhya','Sangeetha'],Si:['Siddesh','Sindhu','Siri'],Su:['Suresh','Sunitha','Suhas'],Se:['Seetha','Seetharam'],Cha:['Chandru','Chandrika','Chaitra'],Chi:['Chiranjeevi','Chithra']};
function babyNamesHTML(){const p=profile();const c=p?chart(p):null;
return `<h3>${apf('baby')} — ${apf('babySub')}</h3>
<p class="muted">${apf('babyNote')}</p>
<div class="profileGrid"><div><label>${t('dob')}</label><input id="bbd" type="date" value="${p?p.dob:''}"></div>
<div><label>${t('birthTime')}</label><input id="bbt" type="time" value="${p?p.time:''}"></div>
<div><label>${t('birthCity')}</label><input id="bbc" list="cityList" value="${p?esc(p.city):''}"></div></div>
<button onclick="babyNamesCalc()">${apf('showNames')}</button><div id="bbOut">${c?babyNamesResult(p,c):''}</div>`}
function babyNamesResult(p,c){const syl=NAK_SYLLABLES[c.nak][c.pada-1];
const ideas=NAME_IDEAS[syl]||[syl+'deep',syl+'dev',syl+'shree',syl+'nath'];
return `<p><span class="pill goldPill">${nakName(c.nak)} ${padaPhrase(c.pada)}</span><span class="pill">${rashiName(c.rashi)}</span></p>
<p>${apf('tradSyllable')} <b class="big" style="font-size:26px">${syl}</b></p>
<p>${apft('allPada',{nak:nakName(c.nak),list:NAK_SYLLABLES[c.nak].map((s,i)=>num(i+1)+'. '+s).join(' · ')})}</p>
<p><b>${apft('nameIdeas',{syl})}</b> ${ideas.join(', ')}</p>
<p class="muted">${apf('babyChoose')}</p>`}
function babyNamesCalc(){const dob=document.getElementById('bbd').value;if(!dob){showToast(t('fillProfile'));return}
const p={name:'Baby',dob,time:document.getElementById('bbt').value||'12:00',city:document.getElementById('bbc').value||'Bangalore'};
document.getElementById('bbOut').innerHTML=babyNamesResult(p,chart(p))}
function ingress2027(planet){const out=[];let prev=null;
for(let d=0;d<365;d++){const date=new Date(Date.UTC(2027,0,1+d,6,30));
const sign=Math.floor(sidLon(planet,date)/30);
if(prev!==null&&sign!==prev)out.push({date,from:prev,to:sign});prev=sign}
return out}
function transit2027HTML(){const p=profile(),c=p?chart(p):null;
const janma=c?c.rashi:0;
const block=(planet,title,note)=>{const startSign=Math.floor(sidLon(planet,new Date(Date.UTC(2027,0,1,6,30)))/30);
const ing=ingress2027(planet);
const rows=ing.length?ing.map(x=>`<tr><td>${fmtDashaDate(x.date)}</td><td>${rashiName(x.from)} → ${rashiName(x.to)}</td><td>${c?housePhrase(((x.to-janma+12)%12)+1):''}</td></tr>`).join('')
:`<tr><td colspan="3">${apft('noSignChange',{sign:rashiName(startSign)})}</td></tr>`;
return `<h3>${planetName(planet)} — ${title}</h3>
<p>${apf('jan1')} <b>${rashiName(startSign)}</b>${c?' · '+apft('fromJanma',{house:housePhrase(((startSign-janma+12)%12)+1)}):''}. ${note}</p>
<table><tr><th>${apf('ingressDate')}</th><th>${apf('signChange')}</th><th>${apf('houseFromJanma')}</th></tr>${rows}</table>`};
return `<h3>${apf('transit2027')}</h3><p class="muted">${apft('transitNote',{from:c?apft('yourJanma',{sign:rashiName(janma)}):apf('meshaGuest')})}</p>`
+block('Saturn',apf('shaniGochar'),apf('saturnNote'))
+block('Jupiter',apf('guruGochar'),apf('jupiterNote'))
+block('Rahu',apf('rahuGochar'),apf('rahuNote'))
+block('Ketu',apf('ketuGochar'),apf('ketuNote'))}
const GEM={Sun:['gemSun','1 / 12'],Moon:['gemMoon','2'],Mars:['gemMars','3'],Mercury:['gemMercury','4'],Jupiter:['gemJupiter','5'],Venus:['gemVenus','6'],Saturn:['gemSaturn','7'],Rahu:['gemRahu','8'],Ketu:['gemKetu','9']};
function gemHTML(){const p=profile();if(!p)return '<p class="muted">'+apf('saveProfileFirst')+'</p>';
const c=chart(p),v=vimshottari(p,c),lagnaLord=RASHI_LORD[c.lagnaRashi],moonLord=RASHI_LORD[c.rashi];
const row=(label,lord)=>`<tr><td>${label}</td><td>${planetName(lord)}</td><td><b>${apf(GEM[lord][0])}</b></td><td>${num(GEM[lord][1])} ${apf('mukhi')} ${apf('rudraksha')}</td></tr>`;
return `<h3>${apf('gem')}</h3>
<table><tr><th>${apf('basis')}</th><th>${apf('lord')}</th><th>${apf('gemstone')}</th><th>${apf('rudraksha')}</th></tr>
${row(apft('lagnaLord',{sign:rashiName(c.lagnaRashi)}),lagnaLord)}
${row(apft('janmaLord',{sign:rashiName(c.rashi)}),moonLord)}
${row(apf('mahaLord'),v.current.lord)}
${row(apft('nakLord',{nak:nakName(c.nak)}),DASHA_LORDS[c.nak%9])}</table>
<p><b>${apft('primaryRec',{gem:apf(GEM[lagnaLord][0]),lord:planetName(lagnaLord)})}</b></p>
<p class="muted">${apf('gemWarn')}</p>`}
let apVratMonth=null;
function setVratMonth(v){apVratMonth=v;render()}
function vratHTML(){const now=istParts(new Date());
const val=apVratMonth||(now.y+'-'+String(now.m+1).padStart(2,'0'));
const[y,m]=val.split('-').map(Number);const rows=[];
const daysInMonth=new Date(Date.UTC(y,m,0)).getUTCDate();
for(let d=1;d<=daysInMonth;d++){const date=istNoon(y,m-1,d),pa=panchanga(date);
const tn=pa.tithiNum,shukla=tn<=15,tithi=((tn-1)%15)+1;const events=[];
if(tithi==11)events.push(apf(shukla?'evEkadashiShukla':'evEkadashiKrishna'));
if(tithi==13)events.push(apf('evPradosh'));
if(tn==15)events.push(apf('evPurnima'));
if(tn==30)events.push(apf('evAmavasya'));
if(!shukla&&tithi==4)events.push(apf('evSankashti'));
if(shukla&&tithi==4)events.push(apf('evVinayaka'));
if(!shukla&&tithi==14)events.push(apf('evShivaratri'));
if(shukla&&tithi==8)events.push(apf('evDurgaAshtami'));
if(events.length)rows.push(`<tr><td>${num(d)} ${fmtMonth(y,m-1)} (${fmtWeekday(date)})</td><td>${pa.tithi}</td><td><b>${events.join('<br>')}</b></td></tr>`)}
return `<h3>${apf('vrat')}</h3>
<label>${apf('month')}</label><input type="month" value="${val}" onchange="setVratMonth(this.value)">
<p class="muted">${apf('vratNote')}</p>
<table><tr><th>${apf('date')}</th><th>${t('tithi')}</th><th>${apf('vratFestival')}</th></tr>${rows.join('')||'<tr><td colspan="3">'+apf('noVrat')+'</td></tr>'}</table>`}
function choghadiyaHTML(){const pa=panchanga(new Date()),day=pa.day;
const names=['Udveg','Char','Labh','Amrit','Kaal','Shubh','Rog'];
const dayStart={0:0,1:3,2:6,3:2,4:5,5:1,6:4}; // Sun..Sat first choghadiya index
const good={Amrit:'qBest',Shubh:'qGood',Labh:'qGood',Char:'qTravel',Udveg:'qAvoid',Kaal:'qAvoid',Rog:'qAvoid'};
const seg=(a,b,startIdx)=>Array.from({length:8},(_,i)=>{const s=a+(b-a)*i/8,e=a+(b-a)*(i+1)/8;
const name=names[(startIdx+i)%7];const nowMin=istParts(new Date()).hh*60+istParts(new Date()).mm;
const isNow=nowMin>=s&&nowMin<e;
return `<tr${isNow?' style="background:#c9a22733"':''}><td>${fmtMin(s)}–${fmtMin(e)}${isNow?' ◀ '+apf('nowWord'):''}</td><td><b>${apfChog(name)}</b></td><td>${apf(good[name])}</td></tr>`}).join('');
const nightStart=(dayStart[day]+5)%7;
const horaLords=['Sun','Venus','Mercury','Moon','Saturn','Jupiter','Mars'];
const dayLord=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'][day];
const horaRows=Array.from({length:12},(_,i)=>{const s=pa.sunriseMin+(pa.sunsetMin-pa.sunriseMin)*i/12,e=pa.sunriseMin+(pa.sunsetMin-pa.sunriseMin)*(i+1)/12;
const lord=horaLords[(horaLords.indexOf(dayLord)+i)%7];
return `<tr><td>${fmtMin(s)}–${fmtMin(e)}</td><td>${planetName(lord)} ${apf('horaWord')}</td></tr>`}).join('');
return `<h3>${apf('choghadiya')}</h3><p class="muted">${fmtISTDate(new Date())} · ${apf('sunrise')} ${pa.sunrise} · ${apf('sunset')} ${pa.sunset} (${esc(pa.coords.name)})</p>
<h4>${apf('dayChog')}</h4><table>${seg(pa.sunriseMin,pa.sunsetMin,dayStart[day])}</table>
<h4>${apf('nightChog')}</h4><table>${seg(pa.sunsetMin,pa.sunriseMin+1440,nightStart)}</table>
<h4>${apf('dayHora')}</h4><table>${horaRows}</table>
<p class="muted">${apf('chogNote')}</p>`}
let apPrashnaAI=false,apPrashnaOut='';
function togglePrashnaAI(el){apPrashnaAI=el.checked;render()}
async function prashnaAsk(){const q=document.getElementById('prq').value.trim();
const city=document.getElementById('prc').value.trim()||(profile()?profile().city:'Bangalore');
if(!q){showToast(apf('typeQuestion'));return}
const now=new Date(),coords=cityCoords(city),lag=lagnaLon(now,coords.lat,coords.lon);
const lagnaSign=Math.floor(lag/30),moonSign=Math.floor(sidLon('Moon',now)/30);
const tr=transits(now,moonSign);
window._jNatal=null;
const chartHTML=jStyledChart(apf('prashna'),fmtISTDate(now),n=>tr[n].rashi,lagnaSign);
const moonHouse=((moonSign-lagnaSign+12)%12)+1;
const benefic=[1,4,5,7,9,10,11].includes(moonHouse);
let answer=apft('prashnaHead',{lagna:rashiName(lagnaSign),moon:planetName('Moon'),sign:rashiName(moonSign),house:housePhrase(moonHouse)})+(benefic?apf('prashnaBenefic'):apf('prashnaChallenge'))+apft('prashnaTail',{jupiter:planetName('Jupiter'),jsign:rashiName(tr.Jupiter.rashi),saturn:planetName('Saturn'),ssign:rashiName(tr.Saturn.rashi)});
if(apPrashnaAI){apPrashnaOut='<p class="muted">'+apf('askingAI')+'</p>';render();
try{const summary=('Prashna (horary) chart now: Lagna '+RASHI[lagnaSign]+'; Moon '+RASHI[moonSign]+' house '+moonHouse+' from Lagna; transits '+J_PLANETS.map(n=>n+' '+RASHI[tr[n].rashi]).join(', ')).slice(0,800);
const j=await api('askAI',{question:q,language:lang,chartSummary:summary});
applyServerUser(j.user,null);answer=j.answer}
catch(e){if(e.code=='insufficient_credits'){showToast(t('notEnoughCredits'));go('profile');return}
answer+=apf('aiUnavailable')}}
apPrashnaOut=`<p><b>Q:</b> ${esc(q)}</p><div class="jCharts">${chartHTML}</div><p>${esc(answer)}</p>`;render()}
function prashnaHTML(){const p=profile();
return `<h3>${apf('prashna')}</h3>
<p class="muted">${apf('prashnaNote')}</p>
<label>${apf('yourQuestion')}</label><input id="prq" placeholder="${esc(apf('prashnaPlaceholder'))}">
<label>${t('city')}</label><input id="prc" list="cityList" value="${p?esc(p.city):''}">
<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" style="width:auto" ${apPrashnaAI?'checked':''} onchange="togglePrashnaAI(this)"> ${apf('aiAnswer')}</label>
<button onclick="prashnaAsk()">${apf('castPrashna')}</button><div id="prOut">${apPrashnaOut}</div>`}
function toolsPage(){const tabs=[['baby',apf('baby')],['transit2027',apf('transit2027')],['gem',apf('gem')],['vrat',apf('vrat')],['choghadiya',apf('choghadiya')],['prashna',apf('prashna')],['muhurat',fl('muhurat')],['rectify',fl('rectify')],['sade',fl('sade')],['shadbala',ult('shadbala')],['varshaphal',ult('varshaphal')],['lal',ult('lal')],['vastu',ult('vastu')]];
const reqs={transit2027:'trial',shadbala:'level3',varshaphal:'level3',lal:'level3',vastu:'level3',muhurat:'trial',prashna:'trial',sade:'trial'};
if(!apTool||!tabs.some(x=>x[0]==apTool))return `<h1 class="homeCompactTitle">✦ ${apf('tools')}</h1><div class="toolGrid">${tabs.map(([k,v])=>`<button type="button" class="ghost" onclick="setTool('${k}')">${v}${reqs[k]?lockBadge(reqs[k]):''}</button>`).join('')}</div>`;
const body=apTool=='muhurat'?muhuratHTML():apTool=='rectify'?rectifyHTML():apTool=='sade'?sadeToolHTML():apTool=='baby'?babyNamesHTML():apTool=='transit2027'?transit2027HTML():apTool=='gem'?gemHTML():apTool=='vrat'?vratHTML():apTool=='choghadiya'?choghadiyaHTML():apTool=='shadbala'?shadbalaHTML():apTool=='varshaphal'?varshaphalHTML():apTool=='lal'?lalKitabHTML():apTool=='vastu'?vastuHTML():prashnaHTML();
const title=(tabs.find(x=>x[0]==apTool)||[])[1]||apf('tools');
return `<div class="toolBackRow"><button type="button" class="ghost" onclick="closeTool()">← ${t('back')}</button><h1>${title}</h1></div><div class="card">${body}</div>`}
function toolsHomeCard(){return `<button type="button" onclick="apTool='';navTo('tools')">${apf('tools')}</button>`}
