// AstroPulse instant background PDF downloads: job queue + pill + modal.
(function(){
'use strict';
var KEY='downloadsQueue',runtime={},timers={},pillHideTimer=null;
var L={
en:['My Downloads','Downloading Jataka PDF','PDF Saved to Downloads — Tap to Open','Preparing','Generating','Saving','Completed','Failed','Retry','Cancel','Open PDF','Download Again','Delete','No downloads yet','Cancelled','Download failed. Please try again.','Interrupted. Please retry.','Timed out. Please retry.'],
hi:['मेरे डाउनलोड','जातक PDF डाउनलोड हो रहा है','PDF डाउनलोड में सहेजा गया — खोलने के लिए टैप करें','तैयार हो रहा है','बन रहा है','सहेजा जा रहा है','पूर्ण','विफल','पुनः प्रयास','रद्द करें','PDF खोलें','फिर डाउनलोड करें','हटाएँ','अभी कोई डाउनलोड नहीं','रद्द किया गया','डाउनलोड विफल। पुनः प्रयास करें।','बाधित हुआ। पुनः प्रयास करें।','समय समाप्त। पुनः प्रयास करें।'],
kn:['ನನ್ನ ಡೌನ್‌ಲೋಡ್‌ಗಳು','ಜಾತಕ PDF ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ','PDF ಡೌನ್‌ಲೋಡ್‌ಗಳಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ — ತೆರೆಯಲು ಟ್ಯಾಪ್ ಮಾಡಿ','ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ','ರಚಿಸಲಾಗುತ್ತಿದೆ','ಉಳಿಸಲಾಗುತ್ತಿದೆ','ಪೂರ್ಣಗೊಂಡಿದೆ','ವಿಫಲವಾಗಿದೆ','ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ','ರದ್ದುಗೊಳಿಸಿ','PDF ತೆರೆಯಿರಿ','ಮತ್ತೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ','ಅಳಿಸಿ','ಇನ್ನೂ ಡೌನ್‌ಲೋಡ್‌ಗಳಿಲ್ಲ','ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ','ಡೌನ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.','ಅಡಚಣೆಯಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.','ಸಮಯ ಮೀರಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.'],
te:['నా డౌన్‌లోడ్‌లు','జాతక PDF డౌన్‌లోడ్ అవుతోంది','PDF డౌన్‌లోడ్‌లలో సేవ్ చేయబడింది — తెరవడానికి నొక్కండి','సిద్ధం చేస్తోంది','రూపొందిస్తోంది','సేవ్ చేస్తోంది','పూర్తయింది','విఫలమైంది','మళ్లీ ప్రయత్నించండి','రద్దు చేయండి','PDF తెరవండి','మళ్లీ డౌన్‌లోడ్ చేయండి','తొలగించండి','ఇంకా డౌన్‌లోడ్‌లు లేవు','రద్దు చేయబడింది','డౌన్‌లోడ్ విఫలమైంది. మళ్లీ ప్రయత్నించండి.','అంతరాయం కలిగింది. మళ్లీ ప్రయత్నించండి.','సమయం ముగిసింది. మళ్లీ ప్రయత్నించండి.'],
ta:['என் பதிவிறக்கங்கள்','ஜாதக PDF பதிவிறங்குகிறது','PDF பதிவிறக்கங்களில் சேமிக்கப்பட்டது — திறக்க தட்டவும்','தயாராகிறது','உருவாகிறது','சேமிக்கிறது','முடிந்தது','தோல்வி','மீண்டும் முயற்சி','ரத்து செய்','PDF திற','மீண்டும் பதிவிறக்கு','நீக்கு','இன்னும் பதிவிறக்கங்கள் இல்லை','ரத்து செய்யப்பட்டது','பதிவிறக்கம் தோல்வி. மீண்டும் முயற்சிக்கவும்.','தடைபட்டது. மீண்டும் முயற்சிக்கவும்.','நேரம் முடிந்தது. மீண்டும் முயற்சிக்கவும்.'],
ml:['എന്റെ ഡൗൺലോഡുകൾ','ജാതക PDF ഡൗൺലോഡ് ചെയ്യുന്നു','PDF ഡൗൺലോഡുകളിൽ സംരക്ഷിച്ചു — തുറക്കാൻ ടാപ്പ് ചെയ്യുക','തയ്യാറാക്കുന്നു','സൃഷ്ടിക്കുന്നു','സംരക്ഷിക്കുന്നു','പൂർത്തിയായി','പരാജയപ്പെട്ടു','വീണ്ടും ശ്രമിക്കുക','റദ്ദാക്കുക','PDF തുറക്കുക','വീണ്ടും ഡൗൺലോഡ് ചെയ്യുക','ഇല്ലാതാക്കുക','ഇതുവരെ ഡൗൺലോഡുകളില്ല','റദ്ദാക്കി','ഡൗൺലോഡ് പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.','തടസ്സപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.','സമയം കഴിഞ്ഞു. വീണ്ടും ശ്രമിക്കുക.'],
mr:['माझे डाउनलोड','जातक PDF डाउनलोड होत आहे','PDF डाउनलोडमध्ये जतन झाला — उघडण्यासाठी टॅप करा','तयार होत आहे','बनत आहे','जतन होत आहे','पूर्ण','अयशस्वी','पुन्हा प्रयत्न','रद्द करा','PDF उघडा','पुन्हा डाउनलोड करा','हटवा','अद्याप डाउनलोड नाहीत','रद्द केले','डाउनलोड अयशस्वी. पुन्हा प्रयत्न करा.','खंडित झाले. पुन्हा प्रयत्न करा.','वेळ संपली. पुन्हा प्रयत्न करा.'],
gu:['મારા ડાઉનલોડ્સ','જાતક PDF ડાઉનલોડ થઈ રહ્યું છે','PDF ડાઉનલોડ્સમાં સાચવ્યું — ખોલવા ટૅપ કરો','તૈયાર થઈ રહ્યું છે','બની રહ્યું છે','સાચવી રહ્યું છે','પૂર્ણ','નિષ્ફળ','ફરી પ્રયાસ કરો','રદ કરો','PDF ખોલો','ફરી ડાઉનલોડ કરો','કાઢી નાખો','હજી ડાઉનલોડ નથી','રદ કર્યું','ડાઉનલોડ નિષ્ફળ. ફરી પ્રયાસ કરો.','અટક્યું. ફરી પ્રયાસ કરો.','સમય પૂરો. ફરી પ્રયાસ કરો.'],
bn:['আমার ডাউনলোড','জাতক PDF ডাউনলোড হচ্ছে','PDF ডাউনলোডে সংরক্ষিত — খুলতে ট্যাপ করুন','প্রস্তুত হচ্ছে','তৈরি হচ্ছে','সংরক্ষণ হচ্ছে','সম্পূর্ণ','ব্যর্থ','আবার চেষ্টা করুন','বাতিল করুন','PDF খুলুন','আবার ডাউনলোড করুন','মুছুন','এখনো ডাউনলোড নেই','বাতিল হয়েছে','ডাউনলোড ব্যর্থ। আবার চেষ্টা করুন।','বাধা পেয়েছে। আবার চেষ্টা করুন।','সময় শেষ। আবার চেষ্টা করুন।'],
or:['ମୋ ଡାଉନଲୋଡ୍','ଜାତକ PDF ଡାଉନଲୋଡ୍ ହେଉଛି','PDF ଡାଉନଲୋଡ୍‌ରେ ସଂରକ୍ଷିତ — ଖୋଲିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ','ପ୍ରସ୍ତୁତ ହେଉଛି','ତିଆରି ହେଉଛି','ସଂରକ୍ଷଣ ହେଉଛି','ସମ୍ପୂର୍ଣ୍ଣ','ବିଫଳ','ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ','ବାତିଲ କରନ୍ତୁ','PDF ଖୋଲନ୍ତୁ','ପୁଣି ଡାଉନଲୋଡ୍ କରନ୍ତୁ','ଲିଭାନ୍ତୁ','ଏପର୍ଯ୍ୟନ୍ତ ଡାଉନଲୋଡ୍ ନାହିଁ','ବାତିଲ ହେଲା','ଡାଉନଲୋଡ୍ ବିଫଳ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।','ବାଧା ହେଲା। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।','ସମୟ ଶେଷ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।'],
pa:['ਮੇਰੇ ਡਾਊਨਲੋਡ','ਜਾਤਕ PDF ਡਾਊਨਲੋਡ ਹੋ ਰਿਹਾ ਹੈ','PDF ਡਾਊਨਲੋਡ ਵਿੱਚ ਸੰਭਾਲਿਆ — ਖੋਲ੍ਹਣ ਲਈ ਟੈਪ ਕਰੋ','ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ','ਬਣ ਰਿਹਾ ਹੈ','ਸੰਭਾਲਿਆ ਜਾ ਰਿਹਾ ਹੈ','ਪੂਰਾ','ਅਸਫਲ','ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ','ਰੱਦ ਕਰੋ','PDF ਖੋਲ੍ਹੋ','ਫਿਰ ਡਾਊਨਲੋਡ ਕਰੋ','ਮਿਟਾਓ','ਅਜੇ ਕੋਈ ਡਾਊਨਲੋਡ ਨਹੀਂ','ਰੱਦ ਕੀਤਾ','ਡਾਊਨਲੋਡ ਅਸਫਲ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।','ਰੁਕਾਵਟ ਆਈ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।','ਸਮਾਂ ਖਤਮ। ਫਿਰ ਕੋਸ਼ਿਸ਼ ਕਰੋ।'],
as:['মোৰ ডাউনলোড','জাতক PDF ডাউনলোড হৈ আছে','PDF ডাউনলোডত সংৰক্ষিত — খুলিবলৈ টেপ কৰক','প্ৰস্তুত হৈ আছে','সৃষ্টি হৈ আছে','সংৰক্ষণ হৈ আছে','সম্পূৰ্ণ','ব্যৰ্থ','পুনৰ চেষ্টা কৰক','বাতিল কৰক','PDF খোলক','পুনৰ ডাউনলোড কৰক','মচক','এতিয়ালৈকে ডাউনলোড নাই','বাতিল হ’ল','ডাউনলোড ব্যৰ্থ। পুনৰ চেষ্টা কৰক।','বাধা পালে। পুনৰ চেষ্টা কৰক।','সময় শেষ। পুনৰ চেষ্টা কৰক।'],
es:['Mis descargas','Descargando PDF Jataka','PDF guardado en Descargas — toca para abrir','Preparando','Generando','Guardando','Completado','Falló','Reintentar','Cancelar','Abrir PDF','Descargar de nuevo','Eliminar','Aún no hay descargas','Cancelado','Descarga fallida. Inténtalo de nuevo.','Interrumpido. Inténtalo de nuevo.','Tiempo agotado. Inténtalo de nuevo.'],
fr:['Mes téléchargements','Téléchargement du PDF Jataka','PDF enregistré dans Téléchargements — touchez pour ouvrir','Préparation','Génération','Enregistrement','Terminé','Échec','Réessayer','Annuler','Ouvrir le PDF','Télécharger à nouveau','Supprimer','Aucun téléchargement','Annulé','Échec du téléchargement. Réessayez.','Interrompu. Réessayez.','Délai dépassé. Réessayez.'],
de:['Meine Downloads','Jataka-PDF wird heruntergeladen','PDF in Downloads gespeichert — zum Öffnen tippen','Vorbereitung','Erstellung','Speichern','Abgeschlossen','Fehlgeschlagen','Erneut versuchen','Abbrechen','PDF öffnen','Erneut herunterladen','Löschen','Noch keine Downloads','Abgebrochen','Download fehlgeschlagen. Bitte erneut versuchen.','Unterbrochen. Bitte erneut versuchen.','Zeitüberschreitung. Bitte erneut versuchen.'],
pt:['Meus downloads','Baixando PDF Jataka','PDF salvo em Downloads — toque para abrir','Preparando','Gerando','Salvando','Concluído','Falhou','Tentar novamente','Cancelar','Abrir PDF','Baixar novamente','Excluir','Ainda sem downloads','Cancelado','Download falhou. Tente novamente.','Interrompido. Tente novamente.','Tempo esgotado. Tente novamente.'],
ar:['تنزيلاتي','جارٍ تنزيل PDF الجاتاكا','تم حفظ PDF في التنزيلات — اضغط للفتح','جارٍ التحضير','جارٍ الإنشاء','جارٍ الحفظ','اكتمل','فشل','إعادة المحاولة','إلغاء','فتح PDF','تنزيل مجددًا','حذف','لا تنزيلات بعد','أُلغي','فشل التنزيل. حاول مجددًا.','توقف. حاول مجددًا.','انتهت المهلة. حاول مجددًا.'],
ja:['マイダウンロード','ジャータカPDFをダウンロード中','PDFをダウンロードに保存しました — タップして開く','準備中','生成中','保存中','完了','失敗','再試行','キャンセル','PDFを開く','再ダウンロード','削除','ダウンロードはまだありません','キャンセル済み','ダウンロードに失敗しました。再試行してください。','中断されました。再試行してください。','タイムアウト。再試行してください。'],
zh:['我的下载','正在下载 Jataka PDF','PDF 已保存到下载 — 点按打开','准备中','生成中','保存中','已完成','失败','重试','取消','打开 PDF','再次下载','删除','暂无下载','已取消','下载失败，请重试。','已中断，请重试。','超时，请重试。'],
id:['Unduhan Saya','Mengunduh PDF Jataka','PDF tersimpan di Unduhan — ketuk untuk membuka','Menyiapkan','Membuat','Menyimpan','Selesai','Gagal','Coba Lagi','Batal','Buka PDF','Unduh Lagi','Hapus','Belum ada unduhan','Dibatalkan','Unduhan gagal. Coba lagi.','Terputus. Coba lagi.','Waktu habis. Coba lagi.']};
function tx(i){var a=L[(typeof lang!=='undefined'?lang:'en')]||L.en;return a[i]||L.en[i]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function dig(s){return typeof digits=='function'?digits(s):String(s).replace(/[०-९೦-೯౦-౯௦-௯]/g,function(c){return '०१२३४५६७८९೦೧೨೩೪೫೬೭೮೯౦౧౨౩౪౫౬౭౮౯௦௧௨௩௪௫௬௭௮௯'.indexOf(c)%10})}
function load(){try{var q=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(q)?q:[]}catch(e){return[]}}
window.downloadsQueue=load();
function save(){try{localStorage.setItem(KEY,JSON.stringify(window.downloadsQueue.slice(0,30).map(function(j){var c=Object.assign({},j);delete c.blobUrl;return c})))}catch(e){}}
function find(id){return window.downloadsQueue.find(function(j){return j.jobId===id})}
function fmtSize(n){if(!n)return'';if(n<1024)return dig(n)+' B';if(n<1048576)return dig((n/1024).toFixed(1))+' KB';return dig((n/1048576).toFixed(1))+' MB'}
function fmtTime(ts){try{var d=new Date(ts);return dig(d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'))}catch(e){return''}}
function statusText(j){return j.status==='active'?tx(j.phase==='saving'?5:j.phase==='generating'?4:3):j.status==='completed'?tx(6):j.status==='cancelled'?tx(14):tx(7)}
function ensurePill(){var el=document.getElementById('apDownloadPill');if(!el){el=document.createElement('button');el.id='apDownloadPill';el.type='button';el.className='apDownloadPill';el.onclick=function(){var done=window.downloadsQueue.find(function(j){return j.status==='completed'});if(el.dataset.done==='1'&&done)window.apOpenDownload(done.jobId);else window.openDownloadsModal()};document.body.appendChild(el)}return el}
function renderPill(forceDone){
 var el=ensurePill(),active=window.downloadsQueue.find(function(j){return j.status==='active'});
 clearTimeout(pillHideTimer);
 if(active){el.dataset.done='';el.innerHTML='⬇ '+esc(tx(1))+'… '+dig(Math.max(0,Math.min(100,Math.round(active.progress||0))))+'%';el.classList.add('show');return}
 if(forceDone){el.dataset.done='1';el.innerHTML='✓ '+esc(tx(2));el.classList.add('show');pillHideTimer=setTimeout(function(){el.classList.remove('show')},5000);return}
 el.classList.remove('show');
}
function syncUI(done){save();renderPill(done);if(window.apActiveModal==='downloads')renderModal()}
function updateJob(job,patch){Object.assign(job,patch||{});job.updatedAt=Date.now();syncUI(job.status==='completed')}
function clearTimer(id){if(timers[id]){clearTimeout(timers[id]);delete timers[id]}}
function armTimeout(job){
 clearTimer(job.jobId);
 var remain=180000-(Date.now()-(job.startedAt||Date.now()));
 timers[job.jobId]=setTimeout(function(){
   if(job.status!=='active')return;
   var r=runtime[job.jobId];if(r){r.timedOut=true;try{r.controller&&r.controller.abort()}catch(e){}try{window.AstroAndroid&&window.AstroAndroid.cancelDownload&&window.AstroAndroid.cancelDownload(job.jobId)}catch(e){}}
   updateJob(job,{status:'failed',phase:'failed',error:tx(17)});
 },Math.max(0,remain));
}
window.apCreateDownloadJob=function(opts){
 opts=opts||{};
 var job={jobId:opts.jobId||('job-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)),fileName:opts.fileName||'AstroPulse-Jataka.pdf',fileKey:opts.fileKey||'',profile:opts.profile||null,status:'active',phase:'preparing',progress:1,createdAt:Date.now(),startedAt:Date.now(),updatedAt:Date.now(),size:0,savedUri:'',error:''};
 window.downloadsQueue.unshift(job);window.downloadsQueue=window.downloadsQueue.slice(0,30);syncUI(false);
 // Start immediately, but never block navigation/UI.
 setTimeout(function(){window.apStartDownloadJob(job)},0);
 return job;
};
window.apStartDownloadJob=async function(job){
 if(!job||job.status!=='active')return;
 var controller=(typeof AbortController!=='undefined')?new AbortController():null;
 runtime[job.jobId]={controller:controller};
 armTimeout(job);
 try{
   if(typeof window.apRunPdfJob!=='function')throw new Error('pdf_not_ready');
   var result=await window.apRunPdfJob(job,{signal:controller?controller.signal:undefined,update:function(patch){if(job.status==='active')updateJob(job,patch)}});
   if(job.status!=='active')return; // cancelled/timed out meanwhile
   updateJob(job,Object.assign({status:'completed',phase:'completed',progress:100,completedAt:Date.now(),error:''},result||{}));
   if(job.blobUrl)window.apAutoOpenDownload(job);
 }catch(e){
   if(job.status==='active'){
     if(e&&e.code==='paid_required'){updateJob(job,{status:'failed',phase:'failed',error:tx(15)});if(typeof requirePaidPlan=='function')requirePaidPlan('level1','life')}
     else updateJob(job,{status:(e&&e.name==='AbortError')?'cancelled':'failed',phase:'failed',error:(e&&e.userMessage)||tx(15)});
   }
 }finally{
   clearTimer(job.jobId);delete runtime[job.jobId];syncUI(job.status==='completed');
 }
};
window.onAstroDownloadUpdate=function(jobId,percent,status,savedUri,size){
 var job=find(jobId);if(!job||job.status!=='active')return;
 var p=Math.max(job.progress||0,Math.min(100,Number(percent)||0));
 var phase=status==='saving'||p>=85?'saving':status==='generating'||p>=15?'generating':'preparing';
 if(status==='completed'||status==='opened_existing'||p>=100){updateJob(job,{status:'completed',phase:'completed',progress:100,savedUri:savedUri||job.savedUri||'',size:Number(size)||job.size||0,completedAt:Date.now(),error:''});clearTimer(jobId)}
 else if(status==='failed'){updateJob(job,{status:'failed',phase:'failed',error:tx(15)});clearTimer(jobId)}
 else updateJob(job,{progress:p,phase:phase,savedUri:savedUri||job.savedUri||''});
};
window.apCancelDownload=function(id){var job=find(id);if(!job||job.status!=='active')return;var r=runtime[id];try{r&&r.controller&&r.controller.abort()}catch(e){}try{window.AstroAndroid&&window.AstroAndroid.cancelDownload&&window.AstroAndroid.cancelDownload(id)}catch(e){}clearTimer(id);updateJob(job,{status:'cancelled',phase:'cancelled',error:''})};
window.apRetryDownload=function(id){var job=find(id);if(!job)return;Object.assign(job,{status:'active',phase:'preparing',progress:1,error:'',savedUri:'',size:0,startedAt:Date.now(),updatedAt:Date.now()});syncUI(false);setTimeout(function(){window.apStartDownloadJob(job)},0)};
window.apDeleteDownload=function(id){var job=find(id);if(job){try{job.blobUrl&&URL.revokeObjectURL(job.blobUrl)}catch(e){}try{window.apDeleteCachedPdf&&window.apDeleteCachedPdf(job)}catch(e){}try{job.savedUri&&window.AstroAndroid&&window.AstroAndroid.deleteDownloadedPdf&&window.AstroAndroid.deleteDownloadedPdf(job.savedUri)}catch(e){}try{window.__pdfBusy&&job.fileKey&&delete window.__pdfBusy[job.fileKey]}catch(e){}}window.downloadsQueue=window.downloadsQueue.filter(function(j){return j.jobId!==id});syncUI(false)};
window.apOpenPdfViewer=function(id){var job=find(id);if(!job||!job.blobUrl)return false;
 if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('pdfViewer',function(){window.apOpenPdfViewer(id)},function(){var el=document.getElementById('pdfViewerModal');if(el)el.innerHTML=''});
 var el=document.getElementById('pdfViewerModal');if(!el){el=document.createElement('div');el.id='pdfViewerModal';document.body.appendChild(el)}
 var closeLabel='Close';try{if(typeof apm=='function')closeLabel=apm('close')||closeLabel}catch(e){}
 el.innerHTML='<div class="modalOverlay pdfViewerOverlay" role="dialog" aria-modal="true" aria-label="'+esc(job.fileName)+'" onclick="if(event.target==this)closePdfViewer()"><div class="modalBox pdfViewerBox">'
 +(typeof apModalBackHTML=='function'?apModalBackHTML():'')
 +'<button type="button" class="modalClose ghost" aria-label="'+esc(closeLabel)+'" onclick="closePdfViewer()">✕</button>'
 +'<h2>'+esc(job.fileName)+'</h2>'
 +'<iframe class="apPdfFrame" title="'+esc(job.fileName)+'" src="'+esc(job.blobUrl)+'"></iframe>'
 +'<div class="apDownloadActions"><button type="button" onclick="apDownloadAgain(\''+esc(job.jobId)+'\')">'+esc(tx(11))+'</button>'
 +'<button type="button" class="ghost" onclick="openDownloadsModal()">'+esc(tx(0))+' 📥</button></div>'
 +'</div></div>';
 return true;
};
window.closePdfViewer=function(){if(typeof apModalClose=='function')apModalClose('pdfViewer');else{var el=document.getElementById('pdfViewerModal');if(el)el.innerHTML=''}};
// Auto-open after web download: new tab first; if popup blocked, in-app viewer.
window.apAutoOpenDownload=function(job){
 if(!job||!job.blobUrl)return;
 var win=null;try{win=window.open(job.blobUrl,'_blank')}catch(e){}
 if(!win||win.closed){window.apOpenPdfViewer(job.jobId)}
 else{try{win.opener=null}catch(e){}}
};
window.apOpenDownload=async function(id){var job=find(id);if(!job)return;
 if(job.savedUri&&window.AstroAndroid&&window.AstroAndroid.openDownloadedPdf){window.AstroAndroid.openDownloadedPdf(job.savedUri);return}
 if(job.blobUrl){window.apAutoOpenDownload(job);return}
 // After reload blobUrl is gone: check IndexedDB and open existing only.
 try{
   var key=job.fileKey||(job.profile&&window.apPdfIdentity?window.apPdfIdentity(job.profile).fileKey:'');
   if(key&&window.apLookupCachedPdf){
     var hit=await window.apLookupCachedPdf(key);
     if(hit&&hit.blobUrl){job.blobUrl=hit.blobUrl;job.size=hit.size||job.size;job.fileKey=key;window.apAutoOpenDownload(job);return}
   }
 }catch(e){}
 window.apRetryDownload(id);
};
// "Download Again" must never create a duplicate file: open existing PDF.
window.apDownloadAgain=function(id){window.apOpenDownload(id)};
window.downloadsBtnHTML=function(){return '<button type="button" class="ghost downloadsBtn" onclick="openDownloadsModal()">'+esc(tx(0))+' 📥</button>'};
function jobHTML(j){
 var pct=dig(Math.max(0,Math.min(100,Math.round(j.progress||0))));
 var actions='';
 if(j.status==='active')actions='<button type="button" class="ghost" onclick="apCancelDownload(\''+esc(j.jobId)+'\')">'+esc(tx(9))+'</button>';
 else if(j.status==='completed')actions='<button type="button" onclick="apOpenDownload(\''+esc(j.jobId)+'\')">'+esc(tx(10))+'</button><button type="button" class="ghost" onclick="apDownloadAgain(\''+esc(j.jobId)+'\')">'+esc(tx(11))+'</button><button type="button" class="ghost" onclick="apDeleteDownload(\''+esc(j.jobId)+'\')">'+esc(tx(12))+'</button>';
 else actions='<button type="button" onclick="apRetryDownload(\''+esc(j.jobId)+'\')">'+esc(tx(8))+'</button><button type="button" class="ghost" onclick="apDeleteDownload(\''+esc(j.jobId)+'\')">'+esc(tx(12))+'</button>';
 return '<section class="apDownloadJob"><div class="apDownloadJobHead"><b>'+esc(j.fileName)+'</b><span>'+esc(statusText(j))+(j.status==='active'?' · '+pct+'%':'')+'</span></div>'
 +(j.status==='active'?'<div class="apDownloadBar"><i style="width:'+pct+'%"></i></div>':'')
 +'<p class="muted">'+esc(fmtTime(j.completedAt||j.createdAt))+(j.size?' · '+esc(fmtSize(j.size)):'')+(j.error?'<br>'+esc(j.error):'')+'</p><div class="apDownloadActions">'+actions+'</div></section>';
}
function renderModal(){
 var el=document.getElementById('downloadsModal');if(!el){el=document.createElement('div');el.id='downloadsModal';document.body.appendChild(el)}
 var closeLabel='Close';try{if(typeof apm=='function')closeLabel=apm('close')||closeLabel}catch(e){}
 el.innerHTML='<div class="modalOverlay downloadsOverlay" role="dialog" aria-modal="true" aria-label="'+esc(tx(0))+'" onclick="if(event.target==this)closeDownloadsModal()"><div class="modalBox downloadsModalBox">'
 +(typeof apModalBackHTML=='function'?apModalBackHTML():'')
 +'<button type="button" class="modalClose ghost" aria-label="'+esc(closeLabel)+'" onclick="closeDownloadsModal()">✕</button>'
 +'<h2>'+esc(tx(0))+' 📥</h2>'
 +(window.downloadsQueue.length?window.downloadsQueue.map(jobHTML).join(''):'<p class="muted">'+esc(tx(13))+'</p>')
 +'</div></div>';
}
window.openDownloadsModal=function(){
 if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('downloads',function(){window.openDownloadsModal()},function(){var el=document.getElementById('downloadsModal');if(el)el.innerHTML=''});
 renderModal();
};
window.closeDownloadsModal=function(){if(typeof apModalClose=='function')apModalClose('downloads');else{var el=document.getElementById('downloadsModal');if(el)el.innerHTML=''}};
// Recover persisted jobs: web jobs cannot survive reload; Android native
// jobs may still callback within their 60s window.
(function recover(){
 var changed=false;
 window.downloadsQueue.forEach(function(j){
   if(j.status!=='active')return;
   var age=Date.now()-(j.startedAt||j.createdAt||0);
   if(window.AstroAndroid&&age<180000){armTimeout(j)}
   else{j.status='failed';j.phase='failed';j.error=tx(16);changed=true}
 });
 if(changed)save();
 if(document.body)renderPill(false);else document.addEventListener('DOMContentLoaded',function(){renderPill(false)});
})();
})();
