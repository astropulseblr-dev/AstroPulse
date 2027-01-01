// AstroPulse Smart Greeting Pop-up: 5 templates, Cosmic Obsidian & Liquid
// Gold, 1-tap Save to Device (PNG, device-only) & Share, unique-ID seen list,
// broadcast > birthday > festival/special > first-time > daily priority, Owner manager.
// No user greetings section/history anywhere: dismissed = gone.
(function(){
'use strict';
// Index: 0 dailyHead 1 dailyMsg 2 luckyColour 3 shubhaReady 4 exploreToday
// 5 firstHead 6 firstSub 7 hl1 8 hl2 9 hl3 10 getStarted 11 deepHead
// 12 deepSub 13 deepMsg 14 deepPill 15 deepCta 16 ugadiHead 17 ugadiSub
// 18 ugadiMsg 19 ugadiPill 20 ugadiCta 21 bdayHead 22 bdaySub 23 bdayMsg
// 24 bdayPill 25 bdayCta 26 save 27 share 28 savedToast 29 manager
var L=window.AP_GREET_L||{en:["Namaste, Welcome Back!","May today bring clarity, peace, and auspicious energy to your path.","Lucky Colour","Shubha Muhurta Ready","Explore Today's Horoscope →","Welcome to AstroPulse","Your Personal Vedic & Global Astrology Companion","100% Exact Lahiri Jataka & PDF Book","Live Daily Panchanga & Horoscope","Ask-Anything AI Astrologer in 20+ Languages","Get Started →","Shubha Deepavali!","Festival of Divine Lights","May Goddess Lakshmi and Lord Ganesha bless your home with eternal prosperity, wisdom, joy, and divine inner light.","🪔 Deepavali Muhurtha: Lakshmi Puja Timings Active","Explore Deepavali Muhurtha & Horoscopes →","Shubha Ugadi!","Sacred Hindu New Year Blessings","May this auspicious new year bring new beginnings, abundance, peace, and divine planetary harmony to your path.","🌿 Ugadi Panchanga: New Year Samvatsara Readings Ready","Check New Year Planetary Transits →","Happy Birthday","Janmadina Shubhashayagalu · Birthday Blessings","May your Janma Nakshatra and planetary rulers bless you with longevity, vibrant health, prosperity, and divine protection in the year ahead.","✨ Birthday Special: View Your Solar Return & Transit","View Birthday Transit & Remedies →","💾 Save to Device","📤 Share","Saved to your device","Greeting Pop-up Manager"]};
function tx(i){var a=L[(typeof lang!=='undefined'?lang:'en')]||L.en;return a[i]||L.en[i]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function dig(s){return typeof digits=='function'?digits(s):String(s)}
var FOOTER='AstroPulse · Bangalore, India · astropulseblr.vercel.app · astropulseblr@gmail.com';
// Festival generic strings: [message,pill,cta]
var F={
en:["May this auspicious festival fill your home with divine blessings, prosperity, peace and joy.","✨ Festival Muhurtha & Panchanga Readings Ready","Explore Festival Muhurtha →"],
hi:["यह शुभ त्योहार आपके घर को दिव्य आशीर्वाद, समृद्धि, शांति और आनंद से भर दे।","✨ त्योहार मुहूर्त और पंचांग फल तैयार","त्योहार मुहूर्त देखें →"],
kn:["ಈ ಶುಭ ಹಬ್ಬ ನಿಮ್ಮ ಮನೆಗೆ ದಿವ್ಯ ಆಶೀರ್ವಾದ, ಸಮೃದ್ಧಿ, ಶಾಂತಿ ಮತ್ತು ಸಂತೋಷ ತರಲಿ.","✨ ಹಬ್ಬದ ಮುಹೂರ್ತ ಮತ್ತು ಪಂಚಾಂಗ ಫಲ ಸಿದ್ಧ","ಹಬ್ಬದ ಮುಹೂರ್ತ ನೋಡಿ →"],
te:["ఈ శుభ పండుగ మీ ఇంటికి దివ్య ఆశీర్వాదాలు, సంపద, శాంతి మరియు ఆనందం తేవాలి.","✨ పండుగ ముహూర్తం మరియు పంచాంగ ఫలాలు సిద్ధం","పండుగ ముహూర్తం చూడండి →"],
ta:["இந்த மங்கள திருவிழா உங்கள் வீட்டில் தெய்வீக ஆசிகள், செல்வம், அமைதி மற்றும் மகிழ்ச்சியை நிரப்பட்டும்.","✨ திருவிழா முகூர்த்தம் மற்றும் பஞ்சாங்க பலன்கள் தயார்","திருவிழா முகூர்த்தம் பார்க்கவும் →"],
ml:["ഈ ശുഭ ഉത്സവം നിങ്ങളുടെ വീടിന് ദിവ്യ അനുഗ്രഹങ്ങളും സമൃദ്ധിയും സമാധാനവും സന്തോഷവും നൽകട്ടെ.","✨ ഉത്സവ മുഹൂർത്തവും പഞ്ചാംഗ ഫലങ്ങളും തയ്യാർ","ഉത്സവ മുഹൂർത്തം കാണുക →"],
mr:["हा शुभ सण तुमच्या घरात दिव्य आशीर्वाद, समृद्धी, शांतता आणि आनंद भरवो.","✨ सण मुहूर्त आणि पंचांग फळ तयार","सण मुहूर्त पहा →"],
gu:["આ શુભ તહેવાર તમારા ઘરમાં દિવ્ય આશીર્વાદ, સમૃદ્ધિ, શાંતિ અને આનંદ ભરે.","✨ તહેવાર મુહૂર્ત અને પંચાંગ ફળ તૈયાર","તહેવાર મુહૂર્ત જુઓ →"],
bn:["এই শুভ উৎসব আপনার বাড়িতে দিব্য আশীর্বাদ, সমৃদ্ধি, শান্তি ও আনন্দ ভরিয়ে দিক।","✨ উৎসব মুহূর্ত ও পঞ্চাঙ্গ ফল প্রস্তুত","উৎসব মুহূর্ত দেখুন →"],
or:["ଏହି ଶୁଭ ପର୍ବ ଆପଣଙ୍କ ଘରେ ଦିବ୍ୟ ଆଶୀର୍ବାଦ, ସମୃଦ୍ଧି, ଶାନ୍ତି ଏବଂ ଆନନ୍ଦ ଭରିଦେଉ।","✨ ପର୍ବ ମୁହୂର୍ତ୍ତ ଏବଂ ପଞ୍ଚାଙ୍ଗ ଫଳ ପ୍ରସ୍ତୁତ","ପର୍ବ ମୁହୂର୍ତ୍ତ ଦେଖନ୍ତୁ →"],
pa:["ਇਹ ਸ਼ੁਭ ਤਿਉਹਾਰ ਤੁਹਾਡੇ ਘਰ ਵਿੱਚ ਦਿਵਿਆ ਅਸੀਸਾਂ, ਖੁਸ਼ਹਾਲੀ, ਸ਼ਾਂਤੀ ਅਤੇ ਖੁਸ਼ੀ ਭਰੇ।","✨ ਤਿਉਹਾਰ ਮੁਹੂਰਤ ਅਤੇ ਪੰਚਾਂਗ ਫਲ ਤਿਆਰ","ਤਿਉਹਾਰ ਮੁਹੂਰਤ ਵੇਖੋ →"],
as:["এই শুভ উৎসৱে আপোনাৰ ঘৰলৈ দিব্য আশীৰ্বাদ, সমৃদ্ধি, শান্তি আৰু আনন্দ আনক।","✨ উৎসৱ মুহূৰ্ত আৰু পঞ্চাঙ্গ ফল প্ৰস্তুত","উৎসৱ মুহূৰ্ত চাওক →"],
es:["Que este auspicioso festival llene tu hogar de bendiciones divinas, prosperidad, paz y alegría.","✨ Muhurta del festival y lecturas Panchanga listas","Explorar el muhurta del festival →"],
fr:["Que cette fête auspicieuse remplisse votre foyer de bénédictions divines, prospérité, paix et joie.","✨ Muhurta de la fête et lectures Panchanga prêts","Découvrir le muhurta de la fête →"],
de:["Möge dieses glückverheißende Fest Ihr Zuhause mit göttlichem Segen, Wohlstand, Frieden und Freude erfüllen.","✨ Fest-Muhurta & Panchanga-Deutungen bereit","Fest-Muhurta entdecken →"],
pt:["Que este auspicioso festival encha seu lar de bênçãos divinas, prosperidade, paz e alegria.","✨ Muhurta do festival e leituras Panchanga prontos","Explorar o muhurta do festival →"],
ar:["ليملأ هذا المهرجان المبارك منزلك بالبركات الإلهية والازدهار والسلام والفرح.","✨ موهورتا المهرجان وقراءات البانشانغا جاهزة","استكشف موهورتا المهرجان →"],
ja:["この吉兆の祭りがあなたの家に神聖な祝福、繁栄、平和、喜びを満たしますように。","✨ 祭りのムフルタとパンチャンガ占い準備完了","祭りのムフルタを見る →"],
zh:["愿这个吉祥节日为您的家带来神圣祝福、繁荣、和平与喜悦。","✨ 节日 Muhurtha 与 Panchanga 解读已就绪","探索节日 Muhurtha →"],
id:["Semoga festival yang baik ini memenuhi rumah Anda dengan berkat ilahi, kemakmuran, kedamaian, dan kegembiraan.","✨ Muhurta Festival & Bacaan Panchanga Siap","Jelajahi Muhurta Festival →"]};
function fx(i){var a=F[(typeof lang!=='undefined'?lang:'en')]||F.en;return a[i]||F.en[i]}
// Automatic festival calendar 2026-2030 (India dates; regional almanacs may differ by a day)
var ASTRO_FESTIVAL_CALENDAR={
'2026-01-14':['Makara Sankranti / Pongal','☀️'],'2026-02-15':['Maha Shivaratri','🕉️'],'2026-03-04':['Holi','🎨'],'2026-03-19':['Ugadi / Gudi Padwa','🌿'],'2026-03-26':['Rama Navami','🏹'],'2026-04-02':['Hanuman Jayanti','🙏'],'2026-04-19':['Akshaya Tritiya','✨'],'2026-07-29':['Guru Purnima','🌕'],'2026-08-28':['Raksha Bandhan','🧵'],'2026-09-04':['Krishna Janmashtami','🦚'],'2026-09-14':['Ganesh Chaturthi','🐘'],'2026-10-11':['Navaratri','🪔'],'2026-10-20':['Dasara / Dussehra','🏹'],'2026-11-08':['Deepavali','🪔'],
'2027-01-15':['Makara Sankranti / Pongal','☀️'],'2027-03-06':['Maha Shivaratri','🕉️'],'2027-03-23':['Holi','🎨'],'2027-04-07':['Ugadi / Gudi Padwa','🌿'],'2027-04-15':['Rama Navami','🏹'],'2027-04-20':['Hanuman Jayanti','🙏'],'2027-05-08':['Akshaya Tritiya','✨'],'2027-07-18':['Guru Purnima','🌕'],'2027-08-17':['Raksha Bandhan','🧵'],'2027-08-25':['Krishna Janmashtami','🦚'],'2027-09-04':['Ganesh Chaturthi','🐘'],'2027-09-30':['Navaratri','🪔'],'2027-10-09':['Dasara / Dussehra','🏹'],'2027-10-29':['Deepavali','🪔'],
'2028-01-15':['Makara Sankranti / Pongal','☀️'],'2028-02-23':['Maha Shivaratri','🕉️'],'2028-03-11':['Holi','🎨'],'2028-03-27':['Ugadi / Gudi Padwa','🌿'],'2028-04-03':['Rama Navami','🏹'],'2028-04-09':['Hanuman Jayanti','🙏'],'2028-04-27':['Akshaya Tritiya','✨'],'2028-07-06':['Guru Purnima','🌕'],'2028-08-05':['Raksha Bandhan','🧵'],'2028-08-13':['Krishna Janmashtami','🦚'],'2028-08-23':['Ganesh Chaturthi','🐘'],'2028-09-19':['Navaratri','🪔'],'2028-09-27':['Dasara / Dussehra','🏹'],'2028-10-17':['Deepavali','🪔'],
'2029-01-14':['Makara Sankranti / Pongal','☀️'],'2029-02-11':['Maha Shivaratri','🕉️'],'2029-03-01':['Holi','🎨'],'2029-04-14':['Ugadi / Gudi Padwa','🌿'],'2029-04-22':['Rama Navami','🏹'],'2029-04-28':['Hanuman Jayanti','🙏'],'2029-05-16':['Akshaya Tritiya','✨'],'2029-07-25':['Guru Purnima','🌕'],'2029-08-24':['Raksha Bandhan','🧵'],'2029-09-01':['Krishna Janmashtami','🦚'],'2029-09-11':['Ganesh Chaturthi','🐘'],'2029-10-08':['Navaratri','🪔'],'2029-10-16':['Dasara / Dussehra','🏹'],'2029-11-05':['Deepavali','🪔'],
'2030-01-14':['Makara Sankranti / Pongal','☀️'],'2030-03-02':['Maha Shivaratri','🕉️'],'2030-03-20':['Holi','🎨'],'2030-04-03':['Ugadi / Gudi Padwa','🌿'],'2030-04-12':['Rama Navami','🏹'],'2030-04-18':['Hanuman Jayanti','🙏'],'2030-05-05':['Akshaya Tritiya','✨'],'2030-07-15':['Guru Purnima','🌕'],'2030-08-13':['Raksha Bandhan','🧵'],'2030-08-21':['Krishna Janmashtami','🦚'],'2030-09-01':['Ganesh Chaturthi','🐘'],'2030-09-28':['Navaratri','🪔'],'2030-10-06':['Dasara / Dussehra','🏹'],'2030-10-26':['Deepavali','🪔']};
window.ASTRO_FESTIVAL_CALENDAR=ASTRO_FESTIVAL_CALENDAR;
function festivalToday(key){
  var md=key.slice(5);
  if(md==='01-01')return{name:"New Year's Day",icon:'🎆'};
  if(md==='11-01')return{name:'Kannada Rajyotsava',icon:'💛'};
  if(md==='12-25')return{name:'Christmas',icon:'🎄'};
  var f=ASTRO_FESTIVAL_CALENDAR[key];
  return f?{name:f[0],icon:f[1]}:null;
}
// Special days: fixed dates + dynamic Sunday calculations for any year
var ASTRO_SPECIAL_DAYS={
 '01-26':['Republic Day','🇮🇳'],'02-14':["Valentine's Day",'💛'],'03-08':["International Women's Day",'🌸'],
 '04-22':['Earth Day','🌍'],'05-01':['Labour Day','🙏'],'06-05':['World Environment Day','🌿'],
 '06-21':['International Yoga Day','🧘'],'08-15':['Independence Day','🇮🇳'],'09-05':["Teachers' Day",'📚'],
 '10-02':['Gandhi Jayanti','🕊️'],'11-14':["Children's Day",'🎈'],'12-25':['Christmas','🎄']};
window.ASTRO_SPECIAL_DAYS=ASTRO_SPECIAL_DAYS;
function nthSunday(year,month,n){var d=new Date(year,month,1);var add=(7-d.getDay())%7+(n-1)*7;return add+1}
function specialDayToday(key){
  var y=+key.slice(0,4),md=key.slice(5);
  var dyn={};
  dyn['05-'+String(nthSunday(y,4,2)).padStart(2,'0')]=["Mother's Day",'💐'];
  dyn['06-'+String(nthSunday(y,5,3)).padStart(2,'0')]=["Father's Day",'👨'];
  dyn['08-'+String(nthSunday(y,7,1)).padStart(2,'0')]=['Friendship Day','🤝'];
  dyn['09-'+String(nthSunday(y,8,2)).padStart(2,'0')]=["Grandparents' Day",'🌼'];
  var s=dyn[md]||ASTRO_SPECIAL_DAYS[md];
  return s?{name:s[0],icon:s[1]}:null;
}
window.apSpecialDayToday=specialDayToday;

// Selectable designs: category -> [{id,name,icon,decor}]
var DESIGNS={
 birthday:[{id:'mandala',name:'Royal Zodiac Mandala',icon:'♈',decor:'♈ ✨ ♌ ✨ ♐'},{id:'lamp',name:'Sacred Lamp & Lotus',icon:'🪔',decor:'🪔 🪷 ✨ 🪷 🪔'},{id:'starlight',name:'Golden Starlight Blessing',icon:'⭐',decor:'⭐ ✨ 🌙 ✨ ⭐'}],
 festival:[{id:'diyas',name:'Deepavali Diyas & Marigold',icon:'🪔',decor:'🪔 🌼 🪔 🌼 🪔'},{id:'kalasham',name:'Sacred Kalasham & Mandala',icon:'🏺',decor:'🌿 🥭 🏺 🥭 🌿'},{id:'starlight',name:'Festive Starlight & Gold',icon:'✨',decor:'✨ ⭐ 🪔 ⭐ ✨'}],
 special:[{id:'floral',name:'Floral Blessings',icon:'🌸',decor:'🌸 🌼 ✨ 🌼 🌸'},{id:'hearts',name:'Golden Hearts',icon:'💛',decor:'💛 ✨ 🌟 ✨ 💛'},{id:'starlight',name:'Starlight Special Day',icon:'🌟',decor:'🌟 ✨ 🪔 ✨ 🌟'}],
 other:[{id:'daily',name:'Daily Welcome Back',icon:'☀️',decor:'✨ ☀️ 🌙 ✨'},{id:'first',name:'First-Time User Welcome',icon:'🌟',decor:'🌟 ✨ 🪔 ✨ 🌟'},{id:'blessing',name:'General Auspicious Blessings',icon:'🙏',decor:'🙏 🪷 ✨ 🪷 🙏'}]};
function designOf(cat,id){var a=DESIGNS[cat]||[];for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return a[0]||{icon:'✨',decor:'✨'}}

var cfg={enabled:true,birthdayEnabled:true,festivalEnabled:true,dailyEnabled:true,firstEnabled:true,otherEnabled:true,template:'daily',birthdayTemplate:'lamp',festivalTemplate:'diyas',otherTemplate:'daily',specialEnabled:true,specialTemplate:'floral',custom:{heading:'',subtitle:'',message:'',pill:'',button:''},customBroadcast:{active:false,mode:'card',design:'festival:diyas',heading:'',subtitle:'',message:'',pill:'',button:'',expiry:'',targetDate:'',broadcastId:0}};
var current=null; // {template,heading,subtitle,message,pill,cta,icon,highlights}
function todayKey(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function localDateKey(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function broadcastTargetDate(bc){bc=bc||{};if(/^\d{4}-\d{2}-\d{2}$/.test(bc.targetDate||''))return bc.targetDate;if(/^\d{4}-\d{2}-\d{2}$/.test(bc.expiry||''))return bc.expiry;var id=+(bc.broadcastId||cfg.broadcastId||0);return id>0?localDateKey(new Date(id)):''}
window.apBroadcastTargetDate=broadcastTargetDate;
function myProfile(){try{return typeof getActiveBirthProfile=='function'?getActiveBirthProfile():(typeof profile=='function'?profile():null)}catch(e){return null}}
function luckyColour(){
  try{var h=typeof horo=='function'?horo('daily'):null;if(h&&h.color)return h.color}catch(e){}
  var cols=['Gold','Crimson','Emerald','Royal Blue','Saffron','Ivory','Violet'];
  return cols[new Date().getDay()]||'Gold';
}
function build(tpl,opts){
  opts=opts||{};var p=myProfile(),name=opts.name||(p&&p.name)||'';
  var c=opts.custom||cfg.custom||{};
  var design,base;
  if(tpl==='broadcast'){
    var bc=cfg.customBroadcast||{};
    if(bc.mode==='template'&&bc.design){
      var parts=String(bc.design).split(':'),cat=parts[0],did=parts[1];
      var inner=cat==='birthday'?'birthday':(cat==='festival'?'festival':(cat==='special'?'special':(did==='first'?'first':(did==='blessing'?'blessing':'daily'))));
      base=build(inner,{name:name,design:did,festival:opts.festival,custom:bc});
      base.template='broadcast';return base;
    }
    return{template:'broadcast',icon:'✨',decor:'✨ 🪔 ✨',heading:bc.heading||tx(0),subtitle:bc.subtitle||'',message:bc.message||tx(1),pill:bc.pill||'',cta:bc.button||tx(4),action:'horoscope'};
  }
  if(tpl==='birthday'){design=designOf('birthday',opts.design||cfg.birthdayTemplate);
    return{template:tpl,design:design.id,icon:design.icon,decor:design.decor,heading:(c.heading||tx(21))+(name&&!c.heading?', '+name:'')+(c.heading?'':'!'),subtitle:c.subtitle||tx(22),message:c.message||tx(23),pill:c.pill||tx(24),cta:c.button||tx(25),action:'transit'};}
  if(tpl==='festival'){design=designOf('festival',opts.design||cfg.festivalTemplate);
    var fest=opts.festival||festivalToday(todayKey())||{name:'Festival',icon:design.icon};
    if(/Deepavali/.test(fest.name)&&!opts.custom)return{template:tpl,design:design.id,icon:design.icon,decor:design.decor,heading:tx(11),subtitle:tx(12),message:tx(13),pill:tx(14),cta:tx(15),action:'horoscope'};
    if(/Ugadi/.test(fest.name)&&!opts.custom)return{template:tpl,design:design.id,icon:design.icon,decor:design.decor,heading:tx(16),subtitle:tx(17),message:tx(18),pill:tx(19),cta:tx(20),action:'transit'};
    return{template:tpl,design:design.id,icon:fest.icon||design.icon,decor:design.decor,heading:c.heading||(fest.name==="New Year's Day"?('Happy New Year '+todayKey().slice(0,4)+'!'):('Shubha '+fest.name+'!')),subtitle:c.subtitle||'',message:c.message||fx(0),pill:c.pill||fx(1),cta:c.button||fx(2),action:'horoscope'};}
  if(tpl==='special'){design=designOf('special',opts.design||cfg.specialTemplate);
    var sp=opts.special||specialDayToday(todayKey())||{name:'Special Day',icon:design.icon};
    return{template:tpl,design:design.id,icon:sp.icon||design.icon,decor:design.decor,heading:c.heading&&opts.custom?c.heading:('Happy '+sp.name+'!'),subtitle:c.subtitle&&opts.custom?c.subtitle:'',message:c.message&&opts.custom?c.message:fx(0),pill:c.pill&&opts.custom?c.pill:fx(1),cta:c.button&&opts.custom?c.button:fx(2),action:'horoscope'};}
  if(tpl==='first'){design=designOf('other','first');
    return{template:tpl,design:'first',icon:design.icon,decor:design.decor,heading:c.heading&&opts.custom?c.heading:tx(5),subtitle:c.subtitle&&opts.custom?c.subtitle:tx(6),message:c.message&&opts.custom?c.message:'',pill:c.pill&&opts.custom?c.pill:'',cta:c.button&&opts.custom?c.button:tx(10),action:'close',highlights:opts.custom?null:[tx(7),tx(8),tx(9)]};}
  if(tpl==='blessing'){design=designOf('other','blessing');
    return{template:tpl,design:'blessing',icon:design.icon,decor:design.decor,heading:c.heading&&opts.custom?c.heading:tx(0),subtitle:c.subtitle&&opts.custom?c.subtitle:'',message:c.message&&opts.custom?c.message:tx(1),pill:c.pill&&opts.custom?c.pill:('✨ '+tx(3)),cta:c.button&&opts.custom?c.button:tx(4),action:'horoscope'};}
  if(tpl==='deepavali')return build('festival',{design:'diyas',festival:{name:'Deepavali',icon:'🪔'}});
  if(tpl==='ugadi')return build('festival',{design:'kalasham',festival:{name:'Ugadi',icon:'🌿'}});
  if(tpl==='custom')return{template:tpl,icon:'✨',decor:'✨ 🪔 ✨',heading:c.heading||tx(0),subtitle:c.subtitle||'',message:c.message||tx(1),pill:c.pill||'',cta:c.button||tx(4),action:'horoscope'};
  design=designOf('other',opts.design||cfg.otherTemplate||'daily');
  if(design.id==='first'&&!opts.design)return build('first',opts);
  if(design.id==='blessing'&&!opts.design)return build('blessing',opts);
  var head=tx(0);if(name&&head.indexOf('!')>0)head=head.replace('!','')+', '+name+'!';
  return{template:'daily',design:'daily',icon:design.icon,decor:design.decor,heading:c.heading&&opts.custom?c.heading:head,subtitle:c.subtitle&&opts.custom?c.subtitle:'',message:c.message&&opts.custom?c.message:tx(1),pill:c.pill&&opts.custom?c.pill:('🎨 '+tx(2)+': '+luckyColour()+' · ✨ '+tx(3)),cta:c.button&&opts.custom?c.button:tx(4),action:'horoscope'};
}
function decorHTML(g){return '<div class="apGreetDecor" aria-hidden="true">'+esc(g.decor||'✨ ☀️ 🌙 ✨')+'</div>'}
window.openGreetingModal=function(tpl,opts){
  opts=opts||{};
  var g=build(tpl,opts);g.greetingId=opts.greetingId||'';current=g;if(g.greetingId)markSeen(g.greetingId);
  if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('greeting',function(){window.openGreetingModal(tpl,opts)},function(){var el=document.getElementById('greetingModal');if(el)el.innerHTML=''});
  var el=document.getElementById('greetingModal');
  if(!el){el=document.createElement('div');el.id='greetingModal';document.body.appendChild(el)}
  el.innerHTML='<div class="modalOverlay apGreetOverlay" style="z-index:99999!important;display:flex!important;opacity:1!important;visibility:visible!important" role="dialog" aria-modal="true" aria-label="'+esc(g.heading)+'" onclick="if(event.target==this)closeGreetingModal()">'
   +'<div class="modalBox apGreetBox">'
   +'<button type="button" class="apGreetClose" aria-label="Close" onclick="closeGreetingModal()">✕</button>'
   +'<div class="apGreetEmblem"><img src="logo.jpg" alt="AstroPulse"><span>AstroPulse</span></div>'
   +decorHTML(g)
   +'<h2 class="apGreetHead">'+esc(g.heading)+'</h2>'
   +(g.subtitle?'<p class="apGreetSub">'+esc(g.subtitle)+'</p>':'')
   +(g.message?'<p class="apGreetMsg">'+esc(g.message)+'</p>':'')
   +(g.highlights?'<div class="apGreetHighlights">'+g.highlights.map(function(h){return '<div>✦ '+esc(h)+'</div>'}).join('')+'</div>':'')
   +(g.pill?'<div class="apGreetPill">'+esc(g.pill)+'</div>':'')
   +'<button type="button" class="apGreetCta" onclick="apGreetingCta()">'+esc(g.cta)+'</button>'
   +'<div class="apGreetActions">'
   +'<button type="button" class="ghost" onclick="apSaveGreeting(this)">'+esc(tx(26))+'</button>'
   +'<button type="button" class="ghost" onclick="apShareGreeting(this)">'+esc(tx(27))+'</button>'
   +'</div>'
   +'<p class="apGreetFooter">'+esc(FOOTER)+'</p>'
   +'</div></div>';
  return g;
};
window.closeGreetingModal=function(){
  var wasAuto=!!(current&&current.greetingId);
  if(typeof apModalClose=='function')apModalClose('greeting');
  else{var el=document.getElementById('greetingModal');if(el)el.innerHTML='';document.body.classList.remove('modalOpen')}
  current=null;
  if(wasAuto)setTimeout(function(){window.checkAndShowGreetingPopup()},650);
};
window.apGreetingCta=function(){
  var act=current?current.action:'close';if(current)current.greetingId='';
  window.closeGreetingModal();
  try{
    if(act==='horoscope'&&typeof navTo=='function')navTo('home');
    else if(act==='transit'&&typeof navTo=='function')navTo('life');
  }catch(e){}
};
// ---- Canvas PNG card 1080x1920 (device-only, never stored server-side) ----
function wrap(ctx,text,x,y,maxW,lh,maxLines){
  var words=String(text||'').split(/\s+/),line='',lines=0;
  for(var i=0;i<words.length;i++){
    var test=line?line+' '+words[i]:words[i];
    if(ctx.measureText(test).width>maxW&&line){ctx.fillText(line,x,y);y+=lh;lines++;line=words[i];if(maxLines&&lines>=maxLines)return y}
    else line=test;
  }
  if(line){ctx.fillText(line,x,y);y+=lh}
  return y;
}
function renderCard(g){
  return new Promise(function(resolve){
    var W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d');
    var theme=document.documentElement.dataset.theme||'imperial';
    var pal=theme==='cosmic'?{a:'#1b2450',b:'#0a0f2a',c:'#05071a',head:'#ffffff',body:'#e8e4d8',accent:'#f5d078'}
      :theme==='minimal'?{a:'#ffffff',b:'#f7f7f5',c:'#ffffff',head:'#1A1A2E',body:'#333344',accent:'#96701f'}
      :{a:'#fff8ea',b:'#fbf6ec',c:'#f3e7cf',head:'#6b141a',body:'#3a2a1a',accent:'#96701f'};
    var grad=x.createRadialGradient(W/2,620,120,W/2,960,1250);
    grad.addColorStop(0,pal.a);grad.addColorStop(.55,pal.b);grad.addColorStop(1,pal.c);
    x.fillStyle=grad;x.fillRect(0,0,W,H);
    // stars
    x.fillStyle='rgba(245,208,120,.85)';
    for(var i=0;i<160;i++){var sx=(i*373)%W,sy=(i*617)%H,r=(i%3)+1;x.beginPath();x.arc(sx,sy,r,0,7);x.fill()}
    // gold frame
    x.strokeStyle='#c99738';x.lineWidth=10;x.strokeRect(36,36,W-72,H-72);
    x.strokeStyle='rgba(245,208,120,.55)';x.lineWidth=3;x.strokeRect(58,58,W-116,H-116);
    // mandala rings
    x.strokeStyle='rgba(201,151,56,.5)';
    [300,250,200].forEach(function(r){x.lineWidth=3;x.beginPath();x.arc(W/2,560,r,0,7);x.stroke()});
    for(var k=0;k<12;k++){var a=k*Math.PI/6;x.fillStyle='#f5d078';x.beginPath();x.arc(W/2+Math.cos(a)*300,560+Math.sin(a)*300,10,0,7);x.fill()}
    x.textAlign='center';
    var finish=function(){
      x.fillStyle=pal.accent;x.font='bold 64px Georgia,serif';x.fillText('AstroPulse',W/2,190);
      x.font='90px serif';x.fillText(g.icon||'✨',W/2,600);if(g.decor){x.font='44px serif';x.fillText(g.decor,W/2,700)}
      var y=820;
      x.fillStyle=pal.head;x.font='bold 76px Georgia,serif';
      y=wrap(x,g.heading,W/2,y,880,92,3);
      if(g.subtitle){x.fillStyle=pal.accent;x.font='44px Georgia,serif';y=wrap(x,g.subtitle,W/2,y+26,880,56,2)}
      if(g.message){x.fillStyle=pal.body;x.font='46px Georgia,serif';y=wrap(x,g.message,W/2,y+44,860,64,6)}
      if(g.highlights){x.fillStyle=pal.body;x.font='44px Georgia,serif';y+=30;g.highlights.forEach(function(h){y=wrap(x,'✦ '+h,W/2,y,880,58,2);y+=8})}
      if(g.pill){y+=34;x.font='bold 40px Georgia,serif';var pw=Math.min(920,x.measureText(g.pill).width+80);
        x.strokeStyle='#c99738';x.lineWidth=3;
        if(x.roundRect){x.beginPath();x.roundRect(W/2-pw/2,y-58,pw,86,43);x.stroke()}else x.strokeRect(W/2-pw/2,y-58,pw,86);
        x.fillStyle=pal.accent;wrap(x,g.pill,W/2,y,860,50,2);y+=70}
      x.fillStyle=pal.accent;x.font='34px Georgia,serif';
      wrap(x,FOOTER,W/2,H-130,920,44,2);
      c.toBlob(function(b){resolve(b)},'image/png');
    };
    var img=new Image();
    img.onload=function(){try{x.save();x.beginPath();x.arc(W/2,330,105,0,7);x.clip();x.drawImage(img,W/2-105,225,210,210);x.restore();
      x.strokeStyle='#c99738';x.lineWidth=6;x.beginPath();x.arc(W/2,330,105,0,7);x.stroke()}catch(e){}finish()};
    img.onerror=finish;img.src='logo.jpg';
  });
}
function fileName(){var p=myProfile(),n=((p&&p.name)||'Friend').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'Friend';return 'AstroPulse-Greeting-'+n+'.png'}
function blobToBase64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1]||'')};r.onerror=rej;r.readAsDataURL(blob)})}
window.apSaveGreeting=async function(btn){
  if(!current)return;
  try{
    var blob=await renderCard(current);if(!blob)throw new Error('png');
    if(window.AstroAndroid&&window.AstroAndroid.saveImageBase64){
      window.AstroAndroid.saveImageBase64(fileName(),await blobToBase64(blob));
    }else{
      var url=URL.createObjectURL(blob),a=document.createElement('a');
      a.href=url;a.download=fileName();document.body.appendChild(a);a.click();a.remove();
      setTimeout(function(){URL.revokeObjectURL(url)},4000);
      if(typeof showToast=='function')showToast(tx(28),'success');
    }
  }catch(e){if(typeof showToast=='function')showToast(tx(28),'error')}
};
window.apShareGreeting=async function(btn){
  if(!current)return;
  var text=current.heading+'\n'+(current.message||current.subtitle||'')+'\nhttps://astropulseblr.vercel.app';
  try{
    var blob=await renderCard(current);
    if(window.AstroAndroid&&window.AstroAndroid.shareImageBase64&&blob){
      window.AstroAndroid.shareImageBase64(fileName(),await blobToBase64(blob),text);return;
    }
    if(blob&&navigator.share&&typeof File!=='undefined'){
      var f=new File([blob],fileName(),{type:'image/png'});
      if(!navigator.canShare||navigator.canShare({files:[f]})){
        await navigator.share({files:[f],title:'AstroPulse',text:text});return;
      }
    }
    if(navigator.share){await navigator.share({title:'AstroPulse',text:text,url:'https://astropulseblr.vercel.app'});return}
    throw new Error('no_share');
  }catch(e){
    if(e&&e.name==='AbortError')return;
    window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
  }
};
// ---- Config + smart display ----
function applyCfg(remote){
  if(!remote)return cfg;
  cfg=Object.assign(cfg,remote);
  cfg.custom=Object.assign({heading:'',subtitle:'',message:'',pill:'',button:''},remote.custom||{});
  cfg.customBroadcast=Object.assign({active:false,mode:'card',design:'festival:diyas',heading:'',subtitle:'',message:'',pill:'',button:'',expiry:'',targetDate:'',broadcastId:0},remote.customBroadcast||{});cfg.customBroadcast.targetDate=broadcastTargetDate(cfg.customBroadcast);if(cfg.customBroadcast.targetDate)cfg.customBroadcast.expiry=cfg.customBroadcast.targetDate;
  if(!cfg.customBroadcast.broadcastId&&remote.broadcastId)cfg.customBroadcast.broadcastId=remote.broadcastId;
  try{localStorage.setItem('ap_greeting_cfg',JSON.stringify(cfg))}catch(e){}
  return cfg;
}
async function fetchCfg(){
  // Always bypass every cache layer so a just-published Owner broadcast
  // reaches Web + Android WebView on the very next check.
  // Stale-while-revalidate: apply last saved config instantly, then refresh.
  try{var _saved=JSON.parse(localStorage.getItem('ap_greeting_cfg')||'null');if(_saved)applyCfg(_saved)}catch(e){}
  try{
    var r=await (typeof fastFetch=='function'?fastFetch((window.apApi?window.apApi('/api/backend?action=getGreetingConfig&t='+Date.now()):'/api/backend?action=getGreetingConfig&t='+Date.now()),{cache:'no-store',timeoutMs:4000,headers:{'Cache-Control':'no-store'}}):fetch('/api/backend?action=getGreetingConfig&t='+Date.now(),{cache:'no-store',headers:{'Cache-Control':'no-store'}}));
    if(r&&r.ok){var j=await r.json();if(j&&j.config)return applyCfg(j.config)}
  }catch(e){}
  try{
    if(typeof api=='function'){var j2=await api('greetingConfig',{});if(j2&&j2.config)return applyCfg(j2.config)}
  }catch(e){}
  try{var saved=JSON.parse(localStorage.getItem('ap_greeting_cfg')||'null');if(saved)applyCfg(saved)}catch(e){}
  return cfg;
}
function seenIds(){
  try{var a=JSON.parse(localStorage.getItem('astro_seen_greeting_ids')||'[]');return Array.isArray(a)?a.filter(function(x){return typeof x==='string'}).slice(-20):[]}catch(e){return[]}
}
function markSeen(id){
  if(!id)return;
  try{
    var a=seenIds().filter(function(x){return x!==id});a.push(id);
    localStorage.setItem('astro_seen_greeting_ids',JSON.stringify(a.slice(-20)));
    localStorage.removeItem('astro_last_greeting_date');
  }catch(e){}
}
window.apSeenGreetingIds=seenIds;
function birthdayPerson(){
  var d=new Date(),md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  var people=[];
  var p=myProfile();if(p)people.push(p);
  try{
    var raw=JSON.parse(localStorage.getItem('ap_extra_profiles')||'null');
    var arr=Array.isArray(raw)?raw:(raw&&typeof raw==='object'?Object.values(raw).flat():[]);
    arr.forEach(function(x){if(x&&(x.dob||x.name))people.push(x)});
  }catch(e){}
  for(var i=0;i<people.length;i++){var dob=String(people[i].dob||'');if(dob.length>=10&&dob.slice(5,10)===md){var bp=Object.assign({},people[i]);bp.profileId=bp.id||bp.email||((bp.name||'user')+'_'+dob);return bp}}
  return null;
}
var tries=0,checking=false;
async function maybeShow(){
  if(typeof isUserLoggedIn=='function'&&!isUserLoggedIn())return;
  if(checking)return;
  if(window.apActiveModal){if(++tries<10)setTimeout(maybeShow,1200);return}
  tries=0;checking=true;
  try{
    await fetchCfg();
    if(window.apActiveModal||!cfg.enabled)return;
    var today=todayKey(),seen=seenIds(),seenWelcome=null;
    try{seenWelcome=localStorage.getItem('astro_seen_welcome')}catch(e){}
    var bc=cfg.customBroadcast||{};
    var bday=cfg.birthdayEnabled?birthdayPerson():null;
    var fest=cfg.festivalEnabled?festivalToday(today):null;
    var special=(!fest&&cfg.specialEnabled!==false)?specialDayToday(today):null;
    var candidates=[];
    var bcTarget=broadcastTargetDate(bc);
    if(bc.active&&bcTarget===today)
      candidates.push({tpl:'broadcast',id:'broadcast_'+(bc.broadcastId||cfg.broadcastId||bcTarget),targetDate:bcTarget,opts:{name:bday?(bday.name||''):''}});
    if(bday)candidates.push({tpl:'birthday',id:'bday_'+today+'_'+String(bday.profileId||bday.name||'user').replace(/[^A-Za-z0-9_-]+/g,'-'),targetDate:today,opts:{name:bday.name||''}});
    if(fest)candidates.push({tpl:'festival',id:'event_'+today,targetDate:today,opts:{festival:fest}});
    else if(special)candidates.push({tpl:'special',id:'event_'+today,targetDate:today,opts:{special:special}});
    if(!seenWelcome&&cfg.firstEnabled!==false)candidates.push({tpl:'first',id:'first_welcome',targetDate:today,opts:{}});
    if(cfg.dailyEnabled!==false&&cfg.otherEnabled!==false)
      candidates.push({tpl:['daily','deepavali','ugadi','custom','first'].includes(cfg.template)?cfg.template:'daily',id:'daily_'+today,targetDate:today,opts:{}});
    for(var i=0;i<candidates.length;i++){
      var c=candidates[i];
      if(c.targetDate!==today)continue; // strict same-day expiry: never carry over past midnight
      if(seen.indexOf(c.id)>=0)continue;
      // A higher-priority greeting today replaces the plain daily one,
      // but never marks an unseen broadcast/birthday/event as seen.
      if(c.tpl!=='daily'&&c.tpl!=='first')markSeen('daily_'+today);
      if(c.tpl==='first'){try{localStorage.setItem('astro_seen_welcome','1')}catch(e){}}
      c.opts.greetingId=c.id;c.opts.targetDate=c.targetDate;
      window.openGreetingModal(c.tpl,c.opts);
      return;
    }
  }finally{checking=false}
}
window.checkAndShowGreetingPopup=maybeShow;
window.apCheckGreeting=maybeShow;
// ---- Owner tabbed manager (collapsed row in Owner Command Center) ----
var mgrOpen=false,mgrLoaded=false,mgrTab='birthday';
function activeGreetingTitle(){
  var bc=cfg.customBroadcast||{},today=todayKey();
  if(bc.active&&broadcastTargetDate(bc)===today)return bc.heading||'Owner Custom Broadcast';
  var fest=festivalToday(today);if(fest)return fest.name;
  var sp=specialDayToday(today);if(sp)return sp.name;
  return 'Daily Welcome';
}
window.apResendGreeting=async function(btn){
  try{
    var next=readMgr(),today=todayKey(),bc=next.customBroadcast||{};
    if(!bc.active||broadcastTargetDate(bc)!==today){
      var fest=festivalToday(today),sp=!fest?specialDayToday(today):null;
      if(fest||sp){
        var ev=fest||sp;
        next.customBroadcast={active:true,mode:'template',design:fest?'festival:'+(next.festivalTemplate||'diyas'):'special:'+(next.specialTemplate||'floral'),
          heading:'',subtitle:'',message:'',pill:'',button:'',expiry:today,targetDate:today,broadcastId:Date.now()};
      }else if(bc.heading||bc.message){bc.active=true;bc.expiry=today;bc.targetDate=today;bc.broadcastId=Date.now();next.customBroadcast=bc}
      else{next.customBroadcast={active:true,mode:'card',design:'festival:diyas',heading:'Namaste, Welcome Back!',subtitle:'',message:'May today bring clarity, peace, and auspicious energy to your path.',pill:'',button:'',expiry:today,targetDate:today,broadcastId:Date.now()}}
    }else{bc.broadcastId=Date.now();bc.targetDate=today;bc.expiry=today;next.customBroadcast=bc}
    next.broadcastId=next.customBroadcast.broadcastId;
    await persistCfg(next,true);
    if(typeof showToast=='function')showToast('Greeting re-sent to users who missed it ✓','success');
    if(typeof render=='function')render();
  }catch(e){if(typeof showToast=='function')showToast('Re-send failed. Please retry.','error')}
};
window.greetingOwnerHTML=function(){
  if(!(typeof session!=='undefined'&&session&&session.owner))return '';
  var head='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h3>'+(mgrOpen?'▼':'▶')+' Greeting &amp; Wishes Manager</h3>'
   +'<button type="button" class="'+(mgrOpen?'ghost':'')+'" onclick="apToggleGreetingMgr()">'+(mgrOpen?'Hide':'Open')+'</button></div>';
  if(!mgrOpen)return head;
  var tabs=[['birthday','Birthday Templates'],['festival','Festival Templates'],['other','Other Wishes Templates'],['custom','Custom Message / Broadcast']];
  var h=head+'<div class="apGreetMgr">'
   +'<label><input type="checkbox" id="grEnabled" '+(cfg.enabled?'checked':'')+'> Greeting Pop-up ON</label>'
   +'<div class="apGreetTabs">'+tabs.map(function(t){return '<button type="button" class="'+(mgrTab===t[0]?'':'ghost')+'" onclick="apGreetTab(\''+t[0]+'\')">'+t[1]+'</button>'}).join('')+'</div>'
   +'<div class="apGreetStatus" style="margin:10px 0;padding:10px 12px;border:1px solid #c99738;border-radius:12px">Active Greeting: <b>'+esc(activeGreetingTitle())+'</b> · Status: <b>'+(cfg.enabled?'Live':'Off')+'</b></div>'
   +'<div style="margin:0 0 12px"><button type="button" onclick="apResendGreeting(this)">🔄 Re-Send Active Greeting Now</button></div>';
  if(mgrTab==='custom'){
    var bc=cfg.customBroadcast||{};
    var designs=[];['birthday','festival','special','other'].forEach(function(cat){DESIGNS[cat].forEach(function(d){designs.push([cat+':'+d.id,cat+' — '+d.name])})});
    h+='<label><input type="checkbox" id="grBcActive" '+(bc.active?'checked':'')+'> Activate Custom Broadcast</label>'
     +'<label>Mode</label><select id="grBcMode"><option value="template"'+(bc.mode==='template'?' selected':'')+'>Mode A — Inside Selected Template</option><option value="card"'+(bc.mode==='card'?' selected':'')+'>Mode B — Clean Custom Message Card</option></select>'
     +'<label>Template Design (Mode A)</label><select id="grBcDesign">'+designs.map(function(d){return '<option value="'+d[0]+'"'+(bc.design===d[0]?' selected':'')+'>'+esc(d[1])+'</option>'}).join('')+'</select>'
     +'<label>Custom Heading</label><input id="grHeading" value="'+esc(bc.heading||'')+'" placeholder="Happy New Year 2027!">'
     +'<label>Custom Subtitle</label><input id="grSubtitle" value="'+esc(bc.subtitle||'')+'">'
     +'<label>Custom Message</label><textarea id="grMessage" rows="3">'+esc(bc.message||'')+'</textarea>'
     +'<label>Custom Highlight Pill</label><input id="grPill" value="'+esc(bc.pill||'')+'">'
     +'<label>Custom Button Text</label><input id="grButton" value="'+esc(bc.button||'')+'">'
     +'<p class="muted" style="margin:8px 0">Same-day only: this broadcast expires tonight at 11:59 PM ('+esc(todayKey())+') and never carries over to tomorrow.</p><input type="hidden" id="grExpiry" value="'+esc(todayKey())+'">'
     +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" onclick="apSaveGreetingCfg(this)">Save &amp; Publish</button>'
     +'<button type="button" class="ghost" onclick="apPreviewBroadcast()">Preview</button></div>';
  }else{
    var cat=mgrTab;
    var activeId=cat==='birthday'?cfg.birthdayTemplate:(cat==='festival'?cfg.festivalTemplate:cfg.otherTemplate);
    if(cat==='birthday')h+='<label><input type="checkbox" id="grBirthday" '+(cfg.birthdayEnabled?'checked':'')+'> Auto Birthday Wishes ON</label>';
    if(cat==='festival')h+='<label><input type="checkbox" id="grFestival" '+(cfg.festivalEnabled?'checked':'')+'> Auto Festival Greetings ON</label>';
    if(cat==='other')h+='<label><input type="checkbox" id="grDaily" '+(cfg.dailyEnabled?'checked':'')+'> Daily Welcome ON</label>'
      +'<label><input type="checkbox" id="grFirst" '+(cfg.firstEnabled?'checked':'')+'> First-Time Welcome ON</label>'
      +'<label><input type="checkbox" id="grOther" '+(cfg.otherEnabled?'checked':'')+'> Other Wishes ON</label>';
    if(cat==='other')h+='<label><input type="checkbox" id="grSpecial" '+(cfg.specialEnabled?'checked':'')+'> Special Days Greetings ON (Mother\'s Day, Father\'s Day, etc.)</label>'
      +'<h4>Special Day Designs</h4><div class="apGreetCards">'+DESIGNS.special.map(function(d){
        var act=d.id===cfg.specialTemplate;
        return '<div class="apGreetCard'+(act?' active':'')+'"><div class="apGreetCardIcon">'+d.icon+'</div><div class="apGreetCardDecor">'+esc(d.decor)+'</div><b>'+esc(d.name)+'</b>'
         +(act?'<span class="apGreetActiveBadge">✓ Active</span>':'')
         +'<div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><button type="button" '+(act?'disabled':'')+' onclick="apSelectGreetTemplate(\'special\',\''+d.id+'\')">Select</button>'
         +'<button type="button" class="ghost" onclick="apPreviewDesign(\'special\',\''+d.id+'\')">Preview</button></div></div>'}).join('')+'</div><h4>Other Wishes Designs</h4>';
    h+='<div class="apGreetCards">'+DESIGNS[cat].map(function(d){
      var active=d.id===activeId;
      return '<div class="apGreetCard'+(active?' active':'')+'"><div class="apGreetCardIcon">'+d.icon+'</div><div class="apGreetCardDecor">'+esc(d.decor)+'</div><b>'+esc(d.name)+'</b>'
       +(active?'<span class="apGreetActiveBadge">✓ Active</span>':'')
       +'<div style="display:flex;gap:6px;justify-content:center;margin-top:8px"><button type="button" '+(active?'disabled':'')+' onclick="apSelectGreetTemplate(\''+cat+'\',\''+d.id+'\')">Select</button>'
       +'<button type="button" class="ghost" onclick="apPreviewDesign(\''+cat+'\',\''+d.id+'\')">Preview</button></div></div>'}).join('')+'</div>'
     +'<div style="margin-top:10px"><button type="button" onclick="apSaveGreetingCfg(this)">Save Greeting Settings</button></div>';
  }
  return h+'</div>';
};
window.apGreetTab=function(t){cfg=readMgr();mgrTab=t;if(typeof render=='function')render()};
window.apToggleGreetingMgr=async function(){
  mgrOpen=!mgrOpen;
  if(mgrOpen&&!mgrLoaded){await fetchCfg();mgrLoaded=true}
  if(typeof render=='function')render();
};
function readMgr(){
  var next=JSON.parse(JSON.stringify(cfg));
  var el=function(id){return document.getElementById(id)};
  if(el('grEnabled'))next.enabled=!!el('grEnabled').checked;
  if(el('grBirthday'))next.birthdayEnabled=!!el('grBirthday').checked;
  if(el('grFestival'))next.festivalEnabled=!!el('grFestival').checked;
  if(el('grDaily'))next.dailyEnabled=!!el('grDaily').checked;
  if(el('grFirst'))next.firstEnabled=!!el('grFirst').checked;
  if(el('grOther'))next.otherEnabled=!!el('grOther').checked;
  if(el('grSpecial'))next.specialEnabled=!!el('grSpecial').checked;
  if(el('grBcActive')){
    next.customBroadcast={active:!!el('grBcActive').checked,mode:el('grBcMode').value,design:el('grBcDesign').value,
     heading:el('grHeading').value,subtitle:el('grSubtitle').value,message:el('grMessage').value,
     pill:el('grPill').value,button:el('grButton').value,expiry:todayKey(),targetDate:todayKey(),broadcastId:(cfg.customBroadcast&&cfg.customBroadcast.broadcastId)||0};
  }
  return next;
}
async function persistCfg(next,resend){
  cfg=next;
  var j=await api('greetingSave',{config:next,resend:!!resend,newBroadcastId:resend?next.broadcastId:undefined});
  if(j&&j.config)applyCfg(j.config);else{try{localStorage.setItem('ap_greeting_cfg',JSON.stringify(cfg))}catch(e){}}
  return cfg;
}
window.apSaveGreetingCfg=async function(btn){
  try{var _n=readMgr();var _bc=_n.customBroadcast||{};if(mgrTab==='custom'&&_bc.active){_bc.broadcastId=Date.now();_bc.targetDate=todayKey();_bc.expiry=todayKey();_n.customBroadcast=_bc;_n.broadcastId=_bc.broadcastId}await persistCfg(_n,mgrTab==='custom'&&_bc.active);
    if(typeof showToast=='function')showToast('Greeting settings saved ✓','success');
    if(typeof render=='function')render();
  }catch(e){if(typeof showToast=='function')showToast('Save failed. Please retry.','error')}
};
window.apSelectGreetTemplate=async function(cat,id){
  var next=readMgr();
  if(cat==='birthday')next.birthdayTemplate=id;
  else if(cat==='festival')next.festivalTemplate=id;
  else if(cat==='special')next.specialTemplate=id;
  else{next.otherTemplate=id;next.template=id==='daily'?'daily':next.template}
  try{await persistCfg(next);if(typeof showToast=='function')showToast('Template active ✓','success')}catch(e){cfg=next}
  if(typeof render=='function')render();
};
window.apPreviewDesign=function(cat,id){
  cfg=readMgr();
  if(cat==='birthday')window.openGreetingModal('birthday',{design:id});
  else if(cat==='festival')window.openGreetingModal('festival',{design:id,festival:festivalToday(todayKey())||{name:'Deepavali',icon:'🪔'}});
  else if(cat==='special')window.openGreetingModal('special',{design:id,special:specialDayToday(todayKey())||{name:"Mother's Day",icon:'💐'}});
  else window.openGreetingModal(id==='first'?'first':(id==='blessing'?'blessing':'daily'),{design:id});
};
window.apPreviewBroadcast=function(){cfg=readMgr();window.openGreetingModal('broadcast',{})};
window.apPreviewGreeting=function(){window.apPreviewDesign(mgrTab==='custom'?'festival':mgrTab,
  mgrTab==='birthday'?cfg.birthdayTemplate:(mgrTab==='other'?cfg.otherTemplate:cfg.festivalTemplate))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(maybeShow,800)});
else setTimeout(maybeShow,800);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')setTimeout(maybeShow,400)});
window.addEventListener('pageshow',function(){setTimeout(maybeShow,400)});
window.addEventListener('focus',function(){setTimeout(maybeShow,400)});
})();
