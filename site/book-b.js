// AstroPulse Jataka book part 2 (split for upload size; load after book.js)
function bkEstPages(ch){
  var chars=0,cards=0,rows=0;
  ch.sections.forEach(function(s){chars+=s.html.replace(/<[^>]+>/g,'').length;
    cards+=(s.html.match(/bkPdCard/g)||[]).length;
    rows+=(s.html.match(/<tr>/g)||[]).length});
  if(ch.n==6)return Math.max(2,Math.ceil(cards/2));
  if(ch.n==5)return Math.ceil(ch.sections.length/2)+1;
  if(ch.n==9)return Math.ceil(ch.sections.length/2.7);
  return Math.max(2,Math.ceil(chars/2600+rows/42)); // divider shares page with content
}
function bkBookCss(){
 return '@page{size:A4 portrait;margin:14mm 11mm 16mm 11mm;'
 +'@bottom-right{content:"Page " counter(page) " of " counter(pages);font-family:Georgia,serif;font-size:9pt;color:#555}}'
 +'*{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}'
 +'body{font-family:Georgia,"Noto Serif",serif;color:#1c1c1c;background:#fff;font-size:10.5pt;line-height:1.45;margin:0}'
 +'h1,h2,h3,h4{color:#6b141a;line-height:1.25}h2{font-size:17pt;border-bottom:2px solid #c99738;padding-bottom:5px}'
 +'h3{font-size:13pt;margin:13px 0 6px}h4{font-size:12pt;margin:12px 0 5px}p{margin:6px 0;text-align:justify}'
 +'table{width:100%;border-collapse:collapse;margin:9px 0;font-size:11px;line-height:1.45}td,th{border:1px solid #d8c9a3;padding:6px 8px;vertical-align:top;text-align:left;word-break:keep-all;overflow-wrap:break-word;line-height:1.45}thead{display:table-header-group}'
 +'th{background:#fdf3da;color:#6b141a}.bkKv td:first-child{width:34%;background:#fffaf0}'
 +'.bkWide{font-size:7.8pt}.bkWide td,.bkWide th{padding:2.5px 3.5px;white-space:nowrap}.bkKv td:first-child{min-width:110px}.bkKv td{white-space:normal}.bkKv td:first-child{white-space:nowrap}'
 +'.bkTableWrap{overflow:visible}'
 +'.bkCard{border:1.4px solid #e3d3a8;border-radius:10px;padding:10px 12px;margin:8px 0;background:#fffdf6}'
 +'.bkPdCard{min-height:0}.bkPdGrid{display:grid;grid-template-columns:140px 1fr;gap:12px;align-items:start}.bkPdSide{text-align:center;font-size:9.5pt}.bkCardHead{display:flex;align-items:center;gap:9px;margin-bottom:7px}'
 +'.bkCharts{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:100%;break-inside:avoid;page-break-inside:avoid}.bkChartBox{text-align:center;min-width:0}'
 +'.bkChart{width:100%;max-width:410px;height:auto}'
 +'.bkCover{height:252mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:#fde8bd;border:5px double #c99738;padding:24px;page-break-after:always}'
 +'.bkCover h1{font-size:27pt;margin:12px 0 4px;letter-spacing:1px}.bkOm{font-size:19pt;color:#6b141a}'
 +'.bkShlokaPage{height:252mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always}'
 +'.bkShloka{font-size:19pt;line-height:1.9;color:#6b141a}.bkDivider{color:#c99738;font-size:15pt;letter-spacing:4px}'
 +'.bkToc{page-break-after:always}.bkToc a{color:#1c1c1c;text-decoration:none}'
 +'.bkTocRow{display:flex;justify-content:space-between;border-bottom:1px dotted #c99738;padding:6px 2px;font-size:11.5pt}'
 +'.bkTocSub{padding-left:22px;font-size:10pt;color:#444}'
 +'.bkFront{margin-top:14px}.bkDisclaimer{margin-top:14px;border-top:2px solid #c99738;padding-top:8px;break-inside:avoid}.bkSnap{display:flex;gap:18px;justify-content:center;text-align:center;margin:16px 0}'
 +'.bkDividerPage{display:flex;flex-direction:column;align-items:center;text-align:center;margin:18px 0 10px;padding:10px 12px;break-inside:avoid;page-break-inside:avoid;break-after:avoid}'
 +'.bkBannerArt{width:100%;height:64px;border-radius:12px}.bkDividerPage h2{font-size:19pt;border:none;margin:12px 0 2px}'
 +'.bkChapter{string-set:bkChapter content()}.bkRunHead{position:fixed;top:-9mm;left:0;right:0;display:flex;justify-content:space-between;font-size:9pt;color:#6b141a}'
 +'.bkRunFoot{position:fixed;bottom:-11mm;left:0;right:0;display:flex;justify-content:space-between;font-size:9pt;color:#555}'
 +'.bkZoom{margin:10px 0}.bkZoomTop{position:relative;height:22px;background:#f3ead2;border-radius:6px;overflow:hidden}'
 +'.bkMahaTop{height:30px}.bkZoomSeg{position:absolute;top:0;bottom:0;border-right:1px solid #fff;color:#fff;font-size:9pt;text-align:center;overflow:hidden}'
 +'.bkZoomNow{position:absolute;top:0;bottom:0;width:3px;background:#27ae60;z-index:2}'
 +'.bkZoomLabels{display:flex;justify-content:space-between;font-size:9pt;color:#555}.bkZoomReport{color:#1e7a34;font-weight:bold}'
 +'.bkZoomFunnel{width:100%;height:26px;display:block}.bkZoomAd{color:#fff;border-radius:6px;padding:6px 10px;text-align:center;font-weight:bold}'
 +'.pdf-card,.pdf-chart-box,.pdf-dasha-card,.pdf-timeline-box,.bkCard,.bkChartBox,tr,thead{break-inside:avoid!important;page-break-inside:avoid!important}'
 +'h2,h3,.chapter-header{break-after:avoid!important;page-break-after:avoid!important}'
 +'p,li{orphans:3;widows:3}.bkSection{break-inside:auto}.bkCh5>h3,.bkCh6>h3,.bkCh9>h3{display:none}'
 +'.bkCards{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bkCards .bkCard{margin:0}'
 +'@media print{.noPrint,button,summary{display:none!important}a{color:inherit;text-decoration:none}*{box-shadow:none!important;filter:none!important}}';
}
function buildBookHtml(p){
  var ctx=bkMetrics(p),c=ctx.c,natal=ctx.natal,chapters=bkChapters(ctx);
  var now=new Date(),istNow=digits(now.toLocaleString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true})).toUpperCase()+' IST';
  var frontPages=6,pageCursor=frontPages+1,tocRows='',chapterHtml='';
  chapters.forEach(function(ch){
    var est=bkEstPages(ch);
    tocRows+='<div class="bkTocRow"><a href="#ch'+bn(ch.n)+'"><b>'+bk('chapter')+' '+bn(ch.n)+': '+be(ch.title)+'</b></a><span>'+bk('page')+' '+bn(pageCursor)+'</span></div>'
      +ch.sections.slice(0,6).map(function(s){return '<div class="bkTocRow bkTocSub"><a href="#ch'+bn(ch.n)+'">'+be(s.h)+'</a><span></span></div>'}).join('');
    pageCursor+=est;
    chapterHtml+='<section class="bkDividerPage" id="ch'+bn(ch.n)+'">'+bkLogoImg(64)+bannerSVG(ch.n)
      +'<h2 class="bkChapter">'+bk('chapter')+' '+bn(ch.n)+' · '+be(ch.title)+'</h2><p style="text-align:center">'+be(p.name)+' · AstroPulse</p>'+bannerSVG(ch.n)+'</section>'
      +ch.sections.map(function(s){return '<section class="bkSection bkCh'+bn(ch.n)+'"><h3>'+be(s.h)+'</h3>'+s.html+'</section>'}).join('');
  });
  var totalEst=pageCursor-1;
  var cover='<section class="bkCover">'+bkLogoImg(92)+'<div class="bkOm">ॐ श्री गणेशाय नमः</div>'+ganeshaSVG(320)
    +'<h1>'+bk('horoscopeOf')+' '+be(String(p.name).toUpperCase())+'</h1>'
    +'<p style="text-align:center"><b>'+bk('book')+'</b><br>'+bk('reportMade')+' '+istNow+'<br>'+bk('by')+'</p>'
    +'<p style="text-align:center">'+rashiName(c.rashi)+' · '+nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada)+' · '+bk('lagna')+' '+rashiName(c.lagnaRashi)+'</p></section>';
  var shloka='<section class="bkShlokaPage"><div class="bkDivider">✦ ❖ ✦ ❖ ✦</div>'
    +'<p class="bkShloka">जननी जन्म सौख्यानाँ वर्धनी कुलसम्पदाम् ।<br>पदवी पूर्वपुण्यानाँ लिख्यते जन्मपत्रिका ॥</p>'
    +'<p style="text-align:center;max-width:520px">'+bk('shlokaTr')+'</p><div class="bkDivider">✦ ❖ ✦ ❖ ✦</div>'
    +'<p style="text-align:center">AstroPulse</p></section>';
  var toc='<section class="bkToc"><h2>'+bk('toc')+'</h2><p>'+bk('contentsNote')+' '+bk('page')+' 1 '+bk('of')+' '+bn(totalEst)+'</p>'+tocRows+'</section>';
  var snap='<section class="bkFront"><h2>'+bk('snapshot')+'</h2><div class="bkSnap">'
    +'<div>'+zodiacEmblem(natal.Sun.rashi)+'<div><b>'+bk('sunSign')+'</b><br>'+rashiName(natal.Sun.rashi)+'</div></div>'
    +'<div>'+zodiacEmblem(c.rashi)+'<div><b>'+bk('moonSign')+'</b><br>'+rashiName(c.rashi)+'</div></div>'
    +'<div>'+zodiacEmblem(c.lagnaRashi)+'<div><b>'+bk('lagna')+'</b><br>'+rashiName(c.lagnaRashi)+'</div></div></div>'
    +bkv([[bk('name'),be(p.name)],[bk('gender'),be(jGender(p.gender))],[bk('age'),bn(Math.floor(ctx.ageYears))],
      [bk('dob'),digits(p.dob)],[bk('tob'),p.unknownTime?bk('unknown'):digits(p.time||'')],
      [bk('city'),be([p.city,p.state,p.country].filter(Boolean).join(', '))],
      [bk('nakshatra'),nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada)]])
    +'<h3>'+bk('howRead')+'</h3><p>'+bk('chapter')+' 1–2: foundation. 3: 12 houses. 4: favourable periods. 5–6: 40-year Dasha. 7–9: doshas & remedies. 10: yogas. 11: Ashtakavarga. 12: transits. 13: technical tables.</p>'
    +'<h3>'+bk('whyExact')+'</h3><p>Chitrapaksha Lahiri '+digits(c.ayan.toFixed(4))+'° · astronomy.min.js · '+bk('astroWeekday')+': '+bkWeekdayName(ctx.astroDay)+' · Dasha 365.25 '+bk('days')+'/'+bk('years')+'.</p>'
    +'<p><i>'+bk('disclaimer')+'</i></p></section>';
  var html='<!DOCTYPE html><html lang="'+be(typeof lang!=='undefined'?lang:'en')+'"><head><meta charset="utf-8">'
   +'<meta name="author" content="AstroPulse"><meta name="application-name" content="AstroPulse"><title>AstroPulse-'+be(String(p.name||'User').replace(/\s+/g,'-'))+'-InDepth-Jataka</title><style>'+bkBookCss()+'</style></head><body>'
    +bkDefs()+'<div class="bkRunHead"><span>'+bk('book')+'</span><span>'+bkLogoImg(18)+' AstroPulse</span></div>'
   +'<div class="bkRunFoot"><span>'+bk('book')+' · '+be(p.name)+'</span><span>AstroPulse</span></div>'
   +cover+shloka+toc+snap+chapterHtml
   +'<section class="bkDisclaimer"><h2>AstroPulse</h2><p><i>'+bk('disclaimer')+'</i></p></section>'
   +'</body></html>';
  return{html:html,ctx:ctx,chapters:chapters,estPages:totalEst,pdCount:ctx.v.pd40.length,adCount:ctx.v.ad40.length};
}
window.buildFullJatakaBookHtml=function(p){return buildBookHtml(p||(typeof getActiveBirthProfile=='function'?getActiveBirthProfile():profile())).html};
window.apBookStats=function(p){var b=buildBookHtml(p||(typeof getActiveBirthProfile=='function'?getActiveBirthProfile():profile()));return{estPages:b.estPages,pdCount:b.pdCount,adCount:b.adCount,htmlBytes:b.html.length,chapters:b.chapters.map(function(ch){return{n:ch.n,sections:ch.sections.length,est:bkEstPages(ch)}})}};

// ---------- Download: REAL 1-click PDF file, ZERO print dialog ----------
// Android APK: AstroAndroid.downloadRealPdf writes silently to Downloads.
// Website: POST book HTML to /api/generate-pdf (headless Chromium vector
// PDF) and auto-download the returned .pdf Blob. Never window.print().
var BK_DOWNLOADING={en:'Downloading PDF...',hi:'PDF डाउनलोड हो रहा है...',kn:'PDF ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತಿದೆ...',te:'PDF డౌన్‌లోడ్ అవుతోంది...',ta:'PDF பதிவிறக்கம் ஆகிறது...'};
function bkAndroidVersion(){
  var m=/AstroPulseAndroid\/(\d+)\.(\d+)/.exec(navigator.userAgent||'');
  return m?(Number(m[1])*100+Number(m[2])):0;
}
async function bkReadBlob(res,job,helpers){
  var total=Number(res.headers.get('content-length')||0);
  if(!res.body||!res.body.getReader)return await res.blob();
  var reader=res.body.getReader(),chunks=[],received=0;
  while(true){
    var part=await reader.read();if(part.done)break;
    chunks.push(part.value);received+=part.value.length;
    if(total>0)helpers.update({phase:'saving',progress:Math.min(98,70+Math.round(received/total*28))});
    else helpers.update({phase:'saving',progress:Math.min(95,(job.progress||70)+2)});
  }
  return new Blob(chunks,{type:res.headers.get('content-type')||'application/pdf'});
}
// Executor used by downloads.js queue. Runs in background; navigation
// stays free. Android completion arrives via onAstroDownloadUpdate.
window.__apPdfCache=window.__apPdfCache||{};
window.__pdfBusy=window.__pdfBusy||{};
// Deterministic PDF identity: profile + language ONLY. Never Date.now(),
// today, jobId or random values, so repeat clicks always resolve to the
// exact same fileKey/fileName and can open the existing PDF instead of
// downloading a duplicate "(1).pdf".
function bkPdfSlug(v,fallback){
  var x=String(v==null?'':v);
  try{x=x.normalize('NFD').replace(/[\u0300-\u036f]/g,'')}catch(e){}
  x=x.replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  return x||fallback;
}
function bkPdfIdentity(p){
  p=p||{};
  var name=bkPdfSlug(p.name,'User'),city=bkPdfSlug(p.city,'Bangalore');
  var dob=/^\d{4}-\d{2}-\d{2}$/.test(String(p.dob||''))?String(p.dob):bkPdfSlug(p.dob,'unknown-dob');
  var tob=p.unknownTime?'unknown-time':String(p.time||'').replace(/[^0-9]/g,'').slice(0,4);
  if(!p.unknownTime&&tob.length!==4)tob='unknown-time';
  var language=bkPdfSlug(typeof lang!=='undefined'?lang:'en','en').toLowerCase();
  var ayan=bkPdfSlug(typeof apAyanMode=='function'?apAyanMode():'lahiri','lahiri').toLowerCase();
  var place=bkPdfSlug([p.state,p.country].filter(Boolean).join('-'),'india').toLowerCase();
  var fileKey=[name.toLowerCase(),dob,tob,city.toLowerCase(),place,language,ayan,'jataka'].join('_');
  var fileName='AstroPulse-'+name+'-'+dob+'-'+tob+'-'+city+'-'+language+'-'+ayan+'.pdf';
  return{fileKey:fileKey,fileName:fileName};
}
window.apPdfIdentity=bkPdfIdentity;
function bkPdfCacheKey(p){return bkPdfIdentity(p).fileKey}
// IndexedDB blob cache (web): survives reloads, keyed by fileKey.
function bkIdbOpen(){
  return new Promise(function(resolve,reject){
    if(typeof indexedDB==='undefined'){reject(new Error('no_idb'));return}
    var req=indexedDB.open('AstroPulsePdfCache',1);
    req.onupgradeneeded=function(){try{req.result.createObjectStore('pdfs')}catch(e){}};
    req.onsuccess=function(){resolve(req.result)};
    req.onerror=function(){reject(req.error||new Error('idb_open'))};
    req.onblocked=function(){reject(new Error('idb_blocked'))};
  });
}
function bkIdbTx(mode,fn){
  return bkIdbOpen().then(function(db){
    return new Promise(function(resolve,reject){
      var tx=db.transaction('pdfs',mode),store=tx.objectStore('pdfs'),req;
      try{req=fn(store)}catch(e){try{db.close()}catch(_){}reject(e);return}
      tx.oncomplete=function(){try{db.close()}catch(e){}resolve(req?req.result:undefined)};
      tx.onerror=function(){try{db.close()}catch(e){}reject(tx.error||new Error('idb_tx'))};
      tx.onabort=function(){try{db.close()}catch(e){}reject(tx.error||new Error('idb_abort'))};
    });
  });
}
window.apLookupCachedPdf=async function(fileKey){
  if(!fileKey)return null;
  var hit=window.__apPdfCache[fileKey];
  if(hit&&(hit.blob||hit.blobUrl))return hit;
  try{
    var rec=await bkIdbTx('readonly',function(store){return store.get(fileKey)});
    if(rec&&rec.blob&&rec.blob.size>0){
      var entry={blob:rec.blob,blobUrl:URL.createObjectURL(rec.blob),size:rec.blob.size,fileName:rec.fileName||''};
      window.__apPdfCache[fileKey]=entry;return entry;
    }
  }catch(e){}
  return null;
};
async function bkStoreCachedPdf(fileKey,fileName,blob){
  var entry={blob:blob,blobUrl:URL.createObjectURL(blob),size:blob.size,fileName:fileName};
  window.__apPdfCache[fileKey]=entry;
  try{await bkIdbTx('readwrite',function(store){return store.put({blob:blob,fileName:fileName,size:blob.size},fileKey)})}catch(e){}
  return entry;
}
window.apDeleteCachedPdf=async function(jobOrKey){
  var fileKey=typeof jobOrKey==='string'?jobOrKey:(jobOrKey&&jobOrKey.fileKey)||'';
  var fileName=jobOrKey&&jobOrKey.fileName;
  if(!fileKey&&jobOrKey&&jobOrKey.profile){try{fileKey=bkPdfIdentity(jobOrKey.profile).fileKey}catch(e){}}
  Object.keys(window.__apPdfCache).forEach(function(k){
    var v=window.__apPdfCache[k];
    if(k===fileKey||(fileName&&v&&v.fileName===fileName)){
      try{v.blobUrl&&URL.revokeObjectURL(v.blobUrl)}catch(e){}
      delete window.__apPdfCache[k];
    }
  });
  if(fileKey){try{await bkIdbTx('readwrite',function(store){return store.delete(fileKey)})}catch(e){}}
  return true;
};
function bkPdfBusyFresh(fileKey){
  var b=window.__pdfBusy[fileKey];
  if(!b)return null;
  if(Date.now()-(b.at||0)>90000){delete window.__pdfBusy[fileKey];return null}
  return b;
}
async function bkGzipB64(html){
  try{
    if(typeof CompressionStream==='undefined'||typeof Blob==='undefined')return null;
    var stream=new Blob([html]).stream().pipeThrough(new CompressionStream('gzip'));
    var buf=new Uint8Array(await new Response(stream).arrayBuffer()),bin='';
    for(var j=0;j<buf.length;j+=32768)bin+=String.fromCharCode.apply(null,buf.subarray(j,j+32768));
    return btoa(bin);
  }catch(e){return null}
}
window.apRunPdfJob=async function(job,helpers){
  var p=job.profile||((typeof profile=='function')?profile():null);
  if(!p)throw new Error('profile_missing');
  var ident=bkPdfIdentity(p),fileKey=ident.fileKey,fileName=ident.fileName;
  job.fileKey=fileKey;job.fileName=fileName;
  var busy=bkPdfBusyFresh(fileKey);
  if(busy&&busy.jobId&&busy.jobId!==job.jobId){
    // Another click/job for this exact PDF is already in flight: never
    // start a second generation/download for the same file.
    throw Object.assign(new Error('already_in_flight'),{code:'already_in_flight'});
  }
  window.__pdfBusy[fileKey]={jobId:job.jobId,at:Date.now()};
  try{
  var isAndroid=!!(window.AstroAndroid&&typeof window.AstroAndroid.downloadRealPdf=='function'&&bkAndroidVersion()>=307);
  if(!isAndroid){
    // Website: IndexedDB first. Cached blob -> open viewer ONLY, never
    // fetch /api/generate-pdf and never click <a download> again.
    var hit=await window.apLookupCachedPdf(fileKey);
    if(hit&&hit.blobUrl){
      helpers.update({phase:'saving',progress:100});
      return{size:hit.size||0,blobUrl:hit.blobUrl,cached:true,openedExisting:true};
    }
  }
  helpers.update({phase:'preparing',progress:5});
  if(isAndroid){
    // Android: ask native side FIRST (MediaStore exact-filename check)
    // before building/generating anything. Existing file -> native side
    // opens it and reports opened_existing; only not_found builds HTML.
    var androidResult=await new Promise(function(resolve,reject){
      var prev=window.onAstroDownloadUpdate,settled=false,phase='check';
      var finish=function(fn,val){if(settled)return;settled=true;window.onAstroDownloadUpdate=prev;fn(val)};
      window.onAstroDownloadUpdate=function(id,pct,status,uri,size){
        if(id!==job.jobId){if(prev)prev(id,pct,status,uri,size);return}
        if(status==='not_found'&&phase==='check'){
          phase='generate';helpers.update({phase:'generating',progress:15});
          try{
            var book=buildBookHtml(p);
            window.AstroAndroid.downloadRealPdf(job.jobId,fileName,book.html);
          }catch(e){finish(reject,e)}
          return;
        }
        if(prev)prev(id,pct,status,uri,size);
        if(status==='completed'||status==='opened_existing'||Number(pct)>=100){
          if(uri)window.__apPdfCache[fileKey]={savedUri:uri,size:Number(size)||0,fileName:fileName};
          finish(resolve,{savedUri:uri||'',size:Number(size)||0,cached:status==='opened_existing',openedExisting:status==='opened_existing'});
        }
        else if(status==='failed')finish(reject,new Error('android_pdf_failed'));
      };
      if(helpers.signal)helpers.signal.addEventListener('abort',function(){finish(reject,Object.assign(new Error('cancelled'),{name:'AbortError'}))},{once:true});
      try{
        if(typeof window.AstroAndroid.checkExistingPdf=='function'){
          window.AstroAndroid.checkExistingPdf(job.jobId,fileName);
        }else{
          phase='generate';helpers.update({phase:'generating',progress:15});
          var book2=buildBookHtml(p);
          window.AstroAndroid.downloadRealPdf(job.jobId,fileName,book2.html);
        }
      }catch(e){finish(reject,e)}
    });
    return androidResult;
  }
  // Yield once so pill/modal paint before the synchronous book build.
  await new Promise(function(r){setTimeout(r,30)});
  var book=buildBookHtml(p);
  helpers.update({phase:'generating',progress:15});
  var tok='';try{tok=localStorage.getItem('ap_token')||''}catch(e){}
  var headers={'Content-Type':'application/json'};
  if(tok)headers.Authorization='Bearer '+tok;
  if(typeof session!=='undefined'&&session&&session.email)headers['X-AstroPulse-Email']=session.email;
  helpers.update({phase:'generating',progress:35});
  var gz=await bkGzipB64(book.html);
  var payload=gz?{htmlGzip:gz,fileName:fileName,cacheKey:fileKey,lang:(typeof lang!=='undefined'?lang:'en')}
                :{html:book.html,fileName:fileName,cacheKey:fileKey,lang:(typeof lang!=='undefined'?lang:'en')};
  var res=await fetch((window.apApi?window.apApi('/api/generate-pdf'):'/api/generate-pdf'),{method:'POST',headers:headers,
    body:JSON.stringify(payload),signal:helpers.signal});
  if(!res.ok){
    var err='';try{err=(await res.json()).error||''}catch(e){}
    if(res.status===403){var pe=new Error('paid_required');pe.code='paid_required';throw pe}
    throw new Error(err||('http_'+res.status));
  }
  helpers.update({phase:'saving',progress:70});
  var blob=null,delPath='';
  if((res.headers.get('content-type')||'').indexOf('application/json')>=0){
    var meta=await res.json();delPath=meta.pathname||'';
    var r2=await fetch(meta.downloadUrl,{signal:helpers.signal});
    if(!r2.ok)throw new Error('download_'+r2.status);
    blob=await bkReadBlob(r2,job,helpers);
  }else blob=await bkReadBlob(res,job,helpers);
  if(!blob||blob.size<1000)throw new Error('empty_pdf');
  if(delPath){try{fetch((window.apApi?window.apApi('/api/generate-pdf'):'/api/generate-pdf'),{method:'POST',headers:headers,body:JSON.stringify({deletePathname:delPath})}).catch(function(){})}catch(e){}}
  helpers.update({phase:'saving',progress:96});
  if(window.AstroAndroid&&typeof window.AstroAndroid.savePdfBase64=='function'){
    var buf=await blob.arrayBuffer(),bytes=new Uint8Array(buf),bin='';
    for(var j=0;j<bytes.length;j+=32768)bin+=String.fromCharCode.apply(null,bytes.subarray(j,j+32768));
    window.AstroAndroid.savePdfBase64(fileName,btoa(bin));
    return{size:blob.size,savedUri:''};
  }
  var entry=await bkStoreCachedPdf(fileKey,fileName,blob);
  var a=document.createElement('a');a.href=entry.blobUrl;a.download=fileName;
  document.body.appendChild(a);a.click();a.remove();
  return{size:blob.size,blobUrl:entry.blobUrl};
  }finally{
    var cur=window.__pdfBusy[fileKey];
    if(cur&&cur.jobId===job.jobId)delete window.__pdfBusy[fileKey];
  }
};
// Click handler: create a background job and return immediately.
window.downloadFullJatakaPdf=function(btn){
  if(typeof lifeEntitled=='function'&&!lifeEntitled()){requirePaidPlan('level1','life');return null}
  var p=(typeof profile=='function')?profile():null;
  if(!p){if(typeof showToast=='function')showToast(t('fillProfile'),'error');return null}
  var ident=bkPdfIdentity(p);
  // inFlight lock: double-taps / duplicate listeners cannot start 2 jobs
  // for the same deterministic PDF.
  var busy=bkPdfBusyFresh(ident.fileKey);
  if(busy){
    var existing=(window.downloadsQueue||[]).find(function(j){return j.jobId===busy.jobId});
    if(existing&&existing.status==='active'){if(typeof openDownloadsModal=='function')openDownloadsModal();return existing}
    // Stale lock from a failed/cancelled/timed-out job must never make
    // the Download button silently do nothing: clear it and proceed.
    delete window.__pdfBusy[ident.fileKey];
  }
  var active=(window.downloadsQueue||[]).find(function(j){
    return j.status==='active'&&(j.fileKey===ident.fileKey||j.fileName===ident.fileName);
  });
  if(active){window.__pdfBusy[ident.fileKey]={jobId:active.jobId,at:Date.now()};return active}
  var job=(typeof apCreateDownloadJob=='function')
    ?apCreateDownloadJob({fileName:ident.fileName,fileKey:ident.fileKey,profile:JSON.parse(JSON.stringify(p))})
    :null;
  if(job)window.__pdfBusy[ident.fileKey]={jobId:job.jobId,at:Date.now()};
  if(typeof showToast=='function')showToast(BK_DOWNLOADING[(typeof lang!=='undefined'?lang:'en')]||BK_DOWNLOADING.en,'success');
  // Show the queue immediately so the tap is visibly registered in
  // My Downloads even before the first native/API progress callback.
  if(job&&typeof openDownloadsModal=='function')openDownloadsModal();
  return job;
};
bkEnsureDefs();
window.printLife=function(btn){return window.downloadFullJatakaPdf(btn||(window.event&&window.event.currentTarget)||null)};

// ---------- Screen: 13 collapsed chapters, lazy body ----------
var bkCtxCache=null,bkChaptersCache=null,bkChapterHtmlCache={};
function bkChunkAppend(body,html){
  // Chapter 6 can hold 250+ Paryantara cards: append in idle slices so
  // the tap/accordion paints instantly instead of blocking on one parse.
  var parts=html.split(/(?=<div class="bkPdCard|<section[ >]|<div class="bkCard)/);
  if(parts.length<8||html.length<60000){body.innerHTML=html;return}
  body.innerHTML='';
  var i=0;
  function step(){
    var frag='';
    for(var k=0;k<14&&i<parts.length;k++,i++)frag+=parts[i];
    body.insertAdjacentHTML('beforeend',frag);
    if(i<parts.length){
      if(window.requestIdleCallback)requestIdleCallback(step,{timeout:120});
      else setTimeout(step,16);
    }
  }
  step();
}
window.bkFillChapter=function(n,el){
  if(!el||!el.open||el.dataset.filled)return;
  var body=el.querySelector('.bkChapterBody');if(!body)return;
  var p=profile();if(!p)return;
  var key=[typeof lang!=='undefined'?lang:'en',(typeof apAyanMode=='function'?apAyanMode():''),p.name,p.gender,p.dob,p.time,p.unknownTime,p.city,p.state,p.country,p.lat,p.lon,n].join('|');
  el.dataset.filled='1';
  if(bkChapterHtmlCache[key]){bkChunkAppend(body,bkChapterHtmlCache[key]);return}
  if(!bkCtxCache||bkCtxCache.p!==p){bkCtxCache=bkMetrics(p);bkChaptersCache=bkChapters(bkCtxCache)}
  var ch=bkChaptersCache[n-1];
  var html='<div class="bkScreenBanner">'+bannerSVG(n)+'</div>'
    +ch.sections.map(function(sec){return '<section><h3>'+be(sec.h)+'</h3>'+sec.html+'</section>'}).join('');
  bkChapterHtmlCache[key]=html;
  bkChunkAppend(body,html);
};
jatakaPage=function(){
  var p=(typeof profile=='function')?profile():null;
  if(!p)return profileSetupPrompt();
  bkCtxCache=null;bkChaptersCache=null;
  var unlocked=(typeof lifeEntitled=='function')?lifeEntitled():false;
  var c;try{c=chart(p)}catch(e){c=null}
  var birthLine=c?[p.name,digits(p.dob),p.unknownTime?bk('unknown'):digits(p.time||''),[p.city,p.state,p.country].filter(Boolean).join(', '),
    bk('lagna')+': '+rashiName(c.lagnaRashi),bk('moonSign')+': '+rashiName(c.rashi),
    bk('nakshatra')+': '+nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada)].filter(Boolean).join(' · '):be(p.name);
  var actions='<div class="noPrint jActions">'
    +(typeof familyProfilesBtnHTML=='function'?familyProfilesBtnHTML():'')
    +(unlocked?'<button onclick="printLife(this)">'+bk('download')+'</button>'
      :'<button onclick="requirePaidPlan(\'level1\',\'life\')">🔒 '+bk('unlock')+'</button>')
    +(typeof shareCardBtn=='function'?shareCardBtn('jataka'):'')
    +'<button class="ghost" onclick="shareLife()">'+ju('share')+'</button></div>';
  var rows='';
  for(var n=1;n<=13;n++){
    var free=[1,2,12].includes(n),openable=unlocked||free;
    rows+='<details class="card horoCard clickRow jChapter bkChapterRow'+(openable?'':' jLocked')+'" id="jch'+n+'"'
      +(openable?' ontoggle="bkFillChapter('+n+',this)"':'')+'>'
      +'<summary><span class="horoArrow" aria-hidden="true"></span><span>'+bk('chapter')+' '+bn(n)+': '+be(jChapter(n))+(openable?'':' 🔒')+'</span></summary>'
      +(openable?'<div class="bkChapterBody"></div>'
        :'<div><p>'+bk('freePreview')+'</p><p><button class="jUnlockPill" onclick="requirePaidPlan(\'level1\',\'life\')">🔒 '+bk('unlock')+'</button></p></div>')
      +'</details>';
  }
  return '<div class="jataka mkJataka bkJataka">'
    +'<h1 class="mkTitle">'+bk('book')+'</h1>'
    +'<p class="mkSub">Janma Kundali · '+bk('ayanamsha')+' · AstroPulse</p>'
    +'<div class="mkControls noPrint">'+(typeof ayanamshaDropdown=='function'?ayanamshaDropdown():'')+'</div>'
    +'<p class="mkBirthLine">'+be(birthLine)+'</p>'
    +actions+rows
    +'<details class="card horoCard clickRow"><summary><span class="horoArrow" aria-hidden="true"></span><span>AstroPulse</span></summary><p><i>'+bk('disclaimer')+'</i></p>'+(typeof apLegalNote=='function'?apLegalNote():'')+'</details>'
    +actions+'</div>';
};

