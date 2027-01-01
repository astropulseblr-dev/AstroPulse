/* SMART DOWNLOAD BUTTON - OLD + NEW APKs, NEVER DOES NOTHING.
   New APK bridge: in-app private-cache download + native Update dialog.
   Old APK / web browser: real <a download> click, then location fallback,
   plus a clickable "open in Chrome" toast link if WebView blocks it.
   Immediate "Starting download..." feedback; reset after 10s fallback /
   15s native no-progress. Manual tap only, no background downloads. */
let apApkBtn=null,apApkVersion='',apApkSafetyTimer=null;
function apApkTxt(key,fallback,version,pct){let msg=fallback;
 try{if(typeof htxt==='function'){const t=htxt(key);if(t&&t!==key)msg=t}}catch(e){}
 return msg.replace('{version}',String(version||apApkVersion||'7.0')).replace('{pct}',String(pct==null?'':pct))}
function apResetApkButton(){
 try{if(apApkSafetyTimer){clearTimeout(apApkSafetyTimer);apApkSafetyTimer=null}
 if(apApkBtn){apApkBtn.disabled=false;
  apApkBtn.textContent=apApkBtn.dataset.apOrigText||apApkTxt('appUpdateInstallApp','Update & Install App')}}catch(e){}}
function apArmApkSafetyTimer(){
 try{if(apApkSafetyTimer)clearTimeout(apApkSafetyTimer);
 apApkSafetyTimer=setTimeout(function(){
  apResetApkButton();
  if(typeof toast==='function')toast(apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.'));
 },15000)}catch(e){}}
function apApkInstalled(){try{if(typeof apInstalledVersion==='function')return apInstalledVersion()}catch(e){}
 try{if(window.AstroAndroid&&typeof AstroAndroid.getInstalledVersionCode==='function'){const c=+AstroAndroid.getInstalledVersionCode();const n=(typeof AstroAndroid.getInstalledVersionName==='function')?String(AstroAndroid.getInstalledVersionName()||''):'';if(c>0||n)return{code:c||null,name:n}}}catch(e){}
 const m=navigator.userAgent.match(/AstroPulseAndroid\/([0-9.]+)(?:\s*\((\d+)\))?/);return m?{code:m[2]?+m[2]:null,name:m[1]}:null}
function apAlreadyLatestToast(version){let msg='You are already using the latest updated version (v'+version+') \u2705';
 try{if(typeof htxt==='function'){const t=htxt('appAlreadyLatest');if(t&&t!=='appAlreadyLatest')msg=t.replace('{version}',String(version))}}catch(e){}
 if(typeof toast==='function')toast(msg)}

function apShowDownloadLinkToast(url){
 try{const old=document.getElementById('apApkLinkToast');if(old)old.remove();
 const a=document.createElement('a');a.id='apApkLinkToast';a.href=url;a.target='_blank';a.rel='noopener';
 a.textContent=apApkTxt('appOpenDownloadChrome','Tap here to open download link in Chrome');
 a.style.cssText='position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:100000;max-width:92vw;padding:13px 18px;border-radius:999px;background:#6b141a;color:#fff;border:2px solid #c99738;box-shadow:0 8px 28px rgba(0,0,0,.35);font-weight:700;text-align:center;text-decoration:none;touch-action:manipulation';
 document.body.appendChild(a);setTimeout(()=>{try{a.remove()}catch(e){}},20000);}catch(e){}}
function apExternalApkDownload(url,version){
 const abs=new URL(url,location.href).href;
 apShowDownloadLinkToast(abs);
 try{const a=document.createElement('a');a.href=abs;a.download='AstroPulse-v'+version+'.apk';a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();a.remove();}catch(e){}
 setTimeout(()=>{try{window.location.href=abs}catch(e){}},350);
}
window.apDownloadApk=function(btn,url,version){
 try{
  url=url||(btn&&btn.dataset&&btn.dataset.apkUrl)||'/AstroPulse-v7.0.apk';
  version=version||(btn&&btn.dataset&&btn.dataset.apkVersion)||'7.0';
  apApkVersion=String(version);
  const inApp=!!(window.AstroAndroid||apApkInstalled());
  if(inApp){
   const inst=apApkInstalled();
   const latestCode=+((btn&&btn.dataset&&btn.dataset.apkCode)||window.__apLatestNativeCode||0);
   if(inst&&inst.code&&latestCode&&inst.code>=latestCode){apAlreadyLatestToast(inst.name||version);return false}
   if(inst&&inst.code&&!latestCode&&typeof fetch==='function'){
    fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(j=>{
     const code=+(j.latestNativeApkVersionCode||j.nativeApkVersionCode||j.latestVersionCode||0);
     if(btn&&btn.dataset)btn.dataset.apkCode=code;
     window.__apLatestNativeCode=code;
     if(j.releaseReady!==true)return;
     apDownloadApk(btn,j.apkUrl||j.downloadUrl||url,j.latestNativeApkVersionName||j.nativeApkVersionName||version);
    }).catch(()=>{if(btn&&btn.dataset)btn.dataset.apkCode=61;window.__apLatestNativeCode=61;apDownloadApk(btn,url,version)});
    return false;
   }
  }
  if(btn){if(btn.disabled)return false;apApkBtn=btn;
   btn.dataset.apOrigText=btn.dataset.apOrigText||btn.textContent;
   btn.disabled=true;
   btn.textContent=apApkTxt('appStartingDownload','Starting download...',version);}
  if(window.AstroAndroid&&typeof window.AstroAndroid.downloadAndInstallApk==='function'){
    if(btn)btn.textContent=apApkTxt('appDownloadingWait','Downloading v'+version+'... Please wait',version);
    apArmApkSafetyTimer();
    window.AstroAndroid.downloadAndInstallApk(new URL(url,location.href).href,String(version));
  }else{
    /* Old APK (e.g. v3.5, no native bridge) or web browser:
       anchor download + location fallback + clickable Chrome toast. */
    setTimeout(apResetApkButton,10000);
    apExternalApkDownload(url,String(version));
  }
 }catch(e){
  if(window.AstroAndroid&&typeof window.AstroAndroid.downloadAndInstallApk==='function'){apResetApkButton();
   if(typeof toast==='function')toast(apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.'))}
  else{setTimeout(apResetApkButton,10000);try{apExternalApkDownload(url,String(version||'7.0'))}catch(_){try{window.location.href=url}catch(__){}}}}
 return false;};
window.apApkDownloadProgress=function(pct,version){
 try{pct=Math.max(0,Math.min(100,Math.round(+pct||0)));
 if(version)apApkVersion=String(version);
 if(pct>=100){apResetApkButton();return}
 apArmApkSafetyTimer();
 if(apApkBtn){apApkBtn.disabled=true;
  apApkBtn.textContent=apApkTxt('appDownloading','Downloading v'+apApkVersion+'... '+pct+'%',apApkVersion,pct)}}catch(e){}};
window.apApkDownloadFailed=function(msg){
 try{apResetApkButton();
 if(typeof toast==='function')toast(msg||apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.'))}catch(e){}};
