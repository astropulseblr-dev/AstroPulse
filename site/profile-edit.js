// AstroPulse full profile editing: own profile (all users incl. family
// accounts), own saved Family & Friends profiles, and Owner super-edit of
// any user / family account. Single-overlay swap (never stacked), local-first
// save with instant Lagna/Janma Rashi/Nakshatra recalculation, background
// sync via apiFetchWithRetry (through api()), themed toast, no alert().
const AP_EDIT_LANGS=['en','hi','kn','te','ta','bn','mr','gu','ml','or','pa','as','es','fr','de','pt','ar','ja','zh','id'];
const AP_EDIT_L={
edit:['Edit','बदलें','ತಿದ್ದು','సవరించు','திருத்து','সম্পাদনা','संपादित करा','ફેરફાર કરો','തിരുത്തുക','ସମ୍ପାଦନା','ਸੋਧੋ','সম্পাদনা','Editar','Modifier','Bearbeiten','Editar','تعديل','編集','编辑','Ubah'],
editDetails:['Edit Details','विवरण बदलें','ವಿವರ ತಿದ್ದುಪಡಿ','వివరాలు సవరించు','விவரங்களைத் திருத்து','বিবরণ সম্পাদনা','तपशील संपादित करा','વિગતો બદલો','വിവരങ്ങൾ തിരുത്തുക','ବିବରଣୀ ସମ୍ପାଦନା','ਵੇਰਵੇ ਸੋਧੋ','বিৱৰণ সম্পাদনা','Editar datos','Modifier les détails','Details bearbeiten','Editar detalhes','تعديل البيانات','詳細を編集','编辑资料','Ubah Detail'],
editProfile:['Edit Profile','प्रोफ़ाइल बदलें','ಪ್ರೊಫೈಲ್ ತಿದ್ದು','ప్రొఫైల్ సవరించు','சுயவிவரத்தைத் திருத்து','প্রোফাইল সম্পাদনা','प्रोफाइल संपादित करा','પ્રોફાઇલ બદલો','പ്രൊഫൈൽ തിരുത്തുക','ପ୍ରୋଫାଇଲ୍ ସମ୍ପାଦନା','ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ','প্ৰফাইল সম্পাদনা','Editar perfil','Modifier le profil','Profil bearbeiten','Editar perfil','تعديل الملف','プロフィール編集','编辑个人资料','Ubah Profil'],
editFamily:['Edit Family Profile','परिवार प्रोफ़ाइल बदलें','ಕುಟುಂಬ ಪ್ರೊಫೈಲ್ ತಿದ್ದು','కుటుంబ ప్రొఫైల్ సవరించు','குடும்ப சுயவிவரத்தைத் திருத்து','পরিবার প্রোফাইল সম্পাদনা','कुटुंब प्रोफाइल संपादित करा','કુટુંબ પ્રોફાઇલ બદલો','കുടുംബ പ്രൊഫൈൽ തിരുത്തുക','ପରିବାର ପ୍ରୋଫାଇଲ୍ ସମ୍ପାଦନା','ਪਰਿਵਾਰ ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ','পৰিয়াল প্ৰফাইল সম্পাদনা','Editar perfil familiar','Modifier le profil familial','Familienprofil bearbeiten','Editar perfil familiar','تعديل ملف العائلة','家族プロフィール編集','编辑家庭资料','Ubah Profil Keluarga'],
saveChanges:['Save Changes','बदलाव सहेजें','ಬದಲಾವಣೆ ಉಳಿಸಿ','మార్పులు సేవ్ చేయి','மாற்றங்களைச் சேமி','পরিবর্তন সংরক্ষণ','बदल जतन करा','ફેરફાર સાચવો','മാറ്റങ്ങൾ സംരക്ഷിക്കുക','ପରିବର୍ତ୍ତନ ସଞ୍ଚୟ','ਬਦਲਾਅ ਸੰਭਾਲੋ','পৰিৱৰ্তন সংৰক্ষণ','Guardar cambios','Enregistrer','Änderungen speichern','Salvar alterações','حفظ التغييرات','変更を保存','保存更改','Simpan Perubahan'],
updated:['Profile Updated','प्रोफ़ाइल अपडेट हुई','ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲಾಗಿದೆ','ప్రొఫైల్ నవీకరించబడింది','சுயவிவரம் புதுப்பிக்கப்பட்டது','প্রোফাইল আপডেট হয়েছে','प्रोफाइल अद्ययावत झाली','પ્રોફાઇલ અપડેટ થઈ','പ്രൊഫൈൽ പുതുക്കി','ପ୍ରୋଫାଇଲ୍ ଅଦ୍ୟତନ ହେଲା','ਪ੍ਰੋਫਾਈਲ ਅੱਪਡੇਟ ਹੋਈ','প্ৰফাইল আপডেট হ’ল','Perfil actualizado','Profil mis à jour','Profil aktualisiert','Perfil atualizado','تم تحديث الملف','プロフィールを更新しました','资料已更新','Profil Diperbarui'],
relation:['Relation / Label','संबंध / लेबल','ಸಂಬಂಧ / ಲೇಬಲ್','సంబంధం / లేబుల్','உறவு / பெயர்','সম্পর্ক / লেবেল','नाते / लेबल','સંબંધ / લેબલ','ബന്ധം / ലേബൽ','ସମ୍ପର୍କ / ଲେବଲ୍','ਰਿਸ਼ਤਾ / ਲੇਬਲ','সম্পৰ্ক / লেবেল','Relación / etiqueta','Relation / libellé','Beziehung / Bezeichnung','Relação / rótulo','العلاقة / التسمية','関係 / ラベル','关系 / 标签','Hubungan / Label'],
other:['Other','अन्य','ಇತರೆ','ఇతర','மற்றவை','অন্যান্য','इतर','અન્ય','മറ്റുള്ളവ','ଅନ୍ୟ','ਹੋਰ','অন্য','Otro','Autre','Andere','Outro','أخرى','その他','其他','Lainnya'],
spouse:['Spouse','पति/पत्नी','ಸಂಗಾತಿ','జీవిత భాగస్వామి','துணை','স্বামী/স্ত্রী','जोडीदार','જીવનસાથી','ജീവിതപങ്കാളി','ଜୀବନସାଥୀ','ਜੀਵਨ ਸਾਥੀ','জীৱনসংগী','Cónyuge','Conjoint','Ehepartner','Cônjuge','الزوج/الزوجة','配偶者','配偶','Pasangan'],
daughter:['Daughter','बेटी','ಮಗಳು','కుమార్తె','மகள்','মেয়ে','मुलगी','દીકરી','മകൾ','ଝିଅ','ਧੀ','জীয়ৰী','Hija','Fille','Tochter','Filha','الابنة','娘','女儿','Anak Perempuan'],
son:['Son','बेटा','ಮಗ','కుమారుడు','மகன்','ছেলে','मुलगा','દીકરો','മകൻ','ପୁଅ','ਪੁੱਤਰ','পুত্ৰ','Hijo','Fils','Sohn','Filho','الابن','息子','儿子','Anak Laki-laki'],
father:['Father','पिता','ತಂದೆ','తండ్రి','தந்தை','বাবা','वडील','પિતા','അച്ഛൻ','ବାପା','ਪਿਤਾ','পিতৃ','Padre','Père','Vater','Pai','الأب','父','父亲','Ayah'],
mother:['Mother','माँ','ತಾಯಿ','తల్లి','தாய்','মা','आई','માતા','അമ്മ','ମା','ਮਾਂ','মাতৃ','Madre','Mère','Mutter','Mãe','الأم','母','母亲','Ibu'],
friend:['Friend','मित्र','ಸ್ನೇಹಿತ','స్నేహితుడు','நண்பர்','বন্ধু','मित्र','મિત્ર','സുഹൃത്ത്','ବନ୍ଧୁ','ਦੋਸਤ','বন্ধু','Amigo','Ami','Freund','Amigo','صديق','友人','朋友','Teman']};
function apEditTxt(k){const i=AP_EDIT_LANGS.indexOf(typeof lang!='undefined'?lang:'en');const row=AP_EDIT_L[k];return digits((row&&(row[i<0?0:i]||row[0]))||k)}
function apRelationLabel(v){return v&&AP_EDIT_L[String(v).toLowerCase()]?apEditTxt(String(v).toLowerCase()):(v||'')}
function apGenderLabel(g){return g=='Male'?t('male'):g=='Female'?t('female'):g=='Other'?apEditTxt('other'):(g||'—')}
let apEditCtx=null;
function apEditDefaultProfile(p){p=p||{};return{name:p.name||'',gender:p.gender||'',dob:p.dob||'',time:p.time||'',unknownTime:!!p.unknownTime,city:p.city||'Bangalore',state:p.state||'Karnataka',country:p.country||'India',lat:p.lat,lon:p.lon,tz:p.tz||'',relation:p.relation||''}}
function openEditProfileModal(ctx){
  if(!session)return;
  apEditCtx=ctx;
  apModalBeforeOpen('editProfile',()=>{if(apEditCtx)renderEditProfileModal()},()=>{});
  renderEditProfileModal();
}
function openOwnProfileEdit(){const p=acct().profile;if(!p)return;openEditProfileModal({kind:'self',profile:apEditDefaultProfile(p)})}
function openSavedProfileEdit(id){const x=savedProfiles().find(y=>y.id==id);if(!x)return;openEditProfileModal({kind:'saved',id:id,profile:apEditDefaultProfile(x)})}
function openOwnerEdit(email,isFamilyAcct){
  if(!session||!session.owner)return;
  const u=((typeof apOwnerData!='undefined'&&apOwnerData&&apOwnerData.users)||[]).find(y=>y.email==email);
  openEditProfileModal({kind:isFamilyAcct?'ownerFamily':'ownerUser',email:email,profile:apEditDefaultProfile(u&&u.profile)});
}
function closeEditProfileModal(){apModalClose('editProfile')}
function apEditBack(){
  if(window.modalHistory&&window.modalHistory.length){apModalBack();return}
  closeEditProfileModal();render();
}
function editProfileModalHTML(){
  const ctx=apEditCtx;if(!ctx)return'';
  const p=ctx.profile,isFamilyKind=(ctx.kind=='saved'||ctx.kind=='ownerFamily');
  const title=ctx.kind=='ownerFamily'||ctx.kind=='saved'?apEditTxt('editFamily'):apEditTxt('editProfile');
  const back=window.modalHistory&&window.modalHistory.length?apModalBackHTML()
    :`<button type="button" class="modalBack ghost" aria-label="${esc(t('back'))}" title="${esc(t('back'))}" onclick="apEditBack()">←</button>`;
  const relOpts=['','Spouse','Daughter','Son','Father','Mother','Friend','Other'];
  return `<div class="modalOverlay editProfileOverlay" role="dialog" aria-modal="true" aria-label="${esc(title)}" onclick="if(event.target==this)closeEditProfileModal()"><div class="modalBox editProfileBox">
${back}<button type="button" class="modalClose ghost" aria-label="${esc(apm('close'))}" onclick="closeEditProfileModal()">✕</button>
<h2>✏️ ${title}</h2>
${ctx.email?`<p class="muted">${esc(ctx.email)}</p>`:''}
<div class="profileGrid"><div><label for="epn">${t('name')}</label><input id="epn" value="${esc(p.name||'')}" autocomplete="name"></div>
<div><label for="epg">${t('gender')}</label><select id="epg"><option value="" ${!p.gender?'selected':''}>${t('selectGender')}</option><option value="Male" ${p.gender=='Male'?'selected':''}>${t('male')}</option><option value="Female" ${p.gender=='Female'?'selected':''}>${t('female')}</option><option value="Other" ${p.gender=='Other'?'selected':''}>${apEditTxt('other')}</option></select>
<label for="epd">${t('dob')}</label><input id="epd" type="date" value="${esc(p.dob||'')}"></div>
<div><label for="ept">${t('birthTime')}</label><input id="ept" type="time" value="${esc(p.unknownTime?'':(p.time||''))}">${unknownTimeCheck('eput',p.unknownTime,false)}
${isFamilyKind?`<label for="epRelation">${apEditTxt('relation')}</label><select id="epRelation">${relOpts.map(r=>`<option value="${r}" ${p.relation==r?'selected':''}>${r?apRelationLabel(r):'—'}</option>`).join('')}</select>`:''}
${placeSelectorHTML(p,false)}</div></div>
<div id="editProfileStatus"></div>
${typeof apTermsCheckboxHTML=='function'?apTermsCheckboxHTML('apTermsEdit'):''}
<button type="button" class="goldCta editSaveBtn" onclick="saveEditProfile(this)">${apEditTxt('saveChanges')}</button>
</div></div>`;
}
function renderEditProfileModal(){
  const el=document.getElementById('editProfileModal');if(!el)return;
  if(!apEditCtx||window.apActiveModal!='editProfile'){el.innerHTML='';return}
  el.innerHTML=editProfileModalHTML();document.body.classList.add('modalOpen');
}
function apEditCollect(){
  const name=(document.getElementById('epn')?.value||'').trim();
  const dob=document.getElementById('epd')?.value||'';
  if(!name||!dob)return null;
  const unknown=!!document.getElementById('eput')?.checked;
  const timeVal=document.getElementById('ept')?.value||'';
  const cityVal=(document.getElementById('pc')?.value||'').trim()||'Bangalore';
  const place=resolvePlace({city:cityVal,state:document.getElementById('pstate')?.value||'Karnataka',country:document.getElementById('pcountry')?.value||'India'});
  const p={name:name,gender:document.getElementById('epg')?.value||'',dob:dob,
    time:(unknown||!timeVal)?'12:00':timeVal,unknownTime:unknown||!timeVal,
    city:place.city||'Bangalore',state:place.state||'Karnataka',country:place.country||'India',
    lat:place.lat,lon:place.lon,tz:place.tz,updatedAt:Date.now()};
  const rel=document.getElementById('epRelation')?.value;
  if(rel!==undefined)p.relation=rel;
  else if(apEditCtx&&apEditCtx.profile&&apEditCtx.profile.relation)p.relation=apEditCtx.profile.relation;
  // Instant recalculation with the bundled ephemeris.
  try{const c=chart(p);p.rashi=RASHI[c.rashi];p.lagna=RASHI[c.lagnaRashi];p.nakshatra=NAK[c.nak];p.pada=String(c.pada)}catch(e){}
  return p;
}
async function saveEditProfile(btn){
  const ctx=apEditCtx;if(!ctx||!session)return;
  const termsAt=(typeof apRequireTerms=='function')?apRequireTerms('apTermsEdit'):new Date().toISOString();
  if(!termsAt)return; // Terms checkbox pending: blocked, scrolled + shaken + toast
  const p=apEditCollect();
  if(!p){showToast(t('fillProfile'),'error');return}
  p.termsAccepted=true;p.termsAcceptedAt=termsAt;
  if(btn&&typeof setButtonBusy=='function'&&setButtonBusy(btn,true,typeof busyLabel=='function'?busyLabel(0):'…')===false)return;
  let syncPromise=null;
  try{
    if(ctx.kind=='self'){
      const a=acct();a.profile=p;setAcct(a);queueProfileSync(p);
      syncPromise=api('updateUserProfile',{profile:p});
    }else if(ctx.kind=='saved'){
      const list=savedProfiles().map(x=>x.id==ctx.id?{...x,...p,id:ctx.id}:x);
      saveSavedProfiles(list);
      syncPromise=api('updateFamilyProfile',{familyProfile:{...p,id:ctx.id}});
    }else if(ctx.kind=='ownerUser'){
      if(apOwnerData&&apOwnerData.users)apOwnerData.users=apOwnerData.users.map(u=>u.email==ctx.email?{...u,profile:p}:u);
      if(session.email==ctx.email){const a=acct();a.profile=p;setAcct(a);queueProfileSync(p)}
      syncPromise=api('updateUserProfile',{targetUserId:ctx.email,profile:p});
    }else if(ctx.kind=='ownerFamily'){
      if(apOwnerData&&apOwnerData.users)apOwnerData.users=apOwnerData.users.map(u=>u.email==ctx.email?{...u,profile:p}:u);
      if(session.email==ctx.email){const a=acct();a.profile=p;setAcct(a);queueProfileSync(p)}
      syncPromise=api('updateFamilyProfile',{targetFamilyId:ctx.email,profile:p});
    }
  }catch(e){}
  // Local-first: refresh charts/horoscope/Jataka/owner lists immediately,
  // return via back-swap when there is a previous modal.
  const hadHistory=!!(window.modalHistory&&window.modalHistory.length);
  const prev=hadHistory?window.modalHistory[window.modalHistory.length-1]:null;
  try{if(typeof recalculateAllAstroPulseSections=='function')await recalculateAllAstroPulseSections(p);else render();}catch(e){showToast(t('fillProfile'),'error');return}
  if(hadHistory){
    apModalBack();
    if(prev=='profile'){apProfileBirthOpen=true;if(typeof syncProfileModal=='function')syncProfileModal()}
    if(prev=='family'&&typeof renderFamilyModal=='function')renderFamilyModal();
  }else{
    closeEditProfileModal();render();
  }
  showToast((typeof apRecalcToast=='function'?apRecalcToast():apEditTxt('updated'))+' ✓','success');
  if(syncPromise){
    syncPromise.then(()=>{if(ctx.kind=='self')clearProfileSyncQueue();
      if((ctx.kind=='ownerUser'||ctx.kind=='ownerFamily')&&typeof loadOwner=='function'){apOwnerData=null;loadOwner().then(()=>render())}
    }).catch(()=>{/* local-first copy kept; queue/retry on next sync for self */});
  }
}
