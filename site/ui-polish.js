/* AstroPulse UI polish: single-open accordions, smart back, logo reset. */
(function(){
'use strict';
var EXIT_TXT={en:'Press back again to exit',kn:'ನಿರ್ಗಮಿಸಲು ಮತ್ತೆ ಹಿಂದೆ ಒತ್ತಿ',hi:'बाहर निकलने के लिए फिर पीछे दबाएँ',te:'నిష్క్రమించడానికి మళ్లీ వెనుక నొక్కండి',ta:'வெளியேற மீண்டும் பின் அழுத்தவும்',ml:'പുറത്തുകടക്കാൻ വീണ്ടും പിന്നോട്ട് അമർത്തുക',mr:'बाहेर पडण्यासाठी पुन्हा मागे दाबा',gu:'બહાર નીકળવા ફરી પાછળ દબાવો',bn:'বের হতে আবার পেছনে চাপুন',or:'ବାହାରିବାକୁ ପୁଣି ପଛକୁ ଦବାନ୍ତୁ',pa:'ਬਾਹਰ ਨਿਕਲਣ ਲਈ ਫਿਰ ਪਿੱਛੇ ਦਬਾਓ',as:'ওলাই যাবলৈ আকৌ পিছলৈ টিপক',es:'Pulsa atrás otra vez para salir',fr:'Appuyez à nouveau sur retour pour quitter',de:'Zum Beenden erneut zurück drücken',pt:'Toque em voltar novamente para sair',ar:'اضغط رجوع مرة أخرى للخروج',ja:'終了するにはもう一度戻るを押してください',zh:'再按一次返回退出',id:'Tekan kembali lagi untuk keluar'};
var lastBackAt=0;
function exitText(){try{return EXIT_TXT[window.lang]||EXIT_TXT.en}catch(e){return EXIT_TXT.en}}
window.apCollapseAllAccordions=function(){
  var n=0;
  document.querySelectorAll('details[open]').forEach(function(d){d.open=false;n++});
  return n;
};
function anyOverlayOpen(){
  if(window.apActiveModal)return true;
  if(document.body&&document.body.classList.contains('modalOpen'))return true;
  var d=document.getElementById('hubDrawer');
  if(d&&(d.classList.contains('open')||d.innerHTML.trim()))return true;
  var ov=document.querySelector('.modalOverlay');
  if(ov&&ov.offsetParent!==null)return true;
  return false;
}
window.apCloseAllOverlays=function(){
  try{if(typeof window.apCloseAllModals==='function')window.apCloseAllModals()}catch(e){}
  try{if(typeof window.toggleDrawer==='function')window.toggleDrawer(false)}catch(e){}
  ['pricingModal','paidGuardModal','profileModal','familyModal','helpModal','authPromptModal','editProfileModal','termsModal','aiHistoryModal','shareCardModal','downloadsModal','pdfViewerModal','greetingModal','yogaTimelineModal','dashaTimelineModal','gandantaModal'].forEach(function(id){var e=document.getElementById(id);if(e)e.innerHTML=''});
  var d=document.getElementById('hubDrawer');if(d){d.innerHTML='';d.className='hubDrawer'}
  if(document.body)document.body.classList.remove('modalOpen');
  window.apActiveModal=null;if(window.modalHistory)window.modalHistory.length=0;
};
window.resetAppToHomeDefault=function(){
  window.apCloseAllOverlays();
  window.apCollapseAllAccordions();
  lastBackAt=0;
  try{
    if(typeof window.isUserLoggedIn==='function'&&window.isUserLoggedIn()&&typeof window.navTo==='function'){
      window.navTo('home',{period:'daily'});
    }else if(typeof window.render==='function'){window.render()}
  }catch(e){}
  window.apCollapseAllAccordions();
  try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){window.scrollTo(0,0)}
  setTimeout(function(){window.scrollTo(0,0)},60);
};
/* Returns 'handled' when back was consumed, 'exit' when app may exit. */
window.apSmartBack=function(){
  if(anyOverlayOpen()){window.apCloseAllOverlays();return 'handled'}
  if(document.querySelector('details[open]')){window.apCollapseAllAccordions();return 'handled'}
  var cur='home';try{cur=window.page||page||'home'}catch(e){}
  if(cur!=='home'){
    try{window.navTo('home',{period:'daily'})}catch(e){}
    window.scrollTo(0,0);
    return 'handled';
  }
  var now=Date.now();
  if(now-lastBackAt<2000){lastBackAt=0;return 'exit'}
  lastBackAt=now;
  try{if(typeof window.showToast==='function')window.showToast(exitText())}catch(e){}
  return 'handled';
};
/* Browser back: intercept before route application (called from index popstate).
   Returns true when consumed; restores a history entry so the next back
   press is seen again. On confirmed exit (2nd press) returns false. */
window.apHandlePopstate=function(){
  var wasArmed=(Date.now()-lastBackAt<2000);
  var r=window.apSmartBack();
  if(r==='exit'&&wasArmed)return false;
  try{
    if(typeof window.routeState==='function'&&typeof window.routeUrl==='function'){
      var st=window.routeState(0);history.pushState(st,'',window.routeUrl(st));
    }
  }catch(e){}
  return true;
};
/* Single-open accordion per section/container. */
document.addEventListener('toggle',function(e){
  var d=e.target;
  if(!d||d.tagName!=='DETAILS'||!d.open)return;
  var scope=d.closest('.horoAccWrap')||d.parentElement;
  if(!scope)return;
  scope.querySelectorAll('details[open]').forEach(function(o){
    if(o===d)return;
    if(o.contains(d)||d.contains(o))return; /* keep ancestors/descendants */
    o.open=false;
  });
},true);
/* Logo + title click = global reset to Home default. */
function wireBrand(){
  var b=document.querySelector('header .brand');
  if(!b||b.dataset.apResetWired)return;
  b.dataset.apResetWired='1';
  b.style.cursor='pointer';b.style.touchAction='manipulation';
  b.setAttribute('role','button');b.setAttribute('tabindex','0');
  b.setAttribute('aria-label','AstroPulse Home');
  b.addEventListener('click',function(){window.resetAppToHomeDefault()});
  b.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();window.resetAppToHomeDefault()}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wireBrand);
else wireBrand();
})();
