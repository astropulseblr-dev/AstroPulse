// AstroPulse zero-false helpers: birth-data banner + legal note (20-lang labels via gdt).
function apTruthEsc(s){return typeof esc=='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function apBirthBanner(p){
 if(!p)return '';
 var place=[p.city,p.state,p.country].filter(Boolean).join(', ');
 var time=p.unknownTime?((typeof gdt=='function'?gdt('unknownNote'):'Birth time unknown')):digits(p.time||'');
 return '<p class="gdtBanner"><b>'+apTruthEsc(p.name||'')+'</b> · '+(typeof gdt=='function'?gdt('birthDate'):'Birth Date')+': '+digits(p.dob||'')
  +' · '+(typeof gdt=='function'?gdt('birthTime'):'Birth Time')+': '+apTruthEsc(time)
  +' · '+(typeof gdt=='function'?gdt('birthPlace'):'Birth Place')+': '+apTruthEsc(place)+'</p>';
}
function apLegalNote(){
 var mini=(typeof gdc=='function')?gdc('mini'):((typeof gdt=='function')?gdt('mini'):'');
 var terms=(typeof gdt=='function')?gdt('viewTerms'):'* Terms & Conditions';
 var loc=(typeof lang!='undefined'&&lang=='kn')?'(ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ)':'(Bangalore, Karnataka)';
 return '<p class="gdtMini">'+mini+' <button type="button" class="gdtTermsLink" onclick="openTermsModal()">'+terms+'</button> '+loc+'.</p>';
}
window.apBirthBanner=apBirthBanner;window.apLegalNote=apLegalNote;

// ---- Single unified active birth profile (ALL sections) ----
// Reads active family profile, then logged-in account profile, then any
// persisted session/localStorage copy. Normalizes field aliases and the
// Bangalore spelling/coords so a saved DOB+TOB+city can never be missed
// by one section (e.g. Gandantara) while another section sees it.
function apNormalizeBirthProfile(p){
 if(!p||typeof p!='object')return null;
 var q=Object.assign({},p);
 q.name=q.name||q.fullName||q.profileName||'';
 q.dob=q.dob||q.dateOfBirth||q.birthDate||q.birth_date||q.date_of_birth||'';if(q.dob&&typeof q.dob=='object')q.dob=q.dob.date||q.dob.value||'';q.dob=String(q.dob||'').trim();
 q.time=q.time||q.tob||q.birthTime||q.timeOfBirth||q.birth_time||'';
 q.city=q.city||q.birthCity||q.birthPlace||q.place||q.birth_place||'';
 if(typeof q.city=='object'&&q.city)q.city=q.city.city||q.city.name||'';
 q.city=String(q.city||'').split(',')[0].trim();
 if(!isFinite(parseFloat(q.lat)))q.lat=q.latitude;if(!isFinite(parseFloat(q.lon)))q.lon=(q.lng!=null?q.lng:q.longitude);q.tz=q.tz||q.timezone||q.timeZone||'';
 if(/^(bengaluru|bangalore)$/i.test(q.city)){q.city='Bangalore';q.state=q.state||'Karnataka';q.country=q.country||'India';
  if(!isFinite(parseFloat(q.lat)))q.lat=12.9716;if(!isFinite(parseFloat(q.lon)))q.lon=77.5946;q.tz=q.tz||'Asia/Kolkata';}
 if(!q.dob)return null;
 if(!q.time&&!q.unknownTime)q.time='12:00';
 if(!q.city)q.city='Bangalore';
 return q;
}
function apCollectProfiles(v,out,depth){
 if(!v||depth>4)return;
 if(Array.isArray(v)){v.forEach(function(x){apCollectProfiles(x,out,depth+1)});return}
 if(typeof v!='object')return;
 if(v.dob||v.dateOfBirth||v.birthDate||v.birth_date||v.date_of_birth)out.push(v);
 ['profile','user','account','activeProfile','birthProfile','data'].forEach(function(k){if(v[k]&&typeof v[k]=='object')apCollectProfiles(v[k],out,depth+1)});
}
function getResolvedBirthProfile(){
 try{
  var sess=null;try{sess=JSON.parse(localStorage.getItem('ap_session')||'null')}catch(e){}
  var email='';try{email=(typeof session!='undefined'&&session&&session.email)||(sess&&sess.email)||''}catch(e){email=(sess&&sess.email)||''}
  if(!email)return null; // login gate: no session, no profile
  var cands=[];
  // 1) Exact sources Jataka/Home use: active family profile, then acct().profile
  try{if(typeof activeProfile=='function')cands.push(activeProfile())}catch(e){}
  try{if(typeof acct=='function'){var a=acct();if(a)cands.push(a.profile)}}catch(e){}
  try{if(typeof session!='undefined'&&session)cands.push(session.profile)}catch(e){}
  if(window.activeBirthProfile)cands.push(window.activeBirthProfile);
  // 2) Persisted copies for THIS account (case-insensitive email key match)
  var keys=[];try{for(var i=0;i<localStorage.length;i++)keys.push(localStorage.key(i))}catch(e){}
  var mine=keys.filter(function(k){return k&&k.toLowerCase()==('ap_acct_'+email).toLowerCase()});
  var acctKeys=keys.filter(function(k){return k&&/^ap_acct_/i.test(k)});
  var scanKeys=mine.concat(['ap_session','ap_extra_profiles','ap_saved_'+email,'ap_profile_sync_queue','ap_profile','ap_user_profile']);
  // Single-account device fallback: if only one account stored, it is this user
  if(!mine.length&&acctKeys.length===1)scanKeys=scanKeys.concat(acctKeys);
  var act=null;try{act=localStorage.getItem('ap_active_'+email)}catch(e){}
  scanKeys.forEach(function(k){
   try{var v=JSON.parse(localStorage.getItem(k)||'null');if(!v)return;
    if(k==='ap_extra_profiles'){
     var list=Array.isArray(v)?v:(Array.isArray(v[email])?v[email]:[]);
     if(act&&act!='main'){var sel=list.find(function(x){return x&&x.id==act});if(sel)cands.unshift(sel)}
     cands=cands.concat(list);
    }else apCollectProfiles(v,cands,0);
   }catch(e){}
  });
  for(var j=0;j<cands.length;j++){var q=apNormalizeBirthProfile(cands[j]);
   if(q){if(!q.name)q.name=String(email).split('@')[0];window.activeBirthProfile=q;return q}}
 }catch(e){}
 return null;
}
function getActiveBirthProfile(){return getResolvedBirthProfile()}
window.getResolvedBirthProfile=getResolvedBirthProfile;
window.getActiveBirthProfile=getActiveBirthProfile;
window.apNormalizeBirthProfile=apNormalizeBirthProfile;

// ---- Mandatory Terms & Conditions acceptance (profile creation/save, sign-up) ----
const AP_TERMS_ACCEPT_L={
en:'I agree to the',hi:'मैं',kn:'ನಾನು',te:'నేను',ta:'நான்',
bn:'আমি',mr:'मी',gu:'હું',ml:'ഞാൻ',or:'ମୁଁ',
pa:'ਮੈਂ',as:'মই',es:'Acepto los',fr:"J'accepte les",de:'Ich akzeptiere die',
pt:'Aceito os',ar:'أوافق على',ja:'以下に同意し',zh:'我同意',id:'Saya menyetujui'};
const AP_TERMS_SUFFIX_L={
en:'and confirm my birth details are accurate.',hi:'से सहमत हूँ और पुष्टि करता/करती हूँ कि मेरे जन्म विवरण सही हैं।',kn:'ಗೆ ಒಪ್ಪುತ್ತೇನೆ ಮತ್ತು ನನ್ನ ಜನ್ಮ ವಿವರಗಳು ನಿಖರವೆಂದು ದೃಢೀಕರಿಸುತ್ತೇನೆ.',te:'కు అంగీకరిస్తున్నాను మరియు నా జన్మ వివరాలు ఖచ్చితమైనవని నిర్ధారిస్తున్నాను.',ta:'-க்கு ஒப்புக்கொள்கிறேன், எனது பிறப்பு விவரங்கள் சரியானவை என உறுதிப்படுத்துகிறேன்.',
bn:'-তে সম্মত আছি এবং আমার জন্মের বিবরণ সঠিক বলে নিশ্চিত করছি।',mr:'शी सहमत आहे आणि माझे जन्म तपशील अचूक असल्याची पुष्टी करतो/करते.',gu:'સાથે સંમત છું અને મારી જન્મ વિગતો સચોટ હોવાની પુષ્ટિ કરું છું.',ml:'അംഗീകരിക്കുന്നു, എന്റെ ജനന വിവരങ്ങൾ കൃത്യമാണെന്ന് ഉറപ്പാക്കുന്നു.',or:'ସହ ସହମତ ଏବଂ ମୋ ଜନ୍ମ ବିବରଣୀ ସଠିକ୍ ବୋଲି ନିଶ୍ଚିତ କରୁଛି।',
pa:'ਨਾਲ ਸਹਿਮਤ ਹਾਂ ਅਤੇ ਪੁਸ਼ਟੀ ਕਰਦਾ/ਕਰਦੀ ਹਾਂ ਕਿ ਮੇਰੇ ਜਨਮ ਵੇਰਵੇ ਸਹੀ ਹਨ।',as:'ৰ সৈতে সন্মত আৰু মোৰ জন্মৰ বিৱৰণ শুদ্ধ বুলি নিশ্চিত কৰোঁ।',es:'y confirmo que mis datos de nacimiento son exactos.',fr:'et je confirme que mes données de naissance sont exactes.',de:'und bestätige, dass meine Geburtsdaten korrekt sind.',
pt:'e confirmo que os meus dados de nascimento estão corretos.',ar:'وأؤكد أن بيانات ميلادي دقيقة.',ja:'、出生情報が正確であることを確認します。',zh:'，并确认我的出生资料准确无误。',id:'dan mengonfirmasi data kelahiran saya akurat.'};
const AP_TERMS_REQUIRED_L={
en:'Terms & Conditions checkbox ✅ pending — Please check the box to create/save your profile.',hi:'नियम व शर्तें चेकबॉक्स ✅ लंबित — प्रोफ़ाइल बनाने/सहेजने के लिए बॉक्स टिक करें।',
kn:'ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳ ಚೆಕ್‌ಬಾಕ್ಸ್ ✅ ಬಾಕಿ ಇದೆ — ಪ್ರೊಫೈಲ್ ರಚಿಸಲು/ಉಳಿಸಲು ಬಾಕ್ಸ್ ಟಿಕ್ ಮಾಡಿ.',te:'నిబంధనలు & షరతుల చెక్‌బాక్స్ ✅ పెండింగ్ — ప్రొఫైల్ సృష్టించడానికి/సేవ్ చేయడానికి బాక్స్ టిక్ చేయండి.',
ta:'விதிமுறைகள் & நிபந்தனைகள் தேர்வுப்பெட்டி ✅ நிலுவையில் — சுயவிவரத்தை உருவாக்க/சேமிக்க பெட்டியைத் தேர்ந்தெடுக்கவும்.',bn:'শর্তাবলী চেকবক্স ✅ বাকি — প্রোফাইল তৈরি/সংরক্ষণ করতে বক্সটি টিক করুন।',
mr:'नियम व अटी चेकबॉक्स ✅ प्रलंबित — प्रोफाइल तयार/जतन करण्यासाठी बॉक्स टिक करा.',gu:'શરતો ચેકબોક્સ ✅ બાકી — પ્રોફાઇલ બનાવવા/સાચવવા બોક્સ ટિક કરો.',ml:'നിബന്ധനകൾ ചെക്ക്‌ബോക്സ് ✅ തീർപ്പാക്കാനുണ്ട് — പ്രൊഫൈൽ സൃഷ്ടിക്കാൻ/സേവ് ചെയ്യാൻ ബോക്സ് ടിക്ക് ചെയ്യുക.',or:'ସର୍ତ୍ତାବଳୀ ଚେକ୍‌ବକ୍ସ ✅ ବାକି — ପ୍ରୋଫାଇଲ୍ ତିଆରି/ସଞ୍ଚୟ କରିବାକୁ ବକ୍ସ ଟିକ୍ କରନ୍ତୁ।',
pa:'ਨਿਯਮ ਤੇ ਸ਼ਰਤਾਂ ਚੈੱਕਬਾਕਸ ✅ ਬਾਕੀ — ਪ੍ਰੋਫਾਈਲ ਬਣਾਉਣ/ਸੰਭਾਲਣ ਲਈ ਬਾਕਸ ਟਿੱਕ ਕਰੋ।',as:'চৰ্তাৱলী চেকবক্স ✅ বাকী — প্ৰফাইল সৃষ্টি/সংৰক্ষণ কৰিবলৈ বক্সটো টিক কৰক।',es:'Casilla de Términos y Condiciones ✅ pendiente — Marca la casilla para crear/guardar tu perfil.',
fr:'Case Conditions générales ✅ en attente — Cochez la case pour créer/enregistrer votre profil.',de:'Checkbox Geschäftsbedingungen ✅ ausstehend — Bitte ankreuzen, um Ihr Profil zu erstellen/speichern.',
pt:'Caixa Termos e Condições ✅ pendente — Assinale a caixa para criar/guardar o seu perfil.',ar:'مربع الشروط والأحكام ✅ معلّق — ضع علامة في المربع لإنشاء/حفظ ملفك.',
ja:'利用規約チェックボックス ✅ 未完了 — プロフィールを作成/保存するにはチェックしてください。',zh:'条款与条件复选框 ✅ 待完成 — 请勾选以创建/保存您的资料。',id:'Kotak Syarat & Ketentuan ✅ tertunda — Centang kotak untuk membuat/menyimpan profil Anda.'};
function apTermsTxt(m){return digits(m[typeof lang!='undefined'?lang:'en']||m.en)}
function apTermsChanged(id){
 var box=document.getElementById(id),row=document.getElementById(id+'Row'),err=document.getElementById(id+'Error');
 if(box&&box.checked){if(row)row.classList.remove('apTermsPending');if(err){err.textContent='';err.hidden=true}}
}
function apTermsCheckboxHTML(id){
 // Never pre-checked: the user must tick ✅ themselves before every
 // account creation / profile save.
 return '<label class="apTermsRow" id="'+id+'Row"><input type="checkbox" id="'+id+'" onchange="apTermsChanged(\''+id+'\')"> <span>'
  +apTermsTxt(AP_TERMS_ACCEPT_L)+' <button type="button" class="gdtTermsLink" onclick="event.preventDefault();openTermsModal()">'
  +(typeof gdt=='function'?gdt('termsTitle'):'Terms & Conditions & Disclaimer')+'</button> '+apTermsTxt(AP_TERMS_SUFFIX_L)+' *</span></label>'
  +'<p class="apTermsError" id="'+id+'Error" role="alert" hidden></p>';
}
function apRequireTerms(id){
 var box=document.getElementById(id);
 if(box&&box.checked){
  var now=new Date().toISOString();
  try{localStorage.setItem('ap_terms_accepted_at',now)}catch(e){}
  apTermsChanged(id);
  return now;
 }
 var row=document.getElementById(id+'Row')||box,err=document.getElementById(id+'Error');
 if(err){err.textContent=apTermsTxt(AP_TERMS_REQUIRED_L);err.hidden=false}
 if(row){row.classList.add('apTermsPending');row.classList.remove('apShake');void row.offsetWidth;row.classList.add('apShake');
  row.scrollIntoView({behavior:'smooth',block:'center'});}
 if(box)setTimeout(function(){box.focus()},350);
 if(typeof showToast=='function')showToast(apTermsTxt(AP_TERMS_REQUIRED_L),'error');
 return null;
}
window.apTermsCheckboxHTML=apTermsCheckboxHTML;window.apRequireTerms=apRequireTerms;window.apTermsChanged=apTermsChanged;

// ---- Instant full-app recalculation after profile edit ----
const AP_RECALC_TOAST_L={
en:'Profile updated — All horoscopes, Yogas, Gandantara & charts recalculated.',
hi:'प्रोफ़ाइल अपडेट हुई — सभी राशिफल, योग, गंडांतर व चार्ट फिर से गणना किए गए।',
kn:'ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ — ಎಲ್ಲಾ ರಾಶಿಫಲ, ಯೋಗ, ಗಂಡಾಂತರ ಮತ್ತು ಜಾತಕಗಳು ಮರುಲೆಕ್ಕಾಚಾರ ಮಾಡಲಾಗಿದೆ.',
te:'ప్రొఫైల్ నవీకరించబడింది — అన్ని రాశిఫలాలు, యోగాలు, గండాంతర & చార్టులు మళ్లీ లెక్కించబడ్డాయి.',
ta:'சுயவிவரம் புதுப்பிக்கப்பட்டது — அனைத்து ராசிபலன்கள், யோகங்கள், கண்டாந்தர & வரைபடங்கள் மீண்டும் கணக்கிடப்பட்டன.',
bn:'প্রোফাইল আপডেট হয়েছে — সব রাশিফল, যোগ, গণ্ডান্তর ও চার্ট পুনরায় গণনা করা হয়েছে।',
mr:'प्रोफाइल अद्ययावत झाली — सर्व राशिभविष्य, योग, गंडांतर व चार्ट पुन्हा मोजले गेले.',
gu:'પ્રોફાઇલ અપડેટ થઈ — બધા રાશિફળ, યોગ, ગંડાંતર અને ચાર્ટ ફરી ગણાયા.',
ml:'പ്രൊഫൈൽ പുതുക്കി — എല്ലാ രാശിഫലങ്ങളും യോഗങ്ങളും ഗണ്ഡാന്തരവും ചാർട്ടുകളും വീണ്ടും കണക്കാക്കി.',
or:'ପ୍ରୋଫାଇଲ୍ ଅଦ୍ୟତନ ହେଲା — ସମସ୍ତ ରାଶିଫଳ, ଯୋଗ, ଗଣ୍ଡାନ୍ତର ଓ ଚାର୍ଟ ପୁଣି ଗଣନା ହେଲା।',
pa:'ਪ੍ਰੋਫਾਈਲ ਅੱਪਡੇਟ ਹੋਈ — ਸਾਰੇ ਰਾਸ਼ੀਫਲ, ਯੋਗ, ਗੰਡਾਂਤਰ ਤੇ ਚਾਰਟ ਮੁੜ ਗਿਣੇ ਗਏ।',
as:'প্ৰফাইল আপডেট হ’ল — সকলো ৰাশিফল, যোগ, গণ্ডান্তৰ আৰু চাৰ্ট পুনৰ গণনা কৰা হ’ল।',
es:'Perfil actualizado — Todos los horóscopos, yogas, gandantara y cartas recalculados.',
fr:'Profil mis à jour — Tous les horoscopes, yogas, gandantara et thèmes recalculés.',
de:'Profil aktualisiert — Alle Horoskope, Yogas, Gandantara und Charts neu berechnet.',
pt:'Perfil atualizado — Todos os horóscopos, yogas, gandantara e mapas recalculados.',
ar:'تم تحديث الملف — أعيد حساب كل الأبراج واليوغا والغاندانتارا والخرائط.',
ja:'プロフィールを更新しました — すべての占星術、ヨーガ、ガンダーンタラ、チャートを再計算しました。',
zh:'资料已更新 — 所有运势、瑜伽、Gandantara 与星盘已重新计算。',
id:'Profil diperbarui — Semua horoskop, yoga, gandantara & bagan dihitung ulang.'};
function apRecalcToast(){return digits(AP_RECALC_TOAST_L[typeof lang!='undefined'?lang:'en']||AP_RECALC_TOAST_L.en)}
// Wipe every stale in-memory/local calculation cache, then re-render so
// Home horoscopes + Simple Summaries, Jataka/D1-D60/Shadbala/Ashtakavarga/
// Dasha, Yoga Timeline, Gandantara, Sade Sati, Panchanga, Muhurat, Match,
// Lal Kitab, Varshaphal, Gemstone, Baby Names, Global and all banners are
// recomputed from the updated DOB/TOB/place (astronomy.min.js + Lahiri +
// new city lat/lon/tz/sunrise-sunset). PDF identity is derived from
// name+dob+tob+city+language, so an edit yields a new fileKey/fileName and
// can never open the old cached PDF. Birthday greeting re-checks new DOB.
async function recalculateAllAstroPulseSections(updatedProfile){
 try{if(typeof _tropCache!='undefined'&&_tropCache&&_tropCache.clear)_tropCache.clear()}catch(e){}
 try{bkChapterHtmlCache={};bkCtxCache=null;bkChaptersCache=null}catch(e){}
 try{gdcCache={}}catch(e){}
 try{if(typeof gdtTransitCache!='undefined')for(var k in gdtTransitCache)delete gdtTransitCache[k]}catch(e){}
 try{apHubOut=''}catch(e){}
 try{if(typeof apPathAIOut!='undefined')apPathAIOut=''}catch(e){}
 try{window._matchScore=null}catch(e){}
 try{apHoroLastKeys=''}catch(e){}
 try{for(var i=localStorage.length-1;i>=0;i--){var lk=localStorage.key(i);
   if(lk&&/^(ap_)?(horo|horoscope|daily|weekly|monthly|yearly|yoga|gandanta|gdt|sade|panchanga|muhurat)(_|$)/i.test(lk))localStorage.removeItem(lk)}}catch(e){}
 // Recompute natal baseline immediately (validates new details).
 var prof=apNormalizeBirthProfile(updatedProfile)||getActiveBirthProfile();
 if(!prof)throw new Error('birth profile missing');
 window.activeBirthProfile=prof;
 var fresh=null;
 if(typeof chart=='function')fresh=chart(prof); // throws on bad details: no fake toast
 try{if(typeof vimshottari=='function'&&fresh)vimshottari(prof,fresh)}catch(e){}
 try{if(typeof panchanga=='function')panchanga(new Date())}catch(e){}
 try{if(typeof horo=='function')horo()}catch(e){}
 try{if(typeof gdtDetect=='function')gdtDetect(prof)}catch(e){}
 try{if(typeof ytlDetect=='function'&&fresh&&typeof jNatal=='function')ytlDetect(prof,fresh,jNatal(prof,fresh))}catch(e){}
 await Promise.resolve();
 try{if(typeof render=='function')render()}catch(e){}
 try{if(typeof syncProfileModal=='function')syncProfileModal()}catch(e){}
 try{if(typeof renderFamilyModal=='function'&&window.apActiveModal=='family')renderFamilyModal()}catch(e){}
 // Birthday greeting sync to new DOB (after edit modal has closed).
 try{if(typeof checkAndShowGreetingPopup=='function')setTimeout(checkAndShowGreetingPopup,700)}catch(e){}
 return {ok:true,chart:fresh,profile:prof};
}
window.recalculateAllAstroPulseSections=recalculateAllAstroPulseSections;
window.apRecalcToast=apRecalcToast;
