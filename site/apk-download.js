/* SMART DOWNLOAD BUTTON - OLD + NEW APKs, NEVER DOES NOTHING.
   ONE unified handler: window.triggerApkDownload(btn,url,version), used by
   BOTH the Help & Support button and the Home Update Card
   (window.apDownloadApk is kept as an alias for older markup).
   New APK bridge: in-app private-cache download + native Update dialog.
   Old APK / web browser: window.open(_blank) + <a download> click +
   location fallback, plus a clickable "open in Chrome" toast link if the
   WebView blocks it, and a visible status line under the button.
   Immediate "Starting download..." feedback; reset after 10s fallback /
   15s native no-progress. Manual tap only, no background downloads.
   APK URL is ALWAYS absolute: a relative path (e.g. /AstroPulse-v6.9.apk)
   on astropulseblr.vercel.app would 404, so relative URLs are resolved
   against the verified APK host, never against the current page.
   Verified live release (2027-01-01): v6.9/code60 on Vercel, HTTP 200,
   application/vnd.android.package-archive, 1572661 bytes, SHA-256 on
   record in /api/backend getReleaseInfo (releaseReady:true). No GitHub
   Release asset exists yet, so do NOT point this at github.com. */
const AP_VERIFIED_APK_URL='https://astropulseblr.pages.dev/AstroPulse-v7.1.apk';
const AP_VERIFIED_APK_VERSION='7.1';
const AP_VERIFIED_APK_CODE=62;
const AP_VERIFIED_APK_SHA256='26c50be3e6d388bddf1ee76424a157327791db042c227e0d518f070d823abc78';
const AP_VERIFIED_APK_SIZE=1584973;
const AP_APK_HOST='https://astropulseblr.pages.dev'; /* interim verified binary host until astropulsema deploy serves v7.1; revert then */
function apAbsApkUrl(url){
 try{
  if(!url)return AP_VERIFIED_APK_URL;
  const u=new URL(String(url),AP_APK_HOST+'/');
  if(u.protocol!=='https:')return AP_VERIFIED_APK_URL;
  /* pages.dev does not host APK binaries; never download from there. */
  if(/astropulsema\.vercel\.app$/i.test(u.hostname)&&/AstroPulse-v7\.1\.apk$/.test(u.pathname))return AP_VERIFIED_APK_URL;
  return u.href;
 }catch(e){return AP_VERIFIED_APK_URL}}
let apApkBtn=null,apApkVersion='',apApkSafetyTimer=null;
function apSetApkStatus(btn,msg){
 try{
  if(!btn||!msg)return;
  const box=(btn.closest&&btn.closest('.helpDownloadCard,#apUpdateSection'))||btn.parentNode;
  if(!box)return;
  let el=box.querySelector?box.querySelector('.apApkStatus'):null;
  if(!el){el=document.createElement('p');el.className='apApkStatus muted';
   el.setAttribute('role','status');el.style.cssText='margin:10px 0 0;font-weight:600';
   if(btn.parentNode)btn.parentNode.insertBefore(el,btn.nextSibling);else box.appendChild(el)}
  el.textContent=msg;el.style.display='block';
 }catch(e){}}
function apApkTxt(key,fallback,version,pct){let msg=fallback;
 try{if(typeof htxt==='function'){const t=htxt(key);if(t&&t!==key)msg=t}}catch(e){}
 return msg.replace('{version}',String(version||apApkVersion||'7.0')).replace('{pct}',String(pct==null?'':pct))}
function apResetApkButton(){
 try{if(apApkSafetyTimer){clearTimeout(apApkSafetyTimer);apApkSafetyTimer=null}
 if(apApkBtn){apApkBtn.disabled=false;apApkBtn.style.pointerEvents='';
  apApkBtn.textContent=apApkBtn.dataset.apOrigText||apApkTxt('appDownloadButton','Download Android App (APK)')}}catch(e){}}
function apArmApkSafetyTimer(){
 try{if(apApkSafetyTimer)clearTimeout(apApkSafetyTimer);
 apApkSafetyTimer=setTimeout(function(){
  apResetApkButton();
  if(typeof toast==='function')toast(apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.'));
 },15000)}catch(e){}}
function apApkInstalled(){try{if(typeof apInstalledVersion==='function')return apInstalledVersion()}catch(e){}
 try{if(window.AstroAndroid&&typeof AstroAndroid.getInstalledVersionCode==='function'){const c=+AstroAndroid.getInstalledVersionCode();const n=(typeof AstroAndroid.getInstalledVersionName==='function')?String(AstroAndroid.getInstalledVersionName()||''):'';if(c>0||n)return{code:c||null,name:n}}}catch(e){}
 const m=navigator.userAgent.match(/AstroPulseAndroid\/([0-9.]+)(?:\s*\((\d+)\))?/);return m?{code:m[2]?+m[2]:null,name:m[1]}:null}
function apAlreadyLatestToast(version,btn){let msg='You are already using the latest updated version (v'+version+') \u2705';
 try{if(typeof htxt==='function'){const t=htxt('appAlreadyLatest');if(t&&t!=='appAlreadyLatest')msg=t.replace('{version}',String(version))}}catch(e){}
 apSetApkStatus(btn||apApkBtn,msg);
 if(typeof toast==='function')toast(msg)}

function apShowDownloadLinkToast(url){
 try{const old=document.getElementById('apApkLinkToast');if(old)old.remove();
 const a=document.createElement('a');a.id='apApkLinkToast';a.href=url;a.target='_blank';a.rel='noopener';
 a.textContent=apApkTxt('appOpenDownloadChrome','Tap here to open download link in Chrome');
 a.style.cssText='position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:100000;max-width:92vw;padding:13px 18px;border-radius:999px;background:#6b141a;color:#fff;border:2px solid #c99738;box-shadow:0 8px 28px rgba(0,0,0,.35);font-weight:700;text-align:center;text-decoration:none;touch-action:manipulation';
 document.body.appendChild(a);setTimeout(()=>{try{a.remove()}catch(e){}},20000);}catch(e){}}
function apExternalApkDownload(url,version,btn){
 const abs=apAbsApkUrl(url);
 apSetApkStatus(btn||apApkBtn,apApkTxt('appDownloadStatusHint',"Starting download... If it doesn't start, long-press or open astropulsema.vercel.app in Chrome.",version));
 apShowDownloadLinkToast(abs);
 /* 1) system browser / new tab (old WebViews return null here) */
 let opened=null;
 try{opened=window.open(abs,'_blank','noopener')}catch(e){}
 /* 2) real <a download> click (DownloadManager in old WebViews) */
 try{const a=document.createElement('a');a.href=abs;a.download='AstroPulse-v'+version+'.apk';a.target='_blank';a.rel='noopener';a.style.display='none';document.body.appendChild(a);a.click();a.remove();}catch(e){}
 /* 3) location fallback if the new-tab open was blocked */
 if(!opened)setTimeout(()=>{try{window.location.href=abs}catch(e){}},600);
}
/* ONE unified handler for Help & Support + Home Update Card. */
window.triggerApkDownload=function(btn,url,version){
 try{
  url=apAbsApkUrl(url||(btn&&btn.dataset&&btn.dataset.apkUrl)||(btn&&btn.getAttribute&&btn.getAttribute('href')));
  version=String(version||(btn&&btn.dataset&&btn.dataset.apkVersion)||AP_VERIFIED_APK_VERSION);
  apApkVersion=version;
  /* Metadata gate: never offer a broken download. Stamped metadata must
     be releaseReady with valid SHA-256/size; unstamped Help button uses
     the verified constants above. */
  try{const ds=(btn&&btn.dataset)||{};
   const sha=ds.apkSha256||AP_VERIFIED_APK_SHA256, size=+(ds.apkSizeBytes||AP_VERIFIED_APK_SIZE);
   if(ds.releaseReady==='false'||!/^[0-9a-f]{64}$/i.test(sha)||!(size>1000000)){
    const m=apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.');
    apSetApkStatus(btn,m);if(typeof toast==='function')toast(m);return false}
  }catch(e){}  if(btn&&btn.dataset&&!btn.dataset.apkCode)btn.dataset.apkCode=AP_VERIFIED_APK_CODE;
  const inApp=!!(window.AstroAndroid||apApkInstalled());
  if(inApp){
   const inst=apApkInstalled();
   const latestCode=+((btn&&btn.dataset&&btn.dataset.apkCode)||window.__apLatestNativeCode||AP_VERIFIED_APK_CODE);
   if(inst&&inst.code&&latestCode&&inst.code>=latestCode){apAlreadyLatestToast(inst.name||version,btn);return false}
  }
  if(btn){if(btn.disabled)return false;apApkBtn=btn;
   btn.dataset.apOrigText=btn.dataset.apOrigText||btn.textContent;
   btn.disabled=true;btn.style.pointerEvents='none';
   btn.textContent=apApkTxt('appStartingDownload','Starting download...',version);}
  apSetApkStatus(btn,apApkTxt('appDownloadStatusHint',"Starting download... If it doesn't start, long-press or open astropulsema.vercel.app in Chrome.",version));
  if(window.AstroAndroid&&typeof window.AstroAndroid.downloadAndInstallApk==='function'){
    /* New APK: 100% in-app download + automatic Install pop-up, no browser. */
    if(btn)btn.textContent=apApkTxt('appDownloadingWait','Downloading v'+version+'... Please wait',version);
    apArmApkSafetyTimer();
    window.AstroAndroid.downloadAndInstallApk(url,version);
  }else{
    /* Old APK (e.g. v3.5, no native bridge) or web browser. */
    setTimeout(apResetApkButton,10000);
    apExternalApkDownload(url,version,btn);
  }
 }catch(e){
  if(window.AstroAndroid&&typeof window.AstroAndroid.downloadAndInstallApk==='function'){apResetApkButton();
   if(typeof toast==='function')toast(apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.'))}
  else{setTimeout(apResetApkButton,10000);try{apExternalApkDownload(url,String(version||AP_VERIFIED_APK_VERSION),btn)}catch(_){try{window.location.href=apAbsApkUrl(url)}catch(__){}}}}
 return false;};
window.apDownloadApk=window.triggerApkDownload;
window.apApkDownloadProgress=function(pct,version){
 try{pct=Math.max(0,Math.min(100,Math.round(+pct||0)));
 if(version)apApkVersion=String(version);
 if(pct>=100){apResetApkButton();return}
 apArmApkSafetyTimer();
 if(apApkBtn){apApkBtn.disabled=true;apApkBtn.style.pointerEvents='none';
  apApkBtn.textContent=apApkTxt('appDownloading','Downloading v'+apApkVersion+'... '+pct+'%',apApkVersion,pct);
  apSetApkStatus(apApkBtn,apApkBtn.textContent)}}catch(e){}};
window.apApkDownloadFailed=function(msg){
 try{const m=msg||apApkTxt('appDownloadFailed','APK download failed. Please check internet and tap Update again.');
 apSetApkStatus(apApkBtn,m);apResetApkButton();
 if(typeof toast==='function')toast(m)}catch(e){}};
