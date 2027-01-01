// AstroPulse Book-Grade 13-Chapter In-Depth Jataka.
// Vector print/PDF book (no html2canvas for the full book), click-only screen chapters.
// 100% AstroPulse branding. Calculations reuse bundled astronomy.min.js ephemeris.
var BK_L={
en:{book:'In-Depth Jataka (Life Horoscope)',download:'Download Full Jataka PDF Book',generating:'Preparing PDF Book...',horoscopeOf:'HOROSCOPE OF',reportMade:'REPORT MADE ON',by:'BY ASTROPULSE · Vedic & Global Astrology',toc:'Table of Contents',chapter:'Chapter',page:'Page',of:'of',snapshot:'Profile Snapshot',howRead:'How to Read & Understand This Horoscope',whyExact:"Why AstroPulse's Chitrapaksha Lahiri Calculations Are Astronomically Exact",sunSign:'Sun Sign',moonSign:'Moon Sign',lagna:'Lagna',nakshatra:'Nakshatra',pada:'Pada',name:'Name',gender:'Gender',age:'Age',dob:'Date of Birth',tob:'Time of Birth',city:'Birth City',ayanamsha:'Ayanamsha',unknown:'Unknown (12:00 PM used)',freePreview:'Free preview: Chapters 1, 2 and 12. Unlock the full 13-chapter book with a paid plan.',unlock:'Unlock Full Book',disclaimer:'Traditional Vedic guidance by AstroPulse. Calculations use the Chitrapaksha (Lahiri) ayanamsha and the bundled astronomical ephemeris; interpretations are traditional guidance, not guaranteed events and not medical, financial or legal advice.',shlokaTr:'"The birth chart is written as the giver of life-long happiness, the increaser of family prosperity, and the path of merits earned in past births."',astroWeekday:'Astrological Weekday (sunrise to sunrise)',civilWeekday:'Civil Weekday',sunrise:'Sunrise',sunset:'Sunset',dinamana:'Dinamana (day length)',lmt:'Local Mean Time offset',kali:'Kali Din Number (Ahargana)',tithi:'Tithi',yoga:'Nitya Yoga',karana:'Karana',planet:'Planet',sign:'Sign',degree:'Degree',house:'House',dignity:'Dignity',retro:'Retrograde',yes:'Yes',no:'No',start:'Start',end:'End',duration:'Duration',remedy:'Remedy',present:'Present',notPresent:'Not present',excellent:'Excellent',favourable:'Favourable',lessFav:'Less Favourable',career:'Career',marriage:'Marriage',business:'Business',houseArea:'House Construction / Dream Home',mahadasha:'Mahadasha',antardasha:'Antardasha',paryantara:'Paryantara',balance:'Birth Dasha Balance',years:'years',months:'months',days:'days',current:'Current',fromLagna:'from Lagna',fromMoon:'from Moon',lord:'Lord',strength:'Strength',total:'Total',contentsNote:'Tap a chapter title in the digital PDF to jump to that chapter.'},
hi:{book:'विस्तृत जातक (जीवन कुंडली)',download:'पूर्ण जातक PDF पुस्तक डाउनलोड करें',generating:'PDF पुस्तक तैयार हो रही है...',horoscopeOf:'जन्म कुंडली —',reportMade:'रिपोर्ट बनाई गई',by:'ASTROPULSE द्वारा · वैदिक एवं वैश्विक ज्योतिष',toc:'विषय सूची',chapter:'अध्याय',page:'पृष्ठ',of:'/',snapshot:'प्रोफ़ाइल सारांश',howRead:'इस कुंडली को कैसे पढ़ें और समझें',whyExact:'AstroPulse की चित्रपक्ष लाहिरी गणना खगोलीय रूप से सटीक क्यों है',sunSign:'सूर्य राशि',moonSign:'चंद्र राशि',lagna:'लग्न',nakshatra:'नक्षत्र',pada:'पाद',name:'नाम',gender:'लिंग',age:'आयु',dob:'जन्म तिथि',tob:'जन्म समय',city:'जन्म स्थान',ayanamsha:'अयनांश',unknown:'अज्ञात (12:00 PM उपयोग)',freePreview:'निःशुल्क झलक: अध्याय 1, 2 और 12।',unlock:'पूर्ण पुस्तक खोलें',disclaimer:'AstroPulse द्वारा पारंपरिक वैदिक मार्गदर्शन। व्याख्या पारंपरिक मार्गदर्शन है, गारंटी नहीं।',shlokaTr:'"जन्मपत्रिका जीवन भर के सुख की दाता, कुल-समृद्धि की वर्धनी और पूर्व पुण्यों का मार्ग लिखी जाती है।"',astroWeekday:'ज्योतिषीय वार (सूर्योदय से सूर्योदय)',civilWeekday:'सामान्य वार',sunrise:'सूर्योदय',sunset:'सूर्यास्त',dinamana:'दिनमान',lmt:'स्थानीय माध्य समय अंतर',kali:'कलि दिन संख्या (अहर्गण)',tithi:'तिथि',yoga:'नित्य योग',karana:'करण',planet:'ग्रह',sign:'राशि',degree:'अंश',house:'भाव',dignity:'स्थिति',retro:'वक्री',yes:'हाँ',no:'नहीं',start:'आरंभ',end:'समाप्ति',duration:'अवधि',remedy:'उपाय',present:'उपस्थित',notPresent:'उपस्थित नहीं',excellent:'उत्तम',favourable:'अनुकूल',lessFav:'कम अनुकूल',career:'करियर',marriage:'विवाह',business:'व्यवसाय',houseArea:'गृह निर्माण / स्वप्न घर',mahadasha:'महादशा',antardasha:'अंतर्दशा',paryantara:'पर्यंतर दशा',balance:'जन्म दशा शेष',years:'वर्ष',months:'माह',days:'दिन',current:'वर्तमान',fromLagna:'लग्न से',fromMoon:'चंद्र से',lord:'स्वामी',strength:'बल',total:'कुल',contentsNote:'डिजिटल PDF में अध्याय शीर्षक पर टैप करें।'},
kn:{book:'ವಿಸ್ತೃತ ಜಾತಕ (ಜೀವನ ಜ್ಯೋತಿಷ್ಯ)',download:'ಪೂರ್ಣ ಜಾತಕ PDF ಪುಸ್ತಕ ಡೌನ್‌ಲೋಡ್',generating:'PDF ಪುಸ್ತಕ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',horoscopeOf:'ಜಾತಕ —',reportMade:'ವರದಿ ಮಾಡಿದ ದಿನಾಂಕ',by:'ASTROPULSE ವತಿಯಿಂದ · ವೈದಿಕ ಮತ್ತು ಜಾಗತಿಕ ಜ್ಯೋತಿಷ್ಯ',toc:'ವಿಷಯ ಸೂಚಿ',chapter:'ಅಧ್ಯಾಯ',page:'ಪುಟ',of:'/',snapshot:'ಪ್ರೊಫೈಲ್ ಸಾರಾಂಶ',howRead:'ಈ ಜಾತಕವನ್ನು ಹೇಗೆ ಓದುವುದು ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು',whyExact:'AstroPulse ಚಿತ್ರಪಕ್ಷ ಲಾಹಿರಿ ಲೆಕ್ಕಾಚಾರ ಖಗೋಳಶಾಸ್ತ್ರೀಯವಾಗಿ ನಿಖರ ಏಕೆ',sunSign:'ಸೂರ್ಯ ರಾಶಿ',moonSign:'ಚಂದ್ರ ರಾಶಿ',lagna:'ಲಗ್ನ',nakshatra:'ನಕ್ಷತ್ರ',pada:'ಪಾದ',name:'ಹೆಸರು',gender:'ಲಿಂಗ',age:'ವಯಸ್ಸು',dob:'ಜನ್ಮ ದಿನಾಂಕ',tob:'ಜನ್ಮ ಸಮಯ',city:'ಜನ್ಮ ಸ್ಥಳ',ayanamsha:'ಅಯನಾಂಶ',unknown:'ತಿಳಿದಿಲ್ಲ (12:00 PM ಬಳಸಲಾಗಿದೆ)',freePreview:'ಉಚಿತ ಪೂರ್ವವೀಕ್ಷಣೆ: ಅಧ್ಯಾಯ 1, 2 ಮತ್ತು 12.',unlock:'ಪೂರ್ಣ ಪುಸ್ತಕ ತೆರೆಯಿರಿ',disclaimer:'AstroPulse ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಮಾರ್ಗದರ್ಶನ. ವ್ಯಾಖ್ಯಾನ ಸಾಂಪ್ರದಾಯಿಕ ಮಾರ್ಗದರ್ಶನ, ಖಾತರಿಯಲ್ಲ.',shlokaTr:'"ಜನ್ಮಪತ್ರಿಕೆಯು ಜೀವನಪೂರ್ತಿ ಸುಖದ ದಾತೆ, ಕುಲ ಸಮೃದ್ಧಿಯ ವರ್ಧಕ ಮತ್ತು ಪೂರ್ವ ಪುಣ್ಯಗಳ ಮಾರ್ಗವಾಗಿ ಬರೆಯಲ್ಪಡುತ್ತದೆ."',astroWeekday:'ಜ್ಯೋತಿಷ್ಯ ವಾರ (ಸೂರ್ಯೋದಯದಿಂದ ಸೂರ್ಯೋದಯ)',civilWeekday:'ಸಾಮಾನ್ಯ ವಾರ',sunrise:'ಸೂರ್ಯೋದಯ',sunset:'ಸೂರ್ಯಾಸ್ತ',dinamana:'ದಿನಮಾನ',lmt:'ಸ್ಥಳೀಯ ಸರಾಸರಿ ಸಮಯ ವ್ಯತ್ಯಾಸ',kali:'ಕಲಿ ದಿನ ಸಂಖ್ಯೆ (ಅಹರ್ಗಣ)',tithi:'ತಿಥಿ',yoga:'ನಿತ್ಯ ಯೋಗ',karana:'ಕರಣ',planet:'ಗ್ರಹ',sign:'ರಾಶಿ',degree:'ಅಂಶ',house:'ಭಾವ',dignity:'ಸ್ಥಿತಿ',retro:'ವಕ್ರಿ',yes:'ಹೌದು',no:'ಇಲ್ಲ',start:'ಆರಂಭ',end:'ಅಂತ್ಯ',duration:'ಅವಧಿ',remedy:'ಪರಿಹಾರ',present:'ಇದೆ',notPresent:'ಇಲ್ಲ',excellent:'ಅತ್ಯುತ್ತಮ',favourable:'ಅನುಕೂಲ',lessFav:'ಕಡಿಮೆ ಅನುಕೂಲ',career:'ವೃತ್ತಿ',marriage:'ವಿವಾಹ',business:'ವ್ಯಾಪಾರ',houseArea:'ಮನೆ ನಿರ್ಮಾಣ / ಕನಸಿನ ಮನೆ',mahadasha:'ಮಹಾದಶೆ',antardasha:'ಅಂತರ್ದಶೆ',paryantara:'ಪರ್ಯಂತರ ದಶೆ',balance:'ಜನ್ಮ ದಶೆ ಶೇಷ',years:'ವರ್ಷ',months:'ತಿಂಗಳು',days:'ದಿನ',current:'ಪ್ರಸ್ತುತ',fromLagna:'ಲಗ್ನದಿಂದ',fromMoon:'ಚಂದ್ರನಿಂದ',lord:'ಅಧಿಪತಿ',strength:'ಬಲ',total:'ಒಟ್ಟು',contentsNote:'ಡಿಜಿಟಲ್ PDF ನಲ್ಲಿ ಅಧ್ಯಾಯ ಶೀರ್ಷಿಕೆ ಒತ್ತಿರಿ.'},
te:{book:'విస్తృత జాతకం (జీవిత జ్యోతిష్యం)',download:'పూర్తి జాతక PDF పుస్తకం డౌన్‌లోడ్',generating:'PDF పుస్తకం సిద్ధమవుతోంది...',horoscopeOf:'జాతకం —',reportMade:'నివేదిక తేదీ',by:'ASTROPULSE ద్వారా · వైదిక & ప్రపంచ జ్యోతిష్యం',toc:'విషయ సూచిక',chapter:'అధ్యాయం',page:'పేజీ',of:'/',snapshot:'ప్రొఫైల్ సారాంశం',howRead:'ఈ జాతకాన్ని ఎలా చదవాలి, అర్థం చేసుకోవాలి',whyExact:'AstroPulse చిత్రపక్ష లాహిరి లెక్క ఖగోళపరంగా ఖచ్చితం ఎందుకు',sunSign:'సూర్య రాశి',moonSign:'చంద్ర రాశి',lagna:'లగ్నం',nakshatra:'నక్షత్రం',pada:'పాదం',name:'పేరు',gender:'లింగం',age:'వయస్సు',dob:'జన్మ తేదీ',tob:'జన్మ సమయం',city:'జన్మ స్థలం',ayanamsha:'అయనాంశం',unknown:'తెలియదు (12:00 PM వాడారు)',freePreview:'ఉచిత ప్రివ్యూ: అధ్యాయాలు 1, 2, 12.',unlock:'పూర్తి పుస్తకం తెరవండి',disclaimer:'AstroPulse సాంప్రదాయ వైదిక మార్గదర్శనం. హామీ కాదు.',shlokaTr:'"జన్మపత్రిక జీవితాంతం సుఖదాత, కుల సమృద్ధి వర్ధని, పూర్వ పుణ్యాల మార్గంగా లిఖించబడుతుంది."',astroWeekday:'జ్యోతిష్య వారం (సూర్యోదయం నుండి)',civilWeekday:'సాధారణ వారం',sunrise:'సూర్యోదయం',sunset:'సూర్యాస్తమయం',dinamana:'దినమానం',lmt:'స్థానిక సగటు సమయ వ్యత్యాసం',kali:'కలి దిన సంఖ్య (అహర్గణం)',tithi:'తిథి',yoga:'నిత్య యోగం',karana:'కరణం',planet:'గ్రహం',sign:'రాశి',degree:'అంశం',house:'భావం',dignity:'స్థితి',retro:'వక్రి',yes:'అవును',no:'కాదు',start:'ప్రారంభం',end:'ముగింపు',duration:'వ్యవధి',remedy:'పరిహారం',present:'ఉంది',notPresent:'లేదు',excellent:'అత్యుత్తమం',favourable:'అనుకూలం',lessFav:'తక్కువ అనుకూలం',career:'వృత్తి',marriage:'వివాహం',business:'వ్యాపారం',houseArea:'ఇంటి నిర్మాణం / కలల ఇల్లు',mahadasha:'మహాదశ',antardasha:'అంతర్దశ',paryantara:'పర్యంతర దశ',balance:'జన్మ దశ శేషం',years:'సంవత్సరాలు',months:'నెలలు',days:'రోజులు',current:'ప్రస్తుతం',fromLagna:'లగ్నం నుండి',fromMoon:'చంద్రుని నుండి',lord:'అధిపతి',strength:'బలం',total:'మొత్తం',contentsNote:'డిజిటల్ PDFలో అధ్యాయ శీర్షిక నొక్కండి.'},
ta:{book:'விரிவான ஜாதகம் (வாழ்க்கை ஜோதிடம்)',download:'முழு ஜாதக PDF புத்தகம் பதிவிறக்கம்',generating:'PDF புத்தகம் தயாராகிறது...',horoscopeOf:'ஜாதகம் —',reportMade:'அறிக்கை தேதி',by:'ASTROPULSE வழங்கும் · வேத & உலக ஜோதிடம்',toc:'பொருளடக்கம்',chapter:'அத்தியாயம்',page:'பக்கம்',of:'/',snapshot:'சுயவிவர சுருக்கம்',howRead:'இந்த ஜாதகத்தை எப்படி படிப்பது, புரிந்துகொள்வது',whyExact:'AstroPulse சித்ரபக்ஷ லாஹிரி கணக்கீடு வானியல் துல்லியம் ஏன்',sunSign:'சூரிய ராசி',moonSign:'சந்திர ராசி',lagna:'லக்னம்',nakshatra:'நட்சத்திரம்',pada:'பாதம்',name:'பெயர்',gender:'பாலினம்',age:'வயது',dob:'பிறந்த தேதி',tob:'பிறந்த நேரம்',city:'பிறந்த இடம்',ayanamsha:'அயனாம்சம்',unknown:'தெரியாது (12:00 PM)',freePreview:'இலவச முன்னோட்டம்: அத்தியாயங்கள் 1, 2, 12.',unlock:'முழு புத்தகத்தைத் திற',disclaimer:'AstroPulse பாரம்பரிய வேத வழிகாட்டுதல். உத்தரவாதம் அல்ல.',shlokaTr:'"ஜன்மபத்திரிகை வாழ்நாள் சுகத்தைத் தருவது, குல செல்வத்தை வளர்ப்பது, முற்பிறவி புண்ணியங்களின் பாதை."',astroWeekday:'ஜோதிட வாரம் (சூரிய உதயம் முதல்)',civilWeekday:'சாதாரண வாரம்',sunrise:'சூரிய உதயம்',sunset:'சூரிய அஸ்தமனம்',dinamana:'தினமானம்',lmt:'உள்ளூர் சராசரி நேர வேறுபாடு',kali:'கலி தின எண் (அஹர்கணம்)',tithi:'திதி',yoga:'நித்ய யோகம்',karana:'கரணம்',planet:'கிரகம்',sign:'ராசி',degree:'பாகை',house:'பாவம்',dignity:'நிலை',retro:'வக்ரம்',yes:'ஆம்',no:'இல்லை',start:'தொடக்கம்',end:'முடிவு',duration:'காலம்',remedy:'பரிகாரம்',present:'உள்ளது',notPresent:'இல்லை',excellent:'சிறந்தது',favourable:'சாதகம்',lessFav:'குறைந்த சாதகம்',career:'தொழில்',marriage:'திருமணம்',business:'வியாபாரம்',houseArea:'வீடு கட்டுதல் / கனவு வீடு',mahadasha:'மகாதசை',antardasha:'அந்தர்தசை',paryantara:'பர்யந்தர தசை',balance:'ஜன்ம தசை மீதம்',years:'ஆண்டுகள்',months:'மாதங்கள்',days:'நாட்கள்',current:'தற்போதைய',fromLagna:'லக்னத்திலிருந்து',fromMoon:'சந்திரனிலிருந்து',lord:'அதிபதி',strength:'பலம்',total:'மொத்தம்',contentsNote:'டிஜிட்டல் PDFஇல் அத்தியாய தலைப்பைத் தட்டவும்.'}};
var BK_LOGO='data:image/jpeg;base64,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';
function bkLogoImg(size){return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100" role="img" aria-label="AstroPulse" style="vertical-align:middle"><use href="#bkLogoSym"/></svg>'}
function bkDefs(){
 var planets=Object.keys(BK_PLANET_GLYPH).map(function(name){var col=BK_PLANET_COLOR[name]||'#c99738';
  return '<symbol id="bkPlanet-'+name+'" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="'+col+'"/><circle cx="50" cy="50" r="46" fill="none" stroke="#c99738" stroke-width="4"/><circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2" stroke-dasharray="4 5"/><text x="50" y="63" text-anchor="middle" font-size="42" fill="#fff" font-family="Georgia,serif">'+BK_PLANET_GLYPH[name]+'</text></symbol>'}).join('');
 var zodiac=['\u2648','\u2649','\u264A','\u264B','\u264C','\u264D','\u264E','\u264F','\u2650','\u2651','\u2652','\u2653'].map(function(g,i){
  return '<symbol id="bkZodiac-'+i+'" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#6b141a"/><circle cx="50" cy="50" r="47" fill="none" stroke="#c99738" stroke-width="3"/><circle cx="50" cy="50" r="37" fill="none" stroke="#f2c94c" stroke-width="1.6" stroke-dasharray="3 4"/>'
  +Array.from({length:12},function(_,j){var a=j*Math.PI/6;return '<circle cx="'+(50+42*Math.cos(a)).toFixed(1)+'" cy="'+(50+42*Math.sin(a)).toFixed(1)+'" r="2.2" fill="#f2c94c"/>'}).join('')
  +'<text x="50" y="66" text-anchor="middle" font-size="44" fill="#fbf6ec" font-family="Georgia,serif">'+g+'</text></symbol>'}).join('');
 var banners='';for(var n=1;n<=13;n++)banners+='<symbol id="bkBanner-'+n+'" viewBox="0 0 800 150" preserveAspectRatio="none">'+bkBannerInner(n)+'</symbol>';
 return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
  +'<symbol id="bkLogoSym" viewBox="0 0 100 100"><clipPath id="bkLogoClip"><rect width="100" height="100" rx="20"/></clipPath><image href="'+BK_LOGO+'" width="100" height="100" clip-path="url(#bkLogoClip)"/></symbol>'
  +planets+zodiac+banners+'</defs></svg>';
}
function bkEnsureDefs(){try{if(typeof document!=='undefined'&&document.body&&!document.getElementById('bkSvgDefs')){var d=document.createElement('div');d.id='bkSvgDefs';d.innerHTML=bkDefs();document.body.appendChild(d)}}catch(e){}}
function bk(k){var d=BK_L[(typeof lang!=='undefined'?lang:'en')]||BK_L.en;return digits(d[k]||BK_L.en[k]||k)}
function be(s){return esc(s==null?'':s)}
function bn(x){return digits(String(x))}
function bdeg(lon){lon=norm360(lon);var d=lon%30,dd=Math.floor(d),mm=Math.floor((d-dd)*60),ss=Math.floor(((d-dd)*60-mm)*60);return bn(dd)+'°'+digits(String(mm).padStart(2,'0'))+'′'+digits(String(ss).padStart(2,'0'))+'″'}
function bdate(d){return fmtDashaDate(d)}
function bage(birth,date){var ms=Math.max(0,date.getTime()-birth.getTime()),y=Math.floor(ms/(365.25*86400000));ms-=y*365.25*86400000;var m=Math.floor(ms/(30.4375*86400000));ms-=m*30.4375*86400000;var dd=Math.floor(ms/86400000);return bn(y)+'y '+bn(m)+'m '+bn(dd)+'d'}
function bdur(a,b){var days=Math.round((b.getTime()-a.getTime())/86400000),y=Math.floor(days/365.25),r=days-Math.round(y*365.25),m=Math.floor(r/30.4375),dd=Math.round(r-m*30.4375),o=[];if(y)o.push(bn(y)+' '+bk('years'));if(m)o.push(bn(m)+' '+bk('months'));if(dd||!o.length)o.push(bn(dd)+' '+bk('days'));return o.join(', ')}
function btable(rows,head,cls){return '<div class="bkTableWrap"><table class="bkTable '+(cls||'')+'">'+(head?'<thead><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr></thead>':'')+'<tbody>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
function bkv(rows){return btable(rows.map(function(r){return ['<b>'+r[0]+'</b>',r[1]]}),null,'bkKv')}
var BK_PLANET_COLOR={Sun:'#e67e22',Moon:'#7f8c9b',Mars:'#c0392b',Mercury:'#27ae60',Jupiter:'#d4a017',Venus:'#e88bb0',Saturn:'#4a4a72',Rahu:'#6c3483',Ketu:'#8a5a2b',Lagna:'#6b141a',Mandi:'#555555'};
var BK_PLANET_GLYPH={Sun:'☉',Moon:'☽',Mars:'♂',Mercury:'☿',Jupiter:'♃',Venus:'♀',Saturn:'♄',Rahu:'☊',Ketu:'☋'};
function planetEmblem(name,size){size=size||44;
 return '<svg class="bkEmblem" width="'+size+'" height="'+size+'" viewBox="0 0 100 100" role="img" aria-label="'+be(planetName(name))+'"><use href="#bkPlanet-'+name+'"/></svg>'}
function zodiacEmblem(sign,size){size=size||92;
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 100 100" role="img" aria-label="'+be(rashiName(sign))+'"><use href="#bkZodiac-'+sign+'"/></svg>'}
function ganeshaSVG(size){size=size||300;
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 300 300" role="img" aria-label="Lord Ganesha">'
 +'<defs><radialGradient id="bkHalo" cx="50%" cy="42%"><stop offset="0%" stop-color="#ffe9a8"/><stop offset="70%" stop-color="#f2c94c"/><stop offset="100%" stop-color="#c99738"/></radialGradient></defs>'
 +'<circle cx="150" cy="140" r="118" fill="url(#bkHalo)" opacity=".92"/><circle cx="150" cy="140" r="118" fill="none" stroke="#6b141a" stroke-width="3"/><circle cx="150" cy="140" r="104" fill="none" stroke="#6b141a" stroke-width="1.6" stroke-dasharray="5 6"/>'
 +Array.from({length:24},function(_,i){var a=i*Math.PI/12;return '<ellipse cx="'+(150+111*Math.cos(a)).toFixed(1)+'" cy="'+(140+111*Math.sin(a)).toFixed(1)+'" rx="9" ry="4.5" fill="#e88bb0" stroke="#6b141a" stroke-width=".8" transform="rotate('+(i*15)+' '+(150+111*Math.cos(a)).toFixed(1)+' '+(140+111*Math.sin(a)).toFixed(1)+')"/>'}).join('')
 // ears
 +'<ellipse cx="88" cy="128" rx="42" ry="54" fill="#e8a87c" stroke="#6b141a" stroke-width="3" transform="rotate(-18 88 128)"/><ellipse cx="212" cy="128" rx="42" ry="54" fill="#e8a87c" stroke="#6b141a" stroke-width="3" transform="rotate(18 212 128)"/>'
 +'<ellipse cx="92" cy="130" rx="24" ry="36" fill="#f2c9a8" transform="rotate(-18 92 130)"/><ellipse cx="208" cy="130" rx="24" ry="36" fill="#f2c9a8" transform="rotate(18 208 130)"/>'
 // head
 +'<ellipse cx="150" cy="118" rx="58" ry="62" fill="#f0b98a" stroke="#6b141a" stroke-width="3"/>'
 // crown
 +'<path d="M104 78 L122 34 L142 64 L150 26 L158 64 L178 34 L196 78 Q150 58 104 78Z" fill="#c99738" stroke="#6b141a" stroke-width="3"/><circle cx="150" cy="52" r="8" fill="#c0392b" stroke="#6b141a" stroke-width="2"/><circle cx="122" cy="62" r="5" fill="#27ae60"/><circle cx="178" cy="62" r="5" fill="#2e6fd8"/>'
 // tilak + eyes
 +'<path d="M150 74 q7 14 0 26 q-7 -12 0 -26" fill="#fff" stroke="#c0392b" stroke-width="2"/><ellipse cx="126" cy="112" rx="8" ry="5" fill="#3a1a1a"/><ellipse cx="174" cy="112" rx="8" ry="5" fill="#3a1a1a"/><path d="M114 100 q12 -8 24 0 M162 100 q12 -8 24 0" fill="none" stroke="#6b141a" stroke-width="3" stroke-linecap="round"/>'
 // trunk curving to modak bowl
 +'<path d="M150 128 q-4 34 6 52 q10 18 30 16 q16 -2 14 -16 q-2 -12 -16 -10" fill="none" stroke="#f0b98a" stroke-width="24" stroke-linecap="round"/><path d="M150 128 q-4 34 6 52 q10 18 30 16 q16 -2 14 -16 q-2 -12 -16 -10" fill="none" stroke="#6b141a" stroke-width="26" stroke-linecap="round" opacity=".16"/>'
 // tusks
 +'<path d="M112 150 q-16 12 -8 28 q10 -8 16 -20Z" fill="#fff8e7" stroke="#6b141a" stroke-width="2"/><path d="M188 150 q14 10 10 24 q-10 -6 -16 -16Z" fill="#fff8e7" stroke="#6b141a" stroke-width="2"/>'
 // body / belly, arms, modak bowl
 +'<ellipse cx="150" cy="228" rx="66" ry="48" fill="#f0b98a" stroke="#6b141a" stroke-width="3"/><path d="M92 206 q58 26 116 0 l-6 34 q-52 20 -104 0Z" fill="#c0392b" stroke="#6b141a" stroke-width="2"/>'
 +'<path d="M96 200 q-34 6 -40 34" fill="none" stroke="#f0b98a" stroke-width="18" stroke-linecap="round"/><path d="M204 200 q34 6 40 34" fill="none" stroke="#f0b98a" stroke-width="18" stroke-linecap="round"/>'
 +'<path d="M58 238 h44 q-4 20 -22 20 q-18 0 -22 -20Z" fill="#c99738" stroke="#6b141a" stroke-width="2"/><circle cx="72" cy="232" r="9" fill="#fff3d6" stroke="#c99738"/><circle cx="88" cy="230" r="9" fill="#fff3d6" stroke="#c99738"/><circle cx="80" cy="220" r="9" fill="#fff3d6" stroke="#c99738"/>'
 +'<circle cx="244" cy="236" r="13" fill="#e88bb0" stroke="#6b141a" stroke-width="2"/><path d="M244 223 q4 -14 14 -18 M244 223 q-12 -8 -20 -4" fill="none" stroke="#27ae60" stroke-width="3"/>'
 // sacred thread + necklace
 +'<path d="M112 196 L188 252" stroke="#fff" stroke-width="5"/><path d="M118 192 q32 24 64 0" fill="none" stroke="#c99738" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/>'
 +'<text x="150" y="292" text-anchor="middle" font-size="17" fill="#6b141a" font-family="Georgia,serif">॥ श्री गणेशाय नमः ॥</text></svg>'}
function bkBannerInner(n){var hues=['#6b141a','#7a2a12','#5b2a6e','#14406b','#14532d','#7a4a12','#6b1430','#123f3a','#4a2a6e','#6e3a12','#1a4a5e','#5e1a1a','#33335e'];
 var col=hues[(n-1)%13];
 return '<rect width="800" height="150" fill="'+col+'"/>'
 +Array.from({length:16},function(_,i){return '<ellipse cx="'+(25+i*50)+'" cy="132" rx="24" ry="13" fill="#e88bb0" opacity=".8"/><ellipse cx="'+(25+i*50)+'" cy="18" rx="24" ry="13" fill="#f2c94c" opacity=".75"/>'}).join('')
 +'<circle cx="400" cy="75" r="52" fill="none" stroke="#f2c94c" stroke-width="3"/><circle cx="400" cy="75" r="40" fill="none" stroke="#fbf6ec" stroke-width="1.6" stroke-dasharray="4 5"/>'
 +Array.from({length:12},function(_,i){var a=i*Math.PI/6;return '<circle cx="'+(400+46*Math.cos(a)).toFixed(1)+'" cy="'+(75+46*Math.sin(a)).toFixed(1)+'" r="3.4" fill="#f2c94c"/>'}).join('')
 +'<text x="400" y="92" text-anchor="middle" font-size="44" fill="#fbf6ec" font-family="Georgia,serif">'+['☉','☽','♂','☿','♃','♀','♄','☊','☋','✦','♃','☽','▤'][(n-1)%13]+'</text>'
 +'<path d="M30 75 H320 M480 75 H770" stroke="#f2c94c" stroke-width="2.4"/><path d="M30 86 H320 M480 86 H770" stroke="#fbf6ec" stroke-width="1.2" opacity=".7"/>'}
function bannerSVG(n){return '<svg class="bkBannerArt" viewBox="0 0 800 150" preserveAspectRatio="none" aria-hidden="true"><use href="#bkBanner-'+n+'"/></svg>'}
function lotusChart(title,signOf,lagnaSign,centerLines,mandiSign){
 var pos={11:[0,0],0:[1,0],1:[2,0],2:[3,0],10:[0,1],3:[3,1],9:[0,2],4:[3,2],8:[0,3],7:[1,3],6:[2,3],5:[3,3]},cells='';
 for(var s=0;s<12;s++){var col=pos[s][0],row=pos[s][1],x=40+col*105,y=40+row*105;
  var items=J_PLANETS.filter(function(n){return signOf(n)===s});
  var lines=items.map(function(n){return '<tspan fill="'+BK_PLANET_COLOR[n]+'" font-weight="bold">'+be(jAbbr(n))+(window._jNatal&&window._jNatal[n]&&window._jNatal[n].retro?'℞':'')+'</tspan>'});
  if(mandiSign===s)lines.push('<tspan fill="#555" font-weight="bold">Md</tspan>');
  var txt=[];for(var i=0;i<lines.length;i+=2)txt.push(lines.slice(i,i+2).join('<tspan>  </tspan>'));
  cells+='<rect x="'+x+'" y="'+y+'" width="105" height="105" fill="'+(lagnaSign===s?'#fdf0d0':'#fffdf6')+'" stroke="#6b141a" stroke-width="1.6"/>'
   +'<text x="'+(x+52)+'" y="'+(y+17)+'" text-anchor="middle" font-size="12.5" fill="#8a6d2f" font-family="Georgia,serif">'+be(rashiName(s).split(' ')[0])+'</text>'
   +(lagnaSign===s?'<path d="M'+(x+4)+' '+(y+30)+' l18 -18 M'+(x+12)+' '+(y+30)+' l18 -18" stroke="#c0392b" stroke-width="3"/>':'')
   +txt.map(function(l,i2){return '<text x="'+(x+52)+'" y="'+(y+44+i2*20)+'" text-anchor="middle" font-size="16" font-family="Georgia,serif">'+l+'</text>'}).join('');}
 var petals='';for(var i3=0;i3<20;i3++){var px=25+i3*24.7;petals+='<ellipse cx="'+px+'" cy="18" rx="13" ry="8" fill="#e88bb0" stroke="#6b141a" stroke-width=".7"/><ellipse cx="'+px+'" cy="482" rx="13" ry="8" fill="#e88bb0" stroke="#6b141a" stroke-width=".7"/><ellipse cx="18" cy="'+px+'" rx="8" ry="13" fill="#f2c94c" stroke="#6b141a" stroke-width=".7"/><ellipse cx="482" cy="'+px+'" rx="8" ry="13" fill="#f2c94c" stroke="#6b141a" stroke-width=".7"/>'}
 return '<div class="bkChartBox"><h3>'+be(title)+'</h3><svg viewBox="0 0 500 500" class="bkChart" role="img" aria-label="'+be(title)+'"><rect x="2" y="2" width="496" height="496" fill="#fff8e7" stroke="#c99738" stroke-width="4"/>'+petals+cells
  +'<rect x="145" y="145" width="210" height="210" fill="#fdf3da" stroke="#6b141a" stroke-width="1.6"/>'
  +'<text x="250" y="205" text-anchor="middle" font-size="21" font-weight="bold" fill="#6b141a" font-family="Georgia,serif">'+be(title)+'</text>'
  +centerLines.map(function(l,i4){return '<text x="250" y="'+(235+i4*24)+'" text-anchor="middle" font-size="15.5" fill="#333" font-family="Georgia,serif">'+be(l)+'</text>'}).join('')
  +'<text x="250" y="338" text-anchor="middle" font-size="14" fill="#8a6d2f" font-family="Georgia,serif">AstroPulse</text></svg></div>'}

// ---------- Extended calculations ----------
function bkSunTimes(p,coords){
  var parts=p.dob.split('-').map(Number);
  var localMidnight=(typeof zonedTimeToUtc=='function')?zonedTimeToUtc(parts[0],parts[1],parts[2],0,0,coords.tz):new Date(Date.UTC(parts[0],parts[1]-1,parts[2])-330*60000);
  var obs=new Astronomy.Observer(coords.lat,coords.lon,0);
  var rise=Astronomy.SearchRiseSet('Sun',obs,1,new Date(localMidnight.getTime()-12*3600000),2);
  // pick the sunrise on the local birth date
  while(rise&&rise.date<localMidnight)rise=Astronomy.SearchRiseSet('Sun',obs,1,new Date(rise.date.getTime()+3600000),2);
  var set=rise?Astronomy.SearchRiseSet('Sun',obs,-1,rise.date,1):null;
  return{rise:rise?rise.date:null,set:set?set.date:null,localMidnight:localMidnight};
}
function bkLocalTime(date,tz){try{return digits(new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:tz}).format(date).toUpperCase())}catch(e){return digits(date.toISOString().slice(11,16))+' UTC'}}
function bkTzOffsetMin(date,tz){try{var s=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'longOffset'}).format(date);var m=s.match(/GMT([+-])(\d+):(\d+)/);if(m)return (m[1]=='-'?-1:1)*(+m[2]*60+ +m[3]);return 0}catch(e){return 330}}
function bkArudha(houseSign,lordSign){var dist=((lordSign-houseSign+12)%12);var ar=(lordSign+dist)%12;var rel=((ar-houseSign+12)%12)+1;if(rel==1||rel==7)ar=(ar+9)%12;return ar}
function bkDivSign(lon,div){
  lon=norm360(lon);var sign=Math.floor(lon/30),deg=lon%30,part=Math.floor(deg/(30/div)),odd=sign%2==0;
  switch(div){
   case 1:return sign;
   case 2:return deg<15?(odd?4:3):(odd?3:4);
   case 3:return (sign+part*4)%12;
   case 4:return (sign+part*3)%12;
   case 7:return ((odd?sign:(sign+6)%12)+part)%12;
   case 9:return navamshaSign(lon);
   case 10:return ((odd?sign:(sign+8)%12)+part)%12;
   case 12:return (sign+part)%12;
   case 16:return (([0,4,8].includes(sign)?0:[1,5,9].includes(sign)?4:[2,6,10].includes(sign)?8:3)+part)%12;
   case 20:return (([0,4,8].includes(sign)?0:[1,5,9].includes(sign)?8:[2,6,10].includes(sign)?4:3)+part)%12;
   case 24:return ((odd?4:3)+part)%12;
   case 27:return (([0,4,8].includes(sign)?0:[1,5,9].includes(sign)?3:[2,6,10].includes(sign)?6:9)+part)%12;
   case 30:{var bounds=odd?[[5,0],[10,10],[18,8],[25,2],[30,6]]:[[5,1],[12,5],[20,11],[25,9],[30,7]];for(var i=0;i<5;i++)if(deg<bounds[i][0])return bounds[i][1];return sign}
   case 40:return ((odd?0:6)+part)%12;
   case 45:return (([0,4,8].includes(sign)?0:[1,5,9].includes(sign)?4:8)+part)%12;
   case 60:return (sign+part)%12;
   default:return sign}}
var BK_DIVS=[[1,'D1 Rashi'],[2,'D2 Hora'],[3,'D3 Drekkana'],[4,'D4 Chaturthamsha'],[7,'D7 Saptamsha'],[9,'D9 Navamsha'],[10,'D10 Dashamsha'],[12,'D12 Dwadashamsha'],[16,'D16 Shodashamsha'],[20,'D20 Vimshamsha'],[24,'D24 Chaturvimshamsha'],[27,'D27 Saptavimshamsha'],[30,'D30 Trimshamsha'],[40,'D40 Khavedamsha'],[45,'D45 Akshavedamsha'],[60,'D60 Shashtiamsha']];
function bkKp(lon){
  lon=norm360(lon);var sign=Math.floor(lon/30),nak=Math.floor(lon/(40/3)),starIdx=nak%9;
  var within=lon-nak*(40/3),sub=DASHA_LORDS[starIdx],subStart=0,subArc=0,subIdx=starIdx;
  for(var i=0;i<9;i++){var idx=(starIdx+i)%9,arc=(40/3)*DASHA_YEARS[idx]/120;if(within<arc){sub=DASHA_LORDS[idx];subIdx=idx;subArc=arc;break}within-=arc}
  var w2=within,subSub=sub;
  for(var j=0;j<9;j++){var idx2=(subIdx+j)%9,arc2=subArc*DASHA_YEARS[idx2]/120;if(w2<arc2){subSub=DASHA_LORDS[idx2];break}w2-=arc2}
  return{sign:sign,signLord:RASHI_LORD[sign],nak:nak,starLord:DASHA_LORDS[starIdx],subLord:sub,subSubLord:subSub};
}
function bkDasha(p,c){
  var birth=birthUtc(p),yearMs=365.25*86400000,startIdx=c.nak%9;
  var elapsed=(c.sid%(40/3))/(40/3),remaining=1-elapsed,periods=[],cursor=birth.getTime();
  for(var i=0;i<9;i++){var idx=(startIdx+i)%9,full=DASHA_YEARS[idx],years=i==0?full*remaining:full,end=cursor+years*yearMs;
    periods.push({lord:DASHA_LORDS[idx],idx:idx,years:years,fullYears:full,start:new Date(cursor),end:new Date(end),theoreticalStart:new Date(cursor-(i==0?full*elapsed*yearMs:0))});cursor=end}
  // extend one cycle for 40-year forward coverage at any age
  var ext=periods.slice(),ec=cursor,ei=9;
  while(ec<birth.getTime()+160*yearMs&&ei<18){var idx2=(startIdx+ei)%9,y2=DASHA_YEARS[idx2],e2=ec+y2*yearMs;
    ext.push({lord:DASHA_LORDS[idx2],idx:idx2,years:y2,fullYears:y2,start:new Date(ec),end:new Date(e2),theoreticalStart:new Date(ec)});ec=e2;ei++}
  function antars(maha){var out=[],cur=maha.theoreticalStart.getTime();
    for(var k=0;k<9;k++){var ix=(maha.idx+k)%9,yr=maha.fullYears*DASHA_YEARS[ix]/120,en=cur+yr*yearMs;
      out.push({lord:DASHA_LORDS[ix],idx:ix,years:yr,start:new Date(cur),end:new Date(en),maha:maha});cur=en}return out}
  function paryas(antar){var out=[],cur=antar.start.getTime();
    for(var k=0;k<9;k++){var ix=(antar.idx+k)%9,yr=antar.years*DASHA_YEARS[ix]/120,en=cur+yr*yearMs;
      out.push({lord:DASHA_LORDS[ix],idx:ix,years:yr,start:new Date(cur),end:new Date(en),antar:antar,maha:antar.maha});cur=en}return out}
  var now=Date.now();
  var current=ext.find(function(x){return now>=x.start.getTime()&&now<x.end.getTime()})||ext[0];
  var curAntars=antars(current);
  var currentAntar=curAntars.find(function(x){return now>=x.start.getTime()&&now<x.end.getTime()})||curAntars[0];
  var horizon=now+40*yearMs,adList=[],pdList=[];
  ext.forEach(function(maha){antars(maha).forEach(function(ad){
    if(ad.end.getTime()>now&&ad.start.getTime()<horizon)adList.push(ad);
    paryas(ad).forEach(function(pd){if(pd.end.getTime()>now&&pd.start.getTime()<horizon)pdList.push(pd)})})});
  adList.sort(function(a,b){return a.start-b.start});pdList.sort(function(a,b){return a.start-b.start});
  return{birth:birth,periods:periods,ext:ext,antars:antars,paryas:paryas,current:current,currentAntar:currentAntar,
    balanceYears:DASHA_YEARS[startIdx]*remaining,balanceLord:DASHA_LORDS[startIdx],ad40:adList,pd40:pdList,yearMs:yearMs};
}
function bkMetrics(p){
  var c=chart(p),natal=jNatal(p,c);window._jNatal=natal;
  var utc=birthUtc(p),coords=c.coords,pa=panchanga(utc,coords),st=bkSunTimes(p,coords);
  var civilDay=new Date(Date.UTC(+p.dob.slice(0,4),+p.dob.slice(5,7)-1,+p.dob.slice(8,10))).getUTCDay();
  var beforeSunrise=st.rise&&utc<st.rise;
  var astroDay=beforeSunrise?(civilDay+6)%7:civilDay;
  var dinamanaMin=(st.rise&&st.set)?(st.set-st.rise)/60000:720;
  var tzOff=bkTzOffsetMin(utc,coords.tz),lmtOff=coords.lon*4-tzOff;
  var JD=utc.getTime()/86400000+2440587.5;
  var sunLon=natal.Sun.lon,moonLon=natal.Moon.lon;
  var yogiPoint=norm360(sunLon+moonLon+93+20/60),yogiNak=Math.floor(yogiPoint/(40/3));
  var avayogiPoint=norm360(yogiPoint+186+40/60),avayogiNak=Math.floor(avayogiPoint/(40/3));
  var karakas=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(function(n){return{n:n,deg:natal[n].lon%30}}).sort(function(a,b){return b.deg-a.deg});
  var dagdha={1:[6,9],2:[8,11],3:[4,9],4:[1,10],5:[2,5],6:[0,4],7:[3,8],8:[2,5],9:[4,7],10:[4,7],11:[8,11],12:[6,9],13:[1,4],14:[2,5,11],15:[]};
  var tithi15=((pa.tithiNum-1)%15)+1;
  // Gulika/Mandi: lagna at Gulika segment start (astrological weekday)
  var gulikaIdx=[6,5,4,3,2,1,0][astroDay],segMs=dinamanaMin*60000/8;
  var gulikaTime=st.rise?new Date(st.rise.getTime()+gulikaIdx*segMs):utc;
  var mandiLon=lagnaLon(gulikaTime,coords.lat,coords.lon);
  // MC sidereal
  var lst=norm360(Astronomy.SiderealTime(utc)*15+coords.lon),eps=23.4393*Math.PI/180;
  var mcTrop=norm360(Math.atan2(Math.tan(lst*Math.PI/180),Math.cos(eps))*180/Math.PI);
  if(Math.abs(((mcTrop-lst+540)%360)-180)>90)mcTrop=norm360(mcTrop+180);
  var mcSid=norm360(mcTrop-c.ayan);
  // Sripati cusps: mids 1=Asc,4=IC,7=Desc,10=MC; trisect arcs
  var mids={1:c.lagnaLon,4:norm360(mcSid+180),7:norm360(c.lagnaLon+180),10:mcSid};
  function arcTo(a,b){return norm360(b-a)}
  mids[2]=norm360(mids[1]+arcTo(mids[1],mids[4])/3);mids[3]=norm360(mids[1]+2*arcTo(mids[1],mids[4])/3);
  mids[5]=norm360(mids[4]+arcTo(mids[4],mids[7])/3);mids[6]=norm360(mids[4]+2*arcTo(mids[4],mids[7])/3);
  mids[8]=norm360(mids[7]+arcTo(mids[7],mids[10])/3);mids[9]=norm360(mids[7]+2*arcTo(mids[7],mids[10])/3);
  mids[11]=norm360(mids[10]+arcTo(mids[10],mids[1])/3);mids[12]=norm360(mids[10]+2*arcTo(mids[10],mids[1])/3);
  var cusps=[];for(var h=1;h<=12;h++){var prev=mids[h==1?12:h-1],next=mids[h==12?1:h+1];
    cusps.push({house:h,mid:mids[h],start:norm360(prev+arcTo(prev,mids[h])/2),end:norm360(mids[h]+arcTo(mids[h],next)/2)})}
  var ashta=jAshtakavarga(c,natal);
  var shad=(typeof shadbala=='function')?shadbala(p,c):{rows:[]};
  var v=bkDasha(p,c);
  var ageYears=Math.max(0,(Date.now()-utc.getTime())/(365.25*86400000));
  return{p:p,c:c,natal:natal,utc:utc,coords:coords,pa:pa,st:st,civilDay:civilDay,astroDay:astroDay,beforeSunrise:!!beforeSunrise,
    dinamanaMin:dinamanaMin,tzOff:tzOff,lmtOff:lmtOff,JD:JD,ahargana:Math.floor(JD-588465.5),
    yogiPoint:yogiPoint,yogiNak:yogiNak,yogiPlanet:DASHA_LORDS[yogiNak%9],dupYogi:RASHI_LORD[Math.floor(yogiPoint/30)],
    avayogiPoint:avayogiPoint,avayogiNak:avayogiNak,avayogiPlanet:DASHA_LORDS[avayogiNak%9],
    karakas:karakas,ak:karakas[0].n,amk:karakas[1].n,karakamsha:bkDivSign(natal[karakas[0].n].lon,9),
    dagdha:dagdha[tithi15]||[],mandiLon:mandiLon,mandiSign:Math.floor(mandiLon/30),gulikaTime:gulikaTime,
    mcSid:mcSid,cusps:cusps,ashta:ashta,shad:shad,v:v,ageYears:ageYears,
    al:bkArudha(c.lagnaRashi,natal[RASHI_LORD[c.lagnaRashi]].rashi),
    a2:bkArudha((c.lagnaRashi+1)%12,natal[RASHI_LORD[(c.lagnaRashi+1)%12]].rashi),
    chandravastha:Math.floor(moonLon/30)+1,chandravela:Math.floor(moonLon/10)+1,chandrakriya:Math.floor(moonLon/6)+1};
}
var BK_WEEKDAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var BK_WEEK_LORD=['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'];
function bkWeekdayName(day){try{return new Date(Date.UTC(2024,0,7+day)).toLocaleDateString((typeof LOCALE!=='undefined'&&LOCALE[lang])||'en-IN',{weekday:'long',timeZone:'UTC'})}catch(e){return BK_WEEKDAY[day]}}
function bkHouseLords(ctx){var out=[];for(var h=1;h<=12;h++){var sign=(ctx.c.lagnaRashi+h-1)%12;out.push({house:h,sign:sign,lord:RASHI_LORD[sign]})}return out}
function bkRuledHouses(ctx,planet){return bkHouseLords(ctx).filter(function(x){return x.lord===planet}).map(function(x){return x.house})}
function bkAspectsOn(ctx,sign){ // planets aspecting a sign (7th + special)
  return J_PLANETS.filter(function(n){var from=ctx.natal[n].rashi,h=((sign-from+12)%12)+1;
    var special={Mars:[4,7,8],Jupiter:[5,7,9],Saturn:[3,7,10],Rahu:[5,7,9],Ketu:[5,7,9]}[n]||[7];
    return special.includes(h)})}
function bkZoomBar(ctx,md,ad){
  var birth=ctx.utc.getTime(),span=90*ctx.v.yearMs,now=Date.now();
  function pct(t){return Math.max(0,Math.min(100,(t-birth)/span*100))}
  var segs=ctx.v.periods.map(function(m){var l=pct(m.start.getTime()),w=Math.max(.6,pct(m.end.getTime())-l);
    return '<div class="bkZoomSeg" style="left:'+l.toFixed(2)+'%;width:'+w.toFixed(2)+'%;background:'+BK_PLANET_COLOR[m.lord]+'" title="'+be(planetName(m.lord))+'"></div>'}).join('');
  var adL=pct(ad.start.getTime()),adW=Math.max(1.2,pct(ad.end.getTime())-adL);
  return '<div class="bkZoom"><div class="bkZoomTop">'+segs
   +'<div class="bkZoomNow" style="left:'+pct(now).toFixed(2)+'%"></div></div>'
   +'<div class="bkZoomLabels"><span>'+bn(new Date(birth).getFullYear())+'</span><span class="bkZoomReport">Report taken on '+bdate(new Date())+'</span><span>'+bn(new Date(birth).getFullYear()+90)+'</span></div>'
   +'<svg class="bkZoomFunnel" viewBox="0 0 100 14" preserveAspectRatio="none"><path d="M'+adL.toFixed(2)+' 0 L'+(adL+adW).toFixed(2)+' 0 L96 14 L4 14 Z" fill="rgba(201,151,56,.28)" stroke="#c99738" stroke-width=".4"/></svg>'
   +'<div class="bkZoomBottom"><div class="bkZoomAd" style="background:'+BK_PLANET_COLOR[ad.lord]+'">'+be(planetName(md.lord))+' › '+be(planetName(ad.lord))+' · '+bdate(ad.start)+' – '+bdate(ad.end)+'</div></div></div>'}
function bkMahaBar(ctx){
  var birth=ctx.utc.getTime(),span=90*ctx.v.yearMs,now=Date.now();
  function pct(t){return Math.max(0,Math.min(100,(t-birth)/span*100))}
  return '<div class="bkZoom"><div class="bkZoomTop bkMahaTop">'+ctx.v.periods.map(function(m){
    var l=pct(m.start.getTime()),w=Math.max(.8,pct(m.end.getTime())-l);
    return '<div class="bkZoomSeg" style="left:'+l.toFixed(2)+'%;width:'+w.toFixed(2)+'%;background:'+BK_PLANET_COLOR[m.lord]+'"><span>'+be(jAbbr(m.lord))+'</span></div>'}).join('')
   +'<div class="bkZoomNow" style="left:'+pct(now).toFixed(2)+'%"></div></div>'
   +'<div class="bkZoomLabels"><span>Birth</span><span class="bkZoomReport">Report taken on '+bdate(new Date())+'</span><span>90 '+bk('years')+'</span></div></div>'}

// ---------- Chapter content ----------
var BK_HOUSE_SIG=['Self, body, personality, vitality and overall life direction','Wealth, speech, family, food and accumulated assets','Courage, siblings, communication, short journeys and skills','Home, mother, property, vehicles, education and inner peace','Children, intelligence, romance, creativity and past merit','Health, debts, enemies, service and daily discipline','Marriage, partnership, business partners and public dealings','Longevity, transformation, inheritance, research and hidden matters','Fortune, father, dharma, higher learning and long journeys','Career, status, authority, karma and public recognition','Gains, income, friends, elder siblings and fulfilled desires','Expenses, foreign lands, spirituality, sleep and liberation'];
var BK_CAREERS=[['defence, sports, surgery, engineering, police, real estate'],['finance, food, beauty, agriculture, luxury goods, counselling'],['media, writing, IT, trade, teaching, analytics'],['care work, hospitality, shipping, real estate, public service'],['leadership, government, education, gold, administration'],['healthcare, accounting, service industries, editing, data'],['law, design, partnership business, diplomacy, fashion'],['research, insurance, mining, occult sciences, transformation work'],['teaching, law, publishing, spirituality, advisory roles'],['management, construction, mining, long-term institutions'],['technology, social causes, aviation, large organisations'],['foreign trade, hospitals, ashrams, film, import-export']];
function bkPlanetPara(ctx,n){
  var x=ctx.natal[n],ruled=bkRuledHouses(ctx,n);
  return planetName(n)+' '+bk('fromLagna')+' '+housePhrase(x.houseLagna)+' ('+rashiName(x.rashi)+', '+bdeg(x.lon)+', '+jDignityName(x.dignity)+(x.retro?', '+bk('retro'):'')+')'
   +(ruled.length?'; '+bk('lord')+': '+ruled.map(function(h){return housePhrase(h)}).join(', '):'')
   +'. '+houseTheme(x.houseLagna)+'.';
}
function bkChapters(ctx){
  var p=ctx.p,c=ctx.c,natal=ctx.natal,pa=ctx.pa,v=ctx.v;
  var chapters=[];
  function add(n,sections){chapters.push({n:n,title:jChapter(n),sections:sections})}
  function sec(h,html){return{h:h,html:html}}
  var place=[p.city,p.state,p.country].filter(Boolean).join(', ');
  var balY=Math.floor(v.balanceYears),balM=Math.floor((v.balanceYears-balY)*12),balD=Math.round((((v.balanceYears-balY)*12)-balM)*30.4375);
  // ---- Chapter 1 ----
  var rows1=[
   [bk('name'),be(p.name)],[bk('gender'),be(jGender(p.gender))],[bk('age'),bn(Math.floor(ctx.ageYears))+' '+bk('years')],
   [bk('dob'),digits(p.dob)],[bk('civilWeekday'),bkWeekdayName(ctx.civilDay)],
   [bk('astroWeekday'),bkWeekdayName(ctx.astroDay)+(ctx.beforeSunrise?' ('+bk('sunrise')+' '+bkLocalTime(ctx.st.rise,ctx.coords.tz)+')':'')],
   [bk('tob'),p.unknownTime?bk('unknown'):digits(p.time||'')],[bk('city'),be(place)],
   ['Latitude / Longitude',digits(ctx.coords.lat.toFixed(4))+'°, '+digits(ctx.coords.lon.toFixed(4))+'°'],
   ['Timezone',be(ctx.coords.tz)+' (UTC'+(ctx.tzOff>=0?'+':'')+digits((ctx.tzOff/60).toFixed(2))+')'],
   [bk('sunrise'),ctx.st.rise?bkLocalTime(ctx.st.rise,ctx.coords.tz):'—'],[bk('sunset'),ctx.st.set?bkLocalTime(ctx.st.set,ctx.coords.tz):'—'],
   [bk('dinamana'),bn(Math.floor(ctx.dinamanaMin/60))+' '+bk('hours')+' '+bn(Math.round(ctx.dinamanaMin%60))+' min · '+digits((ctx.dinamanaMin/24).toFixed(2))+' Nazhika'],
   [bk('lmt'),(ctx.lmtOff>=0?'+':'')+digits(ctx.lmtOff.toFixed(1))+' min'],
   [bk('kali'),bn(ctx.ahargana)],['Julian Day',digits(ctx.JD.toFixed(2))],
   [bk('ayanamsha'),'Chitrapaksha Lahiri '+digits(c.ayan.toFixed(4))+'°'],
   [bk('lagna'),rashiName(c.lagnaRashi)+' '+bdeg(c.lagnaLon)+' · '+nakName(c.lagnaNak)+' '+bk('pada')+' '+bn(c.lagnaPada)],
   [bk('moonSign')+' (Janma Rashi)',rashiName(c.rashi)+' '+bdeg(c.sid)],
   [bk('sunSign'),rashiName(natal.Sun.rashi)+' '+bdeg(natal.Sun.lon)],
   [bk('nakshatra'),nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada)+' · '+bk('lord')+': '+planetName(DASHA_LORDS[c.nak%9])],
   [bk('tithi'),pa.tithi+' ('+bn(pa.tithiNum)+'/30)'],[bk('yoga'),pa.yoga],[bk('karana'),pa.karana],
   ['Chandravastha',bn(ctx.chandravastha)+' / 12'],['Chandravela',bn(ctx.chandravela)+' / 36'],['Chandrakriya',bn(ctx.chandrakriya)+' / 60'],
   ['Dagdha Rashi',ctx.dagdha.length?ctx.dagdha.map(function(s){return rashiName(s)}).join(', '):'—'],
   ['Yogi Point',bdeg(ctx.yogiPoint)+' '+rashiName(Math.floor(ctx.yogiPoint/30))+' · '+nakName(ctx.yogiNak)],
   ['Yogi Planet',planetName(ctx.yogiPlanet)],['Duplicate Yogi',planetName(ctx.dupYogi)],
   ['Avayogi',planetName(ctx.avayogiPlanet)+' · '+nakName(ctx.avayogiNak)],
   ['Atmakaraka (AK)',planetName(ctx.ak)+' '+digits((natal[ctx.ak].lon%30).toFixed(2))+'°'],
   ['Amatyakaraka (AmK)',planetName(ctx.amk)],['Karakamsha',rashiName(ctx.karakamsha)],
   ['Lagna Arudha (AL)',rashiName(ctx.al)],['Dhana Arudha (A2)',rashiName(ctx.a2)],
   ['Mandi / Gulika',rashiName(ctx.mandiSign)+' '+bdeg(ctx.mandiLon)+' · Gulika '+bkLocalTime(ctx.gulikaTime,ctx.coords.tz)],
   [bk('balance'),planetName(v.balanceLord)+' '+bn(balY)+' '+bk('years')+', '+bn(balM)+' '+bk('months')+', '+bn(balD)+' '+bk('days')],
   [bk('current')+' '+bk('mahadasha'),planetName(v.current.lord)+' / '+planetName(v.currentAntar.lord)+' ('+bdate(v.currentAntar.start)+' – '+bdate(v.currentAntar.end)+')']
  ];
  add(1,[sec(bk('snapshot'),bkv(rows1.slice(0,14))),
         sec(bk('ayanamsha')+' · Panchanga',bkv(rows1.slice(14,27))),
         sec('Yogi · Karaka · Arudha',bkv(rows1.slice(27))),
         sec(bk('astroWeekday'),'<p>'+bkWeekdayName(ctx.astroDay)+' · '+bk('lord')+': '+planetName(BK_WEEK_LORD[ctx.astroDay])+'. '+(ctx.beforeSunrise?bk('tob')+' &lt; '+bk('sunrise')+' → '+bkWeekdayName(ctx.astroDay)+'.':'')+'</p>')]);
  // ---- Chapter 2 ----
  var nakLord=DASHA_LORDS[c.nak%9];
  var ch2=[
   sec(bk('astroWeekday'),'<p>'+bkWeekdayName(ctx.astroDay)+' — '+planetName(BK_WEEK_LORD[ctx.astroDay])+'. '+bkPlanetPara(ctx,BK_WEEK_LORD[ctx.astroDay])+'</p><p>'+houseTheme(natal[BK_WEEK_LORD[ctx.astroDay]].houseLagna)+'.</p>'),
   sec(bk('nakshatra')+': '+nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada),'<p>'+nakName(c.nak)+' · '+bk('lord')+' '+planetName(nakLord)+' · '+rashiName(c.rashi)+'. '+bkPlanetPara(ctx,nakLord)+'</p><p>'+houseTheme(natal.Moon.houseLagna)+'.</p><p>'+jRemedy(nakLord)+'</p>'),
   sec(bk('tithi')+': '+pa.tithi,'<p>'+pa.tithi+' ('+bn(pa.tithiNum)+'/30). '+(pa.tithiNum<=15?'Shukla Paksha':'Krishna Paksha')+'. '+bkPlanetPara(ctx,'Moon')+'</p>'),
   sec(bk('karana')+': '+pa.karana,'<p>'+pa.karana+'. '+houseTheme(natal.Moon.houseLagna)+'.</p>'),
   sec(bk('yoga')+': '+pa.yoga,'<p>'+pa.yoga+'. '+bkPlanetPara(ctx,'Sun')+'</p>'),
   sec('D1 · D9','<div class="bkCharts">'+lotusChart('D1 '+bk('lagna'),function(n){return natal[n].rashi},c.lagnaRashi,[nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada),digits(p.dob)+' · '+(p.unknownTime?'12:00':digits(p.time||'')),digits(ctx.coords.lat.toFixed(2))+'°, '+digits(ctx.coords.lon.toFixed(2))+'°'],ctx.mandiSign)
     +lotusChart('D9 Navamsha',function(n){return natal[n].nav},bkDivSign(c.lagnaLon,9),[rashiName(bkDivSign(c.lagnaLon,9)),nakName(c.nak),digits(p.dob)],null)+'</div>'
     +'<p>'+bk('balance')+': '+planetName(v.balanceLord)+' '+bn(balY)+' '+bk('years')+', '+bn(balM)+' '+bk('months')+', '+bn(balD)+' '+bk('days')+'.</p>')
  ];
  add(2,ch2);
  // ---- Chapter 3: 12 houses ----
  var ch3=bkHouseLords(ctx).map(function(hl){
    var occ=J_PLANETS.filter(function(n){return natal[n].houseLagna===hl.house});
    var asp=bkAspectsOn(ctx,hl.sign);
    var html='<p><b>'+housePhrase(hl.house)+' · '+rashiName(hl.sign)+'</b> — '+BK_HOUSE_SIG[hl.house-1]+'.</p>'
     +'<p>'+bk('lord')+': '+bkPlanetPara(ctx,hl.lord)+'</p>'
     +'<p>'+(occ.length?occ.map(function(n){return bkPlanetPara(ctx,n)}).join('<br>'):'—')+'</p>'
     +'<p>Drishti: '+(asp.length?asp.map(function(n){return planetName(n)}).join(', '):'—')+'.</p>'
     +'<p>'+houseTheme(hl.house)+'. Sarvashtakavarga: '+bn(ctx.ashta.sarva[hl.sign])+' bindus.</p>';
    if(hl.house==10){
      var fromSun=((hl.sign-natal.Sun.rashi+12)%12)+1,fromMoon=((hl.sign-c.rashi+12)%12)+1;
      html+='<p><b>BPHS / Phaladeepika:</b> 10th '+bk('lord')+' '+planetName(hl.lord)+' '+housePhrase(natal[hl.lord].houseLagna)+'. '+rashiName(hl.sign)+': '+BK_CAREERS[hl.sign][0]+'.</p>'
       +'<p>10th '+bk('fromMoon')+': '+housePhrase(fromMoon)+' · Sun: '+housePhrase(fromSun)+' · '+nakName(c.nak)+': '+BK_CAREERS[c.rashi][0]+'.</p>';
    }
    if(hl.house==1)html+='<p>Drekkana: '+rashiName(bkDivSign(c.lagnaLon,3))+' · '+bk('lagna')+' '+bdeg(c.lagnaLon)+'.</p>';
    return sec(housePhrase(hl.house)+' — '+rashiName(hl.sign),html);
  });
  add(3,ch3);
  // ---- Chapter 4: favourable ----
  var fav=(typeof jFavourable=='function')?jFavourable(p,c,v,natal):[];
  var areaKeys=['career','marriage','business','houseArea'];
  var ch4=fav.map(function(area,i){
    var cards=area.top.map(function(x){
      var rating=x.score>=6?bk('excellent'):x.score>=4?bk('favourable'):bk('lessFav');
      return '<div class="bkCard pdf-card"><div class="bkCardHead">'+planetEmblem(x.antar.lord,36)+'<b>'+rating+'</b></div>'
       +'<p>'+planetName(x.maha.lord)+' › '+planetName(x.antar.lord)+'<br>'+bdate(x.start)+' – '+bdate(x.end)+'<br>'+bk('age')+': '+bage(ctx.utc,x.start)+' – '+bage(ctx.utc,x.end)+'<br>'+bk('duration')+': '+bdur(x.start,x.end)+'</p></div>'}).join('');
    var tbl=btable(area.top.map(function(x){return [planetName(x.maha.lord)+' / '+planetName(x.antar.lord),bdate(x.start),bdate(x.end),bage(ctx.utc,x.start),bn(x.score)]}),
      [bk('mahadasha')+' / '+bk('antardasha'),bk('start'),bk('end'),bk('age'),'Score']);
    var extra='';
    if(i==1){ // Jupiter transit marriage timing: Jupiter in 7/2/11 from Moon next 12y scan yearly
      var rows=[];for(var yr=0;yr<12;yr++){var d=new Date(Date.now()+yr*365.25*86400000);var jl=sidLon('Jupiter',d),js=Math.floor(jl/30),jh=((js-c.rashi+12)%12)+1;
        rows.push([bn(d.getFullYear()),rashiName(js),housePhrase(jh),[7,2,11].includes(jh)?bk('favourable'):'—'])}
      extra='<h4>Jupiter Transit · '+bk('marriage')+'</h4>'+btable(rows,['Year','Jupiter',bk('fromMoon'),bk('strength')]);
    }
    return sec(bk(areaKeys[i])+' ('+bn(area.minAge)+'–'+bn(area.maxAge)+')','<div class="bkCards">'+cards+'</div>'+tbl+extra);
  });
  add(4,ch4);
  // ---- Chapter 5: 40y MD/AD ----
  function dashaPara(ctx,md,ad){
    var benefic=['Jupiter','Venus','Mercury','Moon'].includes(ad.lord);
    var afflict=[6,8,12].includes(natal[ad.lord].houseLagna);
    return '<p>'+bkPlanetPara(ctx,md.lord)+'</p><p>'+bkPlanetPara(ctx,ad.lord)+'</p>'
     +'<p>Saptavarga: D1 '+rashiName(natal[ad.lord].rashi)+' · D9 '+rashiName(natal[ad.lord].nav)+' · D10 '+rashiName(bkDivSign(natal[ad.lord].lon,10))+' · '+(afflict?'6/8/12':'kendra/trikona/upachaya')+' · '+(benefic?bk('favourable'):bk('lessFav'))+'.</p>'
     +'<p>'+houseTheme(natal[ad.lord].houseLagna)+'. '+jRemedy(ad.lord)+'</p>';
  }
  var ch5=[sec(bk('mahadasha')+' 90 '+bk('years'),bkMahaBar(ctx)+btable(v.periods.map(function(m){return [planetName(m.lord),bdate(m.start),bdate(m.end),bage(ctx.utc,m.start)+' – '+bage(ctx.utc,m.end)]}),[bk('mahadasha'),bk('start'),bk('end'),bk('age')]))];
  v.ad40.forEach(function(ad){
    ch5.push(sec(planetName(ad.maha.lord)+' › '+planetName(ad.lord)+' · '+bdate(ad.start)+' – '+bdate(ad.end),
      '<div class="bkCard pdf-dasha-card"><div class="bkCardHead">'+planetEmblem(ad.maha.lord,40)+'<span>›</span>'+planetEmblem(ad.lord,40)
      +'<div><b>'+planetName(ad.maha.lord)+' '+bk('mahadasha')+' › '+planetName(ad.lord)+' '+bk('antardasha')+'</b><br>'+bdate(ad.start)+' – '+bdate(ad.end)+' · '+bk('age')+' '+bage(ctx.utc,ad.start)+' – '+bage(ctx.utc,ad.end)+' · '+bdur(ad.start,ad.end)+'</div></div>'
      +bkZoomBar(ctx,ad.maha,ad)+dashaPara(ctx,ad.maha,ad)+'</div>'));
  });
  ch5.push(sec(bk('antardasha')+' Reference',btable(v.ad40.map(function(ad){return [planetName(ad.maha.lord),planetName(ad.lord),bdate(ad.start),bdate(ad.end),bage(ctx.utc,ad.start)]}),[bk('mahadasha'),bk('antardasha'),bk('start'),bk('end'),bk('age')])));
  add(5,ch5);
  // ---- Chapter 6: 40y Paryantara ----
  var sadeNow=(typeof sadeSatiData=='function')?sadeSatiData(p):null;
  var ch6=v.pd40.map(function(pd){
    var pred=(typeof jParyantaraPrediction=='function')?jParyantaraPrediction(c,natal,pd.maha.lord,pd.antar.lord,pd.lord):'';
    var extra='<p>'+bk('career')+': '+houseTheme(natal[pd.lord].houseLagna)+'. '+bk('marriage')+' / Family: '+houseTheme(natal[pd.antar.lord].houseLagna)+'.</p>'
     +'<p>Finance: '+houseTheme(natal[pd.maha.lord].houseLagna)+'. Health: '+houseTheme(6)+'; '+jRemedy(pd.lord)+'</p>'
     +(sadeNow&&[1,2,12].includes(sadeNow.house)?'<p>Sade Sati: Saturn '+housePhrase(sadeNow.house)+' '+bk('fromMoon')+'.</p>':'');
    return sec(planetName(pd.maha.lord)+' › '+planetName(pd.antar.lord)+' › '+planetName(pd.lord)+' · '+bdate(pd.start)+' – '+bdate(pd.end),
     '<div class="bkCard bkPdCard pdf-dasha-card"><div class="bkPdGrid"><div class="bkPdSide">'+planetEmblem(pd.maha.lord,34)+'<span>›</span>'+planetEmblem(pd.antar.lord,34)+'<span>›</span>'+planetEmblem(pd.lord,34)
     +'<div><b>'+planetName(pd.maha.lord)+' › '+planetName(pd.antar.lord)+' › '+planetName(pd.lord)+'</b><br>'+bdate(pd.start)+' – '+bdate(pd.end)+'<br>'+bk('age')+': '+bage(ctx.utc,pd.start)+' – '+bage(ctx.utc,pd.end)+'<br>'+bk('duration')+': '+bdur(pd.start,pd.end)+'</div></div>'
     +'<div><p>'+be(pred)+'</p>'+extra+'</div></div></div>');
  });
  add(6,ch6);
  // ---- Chapter 7: doshas ----
  var doshas=(typeof jDoshas=='function')?jDoshas(p,c,natal,transits(new Date(),c.rashi)):[];
  var venusMars=((natal.Mars.rashi-natal.Venus.rashi+12)%12)+1;
  var ch7=doshas.map(function(d){return sec(d.name+' — '+(d.present?bk('present'):bk('notPresent')),
    '<p>'+be(d.detail)+'</p><p>Mars '+bk('fromMoon')+' '+housePhrase(((natal.Mars.rashi-c.rashi+12)%12)+1)+' · '+bk('fromLagna')+' '+housePhrase(natal.Mars.houseLagna)+' · Venus: '+housePhrase(venusMars)+'.</p><p><b>'+bk('remedy')+':</b> '+be(d.remedy)+'</p>')});
  if(sadeNow)ch7.push(sec('Sade Sati · Dhaiya',btable(sadeNow.phases.map(function(ph){return [bn(ph.n),rashiName(ph.sign),ph.start?bdate(ph.start):'—',ph.end?bdate(ph.end):'—']}),['Phase','Saturn',bk('start'),bk('end')])
    +'<p>Saturn '+housePhrase(sadeNow.house)+' '+bk('fromMoon')+'. '+jRemedy('Saturn')+'</p>'));
  add(7,ch7);
  // ---- Chapter 8: nakshatra remedies ----
  var NAK_DEITY=['Ashwini Kumaras','Yama','Agni','Brahma','Soma','Rudra','Aditi','Brihaspati','Naga','Pitris','Bhaga','Aryaman','Savitr','Vishvakarma','Vayu','Indra-Agni','Mitra','Indra','Nirrti','Apas','Vishvedevas','Vishnu','Vasus','Varuna','Aja Ekapada','Ahirbudhnya','Pushan'];
  var NAK_TREE=['Kuchla','Amla','Fig','Jamun','Khair','Shisham','Bamboo','Peepal','Nagkesar','Banyan','Palash','Pakad','Arjun','Bael','Arjun','Nagkesar','Bakula','Sal','Sarja','Cane','Jackfruit','Milkweed','Shami','Kadamba','Mango','Neem','Mahua'];
  var fastDay=['Tuesday','Friday','Sunday','Monday','Wednesday','Saturday','Thursday'][BK_WEEK_LORD.indexOf(nakLord)%7]||'Monday';
  add(8,[sec(nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada),bkv([
    [bk('nakshatra'),nakName(c.nak)+' '+bk('pada')+' '+bn(c.pada)],[bk('lord'),planetName(nakLord)],
    ['Presiding Deity',NAK_DEITY[c.nak]],['Mantra','Om '+planetName(nakLord)+'aya Namah · '+bn(108)+' / '+bn(1008)+' japa'],
    ['Yantra',nakName(c.nak)+' Yantra'],['Pooja','Monday / '+fastDay+' · '+NAK_DEITY[c.nak]],
    ['Stotra',nakName(c.nak)+' Stotra · Navagraha Stotra'],['Fasting Day',fastDay],
    ['Dress Colour',['Red','White','Saffron','Cream','Green','Gold','Pink','Blue','Purple'][c.nak%9]],
    ['Sacred Tree',NAK_TREE[c.nak]],['Charity',jRemedy(nakLord)],['Auspicious Day',fastDay],
    [bk('remedy'),jRemedy(nakLord)]])+'<p>'+bkPlanetPara(ctx,nakLord)+'</p>')]);
  // ---- Chapter 9: challenging dashas ----
  var challenging=v.ad40.filter(function(ad){return ['Saturn','Rahu','Ketu','Mars'].includes(ad.lord)||[6,8,12].includes(natal[ad.lord].houseLagna)});
  add(9,challenging.length?challenging.map(function(ad){return sec(planetName(ad.maha.lord)+' › '+planetName(ad.lord)+' · '+bdate(ad.start)+' – '+bdate(ad.end),
    '<div class="bkCard pdf-card"><div class="bkCardHead">'+planetEmblem(ad.lord,38)+'<b>'+planetName(ad.lord)+'</b></div><p>'+bkPlanetPara(ctx,ad.lord)+'</p>'
    +bkv([['Mantra','Om '+planetName(ad.lord)+'aya Namah · '+bn(108)],['Fasting',['Saturday','Saturday','Tuesday','Tuesday'][['Saturn','Rahu','Ketu','Mars'].indexOf(ad.lord)]||fastDay],['Charity',jRemedy(ad.lord)],['Dress Colour',['Blue','Smoky','Brown','Red'][['Saturn','Rahu','Ketu','Mars'].indexOf(ad.lord)]||'White']])+'</div>')})
    :[sec(bk('favourable'),'<p>—</p>')]);
  // ---- Chapter 10: yogas ----
  var yogas=(typeof jYogas=='function')?jYogas(c,natal):[];
  // extra detectors
  function H(n){return natal[n].houseLagna} function S(n){return natal[n].rashi}
  var extraY=[];
  var moonNeigh=J_PLANETS.filter(function(n){return !['Moon','Sun','Rahu','Ketu'].includes(n)});
  if(moonNeigh.some(function(n){return ((S(n)-c.rashi+12)%12)+1==2}))extraY.push(['Sunapha Yoga','Planet in 2nd from Moon — self-earned wealth and steady growth.']);
  if(moonNeigh.some(function(n){return ((S(n)-c.rashi+12)%12)+1==12}))extraY.push(['Anapha Yoga','Planet in 12th from Moon — dignity, comfort and spiritual inclination.']);
  if(J_PLANETS.some(function(n){return n!='Sun'&&((S(n)-S('Sun')+12)%12)+1==2}))extraY.push(['Vesi Yoga','Planet in 2nd from Sun — balanced speech and conduct.']);
  if(J_PLANETS.some(function(n){return n!='Sun'&&((S(n)-S('Sun')+12)%12)+1==12}))extraY.push(['Vasi Yoga','Planet in 12th from Sun — skill and resourcefulness.']);
  if(J_PLANETS.some(function(n){return n!='Sun'&&((S(n)-S('Sun')+12)%12)+1==2})&&J_PLANETS.some(function(n){return n!='Sun'&&((S(n)-S('Sun')+12)%12)+1==12}))extraY.push(['Ubhayachari Yoga','Planets on both sides of Sun — authority and recognition.']);
  J_PLANETS.forEach(function(n){if(natal[n].nav===natal[n].rashi)extraY.push(['Vargottama — '+planetName(n),planetName(n)+' same sign D1/D9 ('+rashiName(natal[n].rashi)+') — strengthened results.']);
    if(typeof neechaBhanga=='function'&&neechaBhanga(n,p,c,natal))extraY.push(['Neecha Bhanga — '+planetName(n),neechaBhanga(n,p,c,natal).join('; ')])});
  var allY=yogas.concat(extraY).filter(function(y,i,a){return a.findIndex(function(z){return z[0]==y[0]})==i});
  add(10,[sec('Yogas ('+bn(allY.length)+')',allY.length?allY.map(function(y){return '<div class="bkCard pdf-card"><h4>'+be(y[0])+'</h4><p>'+be(y[1])+'</p></div>'}).join(''):'<p>0 — Not Present in Your Jataka</p>')]);
  // ---- Chapter 11: ashtakavarga ----
  var ch11=['Moon','Sun','Mercury','Venus','Mars','Jupiter','Saturn'].map(function(n){
    var arr=ctx.ashta.bhinna[n],tot=arr.reduce(function(a,b){return a+b},0);
    return sec(planetName(n)+' Bhinnashtakavarga · '+bn(tot),btable([arr.map(function(x){return bn(x)})],Array.from({length:12},function(_,i){return be(rashiName(i).split(' ')[0])}))
     +'<p>'+bkPlanetPara(ctx,n)+' '+bn(tot)+' bindus.</p>')});
  ch11.push(sec('Sarvashtakavarga · '+bn(ctx.ashta.sarva.reduce(function(a,b){return a+b},0))+' / 337',
    btable([ctx.ashta.sarva.map(function(x){return bn(x)})],Array.from({length:12},function(_,i){return be(rashiName(i).split(' ')[0])}))
    +btable(bkHouseLords(ctx).map(function(hl){return [housePhrase(hl.house),rashiName(hl.sign),bn(ctx.ashta.sarva[hl.sign]),houseTheme(hl.house)]}),[bk('house'),bk('sign'),'Bindus','Theme'])));
  add(11,ch11);
  // ---- Chapter 12: transits ----
  var nowTr=transits(new Date(),c.rashi);
  function transitSec(n){
    var x=nowTr[n],rows=[];
    for(var yr=0;yr<6;yr++){var d=new Date(Date.now()+yr*365.25*86400000);var lon=sidLon(n,d),sg=Math.floor(lon/30);
      rows.push([bn(d.getFullYear()),rashiName(sg),housePhrase(((sg-c.rashi+12)%12)+1),housePhrase(((sg-c.lagnaRashi+12)%12)+1)])}
    return sec(planetName(n)+' Gochara','<p>'+planetName(n)+' '+rashiName(x.rashi)+' '+bdeg(x.lon)+' · '+housePhrase(x.house)+' '+bk('fromMoon')+' · '+housePhrase(((x.rashi-c.lagnaRashi+12)%12)+1)+' '+bk('fromLagna')+'.</p>'
     +btable(rows,['Year',bk('sign'),bk('fromMoon'),bk('fromLagna')])+'<p>'+jRemedy(n)+'</p>');
  }
  var tara=((nowTr.Moon.nak-c.nak+27)%9)+1;
  add(12,[transitSec('Sun'),transitSec('Jupiter'),transitSec('Saturn'),
    sec('Moon · Tara Bala','<p>Moon '+rashiName(nowTr.Moon.rashi)+' · '+nakName(nowTr.Moon.nak)+' · Tara '+bn(tara)+' / 9 · Chandra Bala '+housePhrase(nowTr.Moon.house)+'.</p>')]);
  // ---- Chapter 13: technical ----
  function lonRows(sayana){return J_PLANETS.concat(['Lagna']).map(function(n){
    var lon=n=='Lagna'?c.lagnaLon:natal[n].lon;if(sayana)lon=norm360(lon+c.ayan);
    var x=n=='Lagna'?null:natal[n];
    return [n=='Lagna'?bk('lagna'):planetName(n)+(x&&x.retro?' ℞':''),rashiName(Math.floor(lon/30)),bdeg(lon),digits(lon.toFixed(4))+'°',
      nakName(Math.floor(norm360(lon)/(40/3)))+' '+bn(Math.floor((norm360(lon)%(40/3))/(10/3))+1),
      x?housePhrase(x.houseLagna):housePhrase(1),x?jDignityName(x.dignity):'—']})}
  var shadRows=(ctx.shad.rows||[]).map(function(r){return [planetName(r.name),bn(r.parts.sthana),bn(r.parts.dig),bn(r.parts.kala),bn(r.parts.cheshta),bn(r.parts.nais),bn(r.parts.drik),bn(r.virupa),digits(r.rupa.toFixed(2)),digits(r.req.toFixed(2)),bn(r.pct)+'%']});
  var ishtaRows=(ctx.shad.rows||[]).map(function(r){var uccha=r.parts.sthana,cheshta=r.parts.cheshta;
    var ishta=Math.sqrt(Math.max(0,uccha*cheshta)),kashta=Math.sqrt(Math.max(0,(60-uccha)*(60-cheshta)));
    return [planetName(r.name),digits(ishta.toFixed(2)),digits(kashta.toFixed(2))]});
  var bhavaRows=bkHouseLords(ctx).map(function(hl){var lordRow=(ctx.shad.rows||[]).find(function(r){return r.name===hl.lord});
    var bala=(lordRow?lordRow.rupa:5)+ctx.ashta.sarva[hl.sign]/10;
    return [housePhrase(hl.house),rashiName(hl.sign),planetName(hl.lord),digits(bala.toFixed(2))]});
  var ch13=[
   sec('Western (Sayana) Longitudes',btable(lonRows(true),[bk('planet'),bk('sign'),bk('degree'),'Longitude',bk('nakshatra'),bk('house'),bk('dignity')])),
   sec('Vedic (Nirayana / Chitrapaksha) Longitudes',btable(lonRows(false),[bk('planet'),bk('sign'),bk('degree'),'Longitude',bk('nakshatra'),bk('house'),bk('dignity')])
     +'<div class="bkCharts">'+lotusChart('D1',function(n){return natal[n].rashi},c.lagnaRashi,[nakName(c.nak),digits(p.dob)],ctx.mandiSign)+lotusChart('D9',function(n){return natal[n].nav},bkDivSign(c.lagnaLon,9),[rashiName(bkDivSign(c.lagnaLon,9))],null)+'</div>'),
   sec('Bhava Chalit · Sripati Cusps',btable(ctx.cusps.map(function(cu){return [housePhrase(cu.house),rashiName(Math.floor(cu.start/30))+' '+bdeg(cu.start),rashiName(Math.floor(cu.mid/30))+' '+bdeg(cu.mid),rashiName(Math.floor(cu.end/30))+' '+bdeg(cu.end)]}),[bk('house'),bk('start'),'Mid',bk('end')])),
   sec(bk('paryantara')+' Master Table (40 '+bk('years')+')',btable(v.pd40.map(function(pd){return [planetName(pd.maha.lord),planetName(pd.antar.lord),planetName(pd.lord),bdate(pd.start),bdate(pd.end),bage(ctx.utc,pd.start)]}),[bk('mahadasha'),bk('antardasha'),bk('paryantara'),bk('start'),bk('end'),bk('age')])),
   sec('Shodashvarga D1–D60',btable(J_PLANETS.concat(['Lagna']).map(function(n){var lon=n=='Lagna'?c.lagnaLon:natal[n].lon;
     return [n=='Lagna'?bk('lagna'):planetName(n)].concat(BK_DIVS.map(function(d){return be(rashiName(bkDivSign(lon,d[0])).split(' ')[0])}))}),
     [bk('planet')].concat(BK_DIVS.map(function(d){return 'D'+bn(d[0])})),'bkWide')),
   sec('Ashtakavarga (337)',btable(['Sun','Moon','Mars','Mercury','Jupiter','Venus','Saturn'].map(function(n){
     return [planetName(n)].concat(ctx.ashta.bhinna[n].map(function(x){return bn(x)})).concat([bn(ctx.ashta.bhinna[n].reduce(function(a,b){return a+b},0))])})
     .concat([['Sarva'].concat(ctx.ashta.sarva.map(function(x){return bn(x)})).concat([bn(337)])]),
     [bk('planet')].concat(Array.from({length:12},function(_,i){return be(rashiName(i).split(' ')[0])})).concat([bk('total')]),'bkWide')),
   sec('Shadbala',btable(shadRows,[bk('planet'),'Sthana','Dig','Kala','Cheshta','Naisargika','Drik','Virupa','Rupa','Required','%'])),
   sec('Ishta / Kashta Phala',btable(ishtaRows,[bk('planet'),'Ishta','Kashta'])),
   sec('Bhava Bala',btable(bhavaRows,[bk('house'),bk('sign'),bk('lord'),'Bala (Rupa)'])),
   sec('Moudhya · Graha Yuddha',(typeof combustionWarHTML=='function')?combustionWarHTML(p,natal):''),
   sec('KP Star / Sub / Sub-Sub Lord',btable(J_PLANETS.concat(['Lagna']).map(function(n){var lon=n=='Lagna'?c.lagnaLon:natal[n].lon,k=bkKp(lon);
     return [n=='Lagna'?bk('lagna'):planetName(n),rashiName(k.sign)+' '+bdeg(lon),planetName(k.signLord),nakName(k.nak),planetName(k.starLord),planetName(k.subLord),planetName(k.subSubLord)]}),
     [bk('planet'),bk('sign'),'Sign Lord',bk('nakshatra'),'Star Lord','Sub Lord','Sub-Sub Lord'])
     +btable(Array.from({length:12},function(_,i){var lon=ctx.cusps[i].mid,k=bkKp(lon);
       return [bk('house')+' '+bn(i+1),rashiName(k.sign)+' '+bdeg(lon),planetName(k.signLord),planetName(k.starLord),planetName(k.subLord),planetName(k.subSubLord)]}),
       [bk('house'),bk('sign'),'Sign Lord','Star Lord','Sub Lord','Sub-Sub Lord']))
  ];
  // Yogini / Chara summary in ch13
  try{var yog=yoginiDasha(p,c),cha=charaDasha(p,c,natal);
   ch13.push(sec('Yogini · Jaimini Chara','<p>Yogini: '+be(yog.current.name)+' ('+planetName(yog.current.lord)+') / '+be(yog.currentAntar.name)+' · '+bdate(yog.current.start)+' – '+bdate(yog.current.end)+'</p>'
    +btable(yog.periods.slice(0,8).map(function(x){return [be(x.name)+' ('+planetName(x.lord)+')',bdate(x.start),bdate(x.end)]}),['Yogini',bk('start'),bk('end')])
    +'<p>Chara: '+rashiName(cha.current.sign)+' · '+bdate(cha.current.start)+' – '+bdate(cha.current.end)+'</p>'
    +btable(cha.periods.map(function(x){return [rashiName(x.sign),bn(x.years),bdate(x.start),bdate(x.end)]}),[bk('sign'),bk('years'),bk('start'),bk('end')])));}catch(e){}
  add(13,ch13);
  return chapters;
}

// ---------- Book HTML (vector print) ----------
