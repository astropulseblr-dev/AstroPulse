// AstroPulse 1-click PDF: the real download lives in book.js
// (Android AstroAndroid.downloadRealPdf silent Downloads writer, website
// POST /api/generate-pdf -> Blob auto-download). No print dialog, ever.
// This file only provides the shared HTML builder name for older callers;
// book.js loads after it and installs downloadFullJatakaPdf/printLife.
(function(){
'use strict';
window.buildFullJatakaPdfHtml=function(profileArg){
  if(typeof window.buildFullJatakaBookHtml=='function')
    return window.buildFullJatakaBookHtml(profileArg);
  throw new Error('book_not_loaded');
};
})();
// Help & Support APK link -> v3.9 (heritage.js is large; patch at runtime).
(function(){
'use strict';
function patch(){
  document.querySelectorAll('a[href*="AstroPulse-v4.1.apk"]').forEach(function(a){
    a.href='/AstroPulse-v4.1.apk?v=4.1';a.setAttribute('download','AstroPulse-v4.1.apk');
    a.textContent=a.textContent.replace(/v3\.[25678]/g,'v3.9');
  });
  document.querySelectorAll('.helpDownloadCard h3,.planBadge').forEach(function(el){
    if(/v3\.[78]/.test(el.textContent))el.textContent=el.textContent.replace(/v3\.[78]/g,'v3.9');
  });
}
try{
  new MutationObserver(function(){patch()}).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('DOMContentLoaded',patch);patch();
}catch(e){}
})();
