// AstroPulse v3.0 mockup UI layer — loaded last (before ai.js).
// Overrides only: hubPage (All Tools), jatakaPage (9 rows), openShareCard,
// pricingCardsHTML (adds Free tier), nav (gold active dot). All existing
// tools, gates, chapter cards and paid tiers are reused as-is.
// Numbers always stay English digits via digits()/num().
const MK_LANGS=['en','hi','kn','te','ta','bn','mr','gu','ml','or','pa','as','es','fr','de','pt','ar','ja','zh','id'];
const MK_L={
toolsTitle:['All Tools','सभी उपकरण','ಎಲ್ಲಾ ಉಪಕರಣಗಳು','అన్ని సాధనాలు','அனைத்து கருவிகள்','সমস্ত সরঞ্জাম','सर्व साधने','બધા સાધનો','എല്ലാ ഉപകരണങ്ങളും','ସମସ୍ତ ଉପକରଣ','ਸਾਰੇ ਸਾਧਨ','সকলো সঁজুলি','Todas las herramientas','Tous les outils','Alle Werkzeuge','Todas as ferramentas','كل الأدوات','すべてのツール','所有工具','Semua Alat'],
toolsSub:['40+ Vedic & Predictive Systems','40+ वैदिक और भविष्यवाणी प्रणालियाँ','40+ ವೈದಿಕ ಮತ್ತು ಭವಿಷ್ಯ ವ್ಯವಸ್ಥೆಗಳು','40+ వైదిక & భవిష్యత్ వ్యవస్థలు','40+ வேத & கணிப்பு முறைகள்','40+ বৈদিক ও ভবিষ্যদ্বাণী ব্যবস্থা','40+ वैदिक आणि भविष्यवाणी प्रणाली','40+ વૈદિક અને ભવિષ્યવાણી પ્રણાલીઓ','40+ വൈദിക & പ്രവചന സംവിധാനങ്ങൾ','40+ ବୈଦିକ ଓ ଭବିଷ୍ୟବାଣୀ ପ୍ରଣାଳୀ','40+ ਵੈਦਿਕ ਅਤੇ ਭਵਿੱਖਬਾਣੀ ਪ੍ਰਣਾਲੀਆਂ','40+ বৈদিক আৰু ভৱিষ্যদ্বাণী ব্যৱস্থা','40+ sistemas védicos y predictivos','40+ systèmes védiques et prédictifs','40+ vedische & prädiktive Systeme','40+ sistemas védicos e preditivos','40+ نظامًا فيديًا وتنبؤيًا','40+のヴェーダ＆予測システム','40+ 吠陀与预测系统','40+ Sistem Weda & Prediktif'],
searchPh:['Search 40+ Vedic tools...','40+ वैदिक उपकरण खोजें...','40+ ವೈದಿಕ ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ...','40+ వైదిక సాధనాలను వెతకండి...','40+ வேத கருவிகளைத் தேடுங்கள்...','40+ বৈদিক সরঞ্জাম খুঁজুন...','40+ वैदिक साधने शोधा...','40+ વૈદિક સાધનો શોધો...','40+ വൈദിക ഉപകരണങ്ങൾ തിരയുക...','40+ ବୈଦିକ ଉପକରଣ ଖୋଜନ୍ତୁ...','40+ ਵੈਦਿਕ ਸਾਧਨ ਖੋਜੋ...','40+ বৈদিক সঁজুলি বিচাৰক...','Buscar 40+ herramientas védicas...','Rechercher 40+ outils védiques...','40+ vedische Werkzeuge suchen...','Pesquisar 40+ ferramentas védicas...','ابحث عن 40+ أداة فيدية...','40+のヴェーダツールを検索...','搜索 40+ 吠陀工具...','Cari 40+ alat Weda...'],
moreTools:['More Tools & Reports','अधिक उपकरण और रिपोर्ट','ಹೆಚ್ಚಿನ ಉಪಕರಣಗಳು ಮತ್ತು ವರದಿಗಳು','మరిన్ని సాధనాలు & నివేదికలు','மேலும் கருவிகள் & அறிக்கைகள்','আরও সরঞ্জাম ও রিপোর্ট','अधिक साधने व अहवाल','વધુ સાધનો અને અહેવાલો','കൂടുതൽ ഉപകരണങ്ങളും റിപ്പോർട്ടുകളും','ଅଧିକ ଉପକରଣ ଓ ରିପୋର୍ଟ','ਹੋਰ ਸਾਧਨ ਅਤੇ ਰਿਪੋਰਟਾਂ','অধিক সঁজুলি আৰু প্ৰতিবেদন','Más herramientas e informes','Plus d’outils et rapports','Weitere Werkzeuge & Berichte','Mais ferramentas e relatórios','المزيد من الأدوات والتقارير','その他のツールとレポート','更多工具与报告','Alat & Laporan Lainnya'],
noResults:['No tool matches your search.','आपकी खोज से कोई उपकरण नहीं मिला।','ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವುದೇ ಉಪಕರಣ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.','మీ శోధనకు ఏ సాధనం సరిపోలలేదు.','உங்கள் தேடலுக்கு எந்த கருவியும் பொருந்தவில்லை.','আপনার অনুসন্ধানের সাথে কোনো সরঞ্জাম মেলেনি।','तुमच्या शोधाशी कोणतेही साधन जुळत नाही.','તમારી શોધ સાથે કોઈ સાધન મળતું નથી.','നിങ്ങളുടെ തിരയലിന് ഒരു ഉപകരണവും പൊരുത്തപ്പെടുന്നില്ല.','ଆପଣଙ୍କ ଖୋଜ ସହ କୌଣସି ଉପକରଣ ମେଳ ଖାଉନାହିଁ।','ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਕੋਈ ਸਾਧਨ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ।','আপোনাৰ সন্ধানৰ সৈতে কোনো সঁজুলি মিলা নাই।','Ninguna herramienta coincide con tu búsqueda.','Aucun outil ne correspond à votre recherche.','Kein Werkzeug entspricht Ihrer Suche.','Nenhuma ferramenta corresponde à sua pesquisa.','لا توجد أداة تطابق بحثك.','検索に一致するツールがありません。','没有与您的搜索匹配的工具。','Tidak ada alat yang cocok dengan pencarian Anda.'],
free:['Free','मुफ़्त','ಉಚಿತ','ఉచితం','இலவசம்','বিনামূল্যে','मोफत','મફત','സൗജന്യം','ମାଗଣା','ਮੁਫ਼ਤ','বিনামূলীয়া','Gratis','Gratuit','Kostenlos','Grátis','مجاني','無料','免费','Gratis'],
forever:['Forever','हमेशा के लिए','ಶಾಶ್ವತವಾಗಿ','శాశ్వతంగా','என்றென்றும்','চিরকাল','कायमचे','કાયમ માટે','എന്നേക്കും','ଚିରଦିନ ପାଇଁ','ਹਮੇਸ਼ਾ ਲਈ','চিৰদিনৰ বাবে','Para siempre','Pour toujours','Für immer','Para sempre','للأبد','永久','永久','Selamanya'],
freeF1:['Instant Kundli (D1 + D9 charts)','तत्काल कुंडली (D1 + D9 चार्ट)','ತಕ್ಷಣ ಕುಂಡಲಿ (D1 + D9 ಚಾರ್ಟ್)','తక్షణ కుండలి (D1 + D9 చార్టులు)','உடனடி ஜாதகம் (D1 + D9 அட்டவணைகள்)','তাৎক্ষণিক কুণ্ডলী (D1 + D9 চার্ট)','झटपट कुंडली (D1 + D9 चार्ट)','તાત્કાલિક કુંડળી (D1 + D9 ચાર્ટ)','തൽക്ഷണ ജാതകം (D1 + D9 ചാർട്ടുകൾ)','ତୁରନ୍ତ କୁଣ୍ଡଳୀ (D1 + D9 ଚାର୍ଟ)','ਤੁਰੰਤ ਕੁੰਡਲੀ (D1 + D9 ਚਾਰਟ)','তৎক্ষণাত কুণ্ডলী (D1 + D9 চাৰ্ট)','Kundli instantáneo (cartas D1 + D9)','Kundli instantané (cartes D1 + D9)','Sofort-Kundli (D1 + D9 Charts)','Kundli instantâneo (mapas D1 + D9)','كوندلي فوري (خرائط D1 + D9)','即時クンドリ（D1 + D9 チャート）','即时 Kundli（D1 + D9 星盘）','Kundli Instan (bagan D1 + D9)'],
freeF2:['Live Daily Panchanga','लाइव दैनिक पंचांग','ಲೈವ್ ದೈನಂದಿನ ಪಂಚಾಂಗ','లైవ్ రోజువారీ పంచాంగం','நேரடி தினசரி பஞ்சாங்கம்','লাইভ দৈনিক পঞ্জিকা','थेट दैनिक पंचांग','લાઇવ દૈનિક પંચાંગ','ലൈവ് ദൈനംദിന പഞ്ചാംഗം','ଲାଇଭ୍ ଦୈନିକ ପଞ୍ଚାଙ୍ଗ','ਲਾਈਵ ਰੋਜ਼ਾਨਾ ਪੰਚਾਂਗ','লাইভ দৈনিক পঞ্জিকা','Panchanga diario en vivo','Panchanga quotidien en direct','Live-Tages-Panchanga','Panchanga diário ao vivo','بانشانغا يومي مباشر','ライブ日次パンチャンガ','实时每日 Panchanga','Panchanga Harian Langsung'],
freeF3:['Daily horoscope preview','दैनिक राशिफल झलक','ದೈನಂದಿನ ರಾಶಿಫಲ ಪೂರ್ವವೀಕ್ಷಣೆ','రోజువారీ రాశిఫలం ప్రివ్యూ','தினசரி ராசிபலன் முன்னோட்டம்','দৈনিক রাশিফলের ঝলক','दैनिक राशिभविष्य झलक','દૈનિક રાશિફળ ઝલક','ദൈനംദിന രാശിഫല പ്രിവ്യൂ','ଦୈନିକ ରାଶିଫଳ ଝଲକ','ਰੋਜ਼ਾਨਾ ਰਾਸ਼ੀਫਲ ਝਲਕ','দৈনিক ৰাশিফলৰ আভাস','Vista previa del horóscopo diario','Aperçu de l’horoscope quotidien','Tageshoroskop-Vorschau','Prévia do horóscopo diário','معاينة الأبراج اليومية','毎日のホロスコーププレビュー','每日运势预览','Pratinjau horoskop harian'],
freeF4:['1st AI Astrologer question free','पहला AI ज्योतिषी प्रश्न मुफ़्त','ಮೊದಲ AI ಜ್ಯೋತಿಷಿ ಪ್ರಶ್ನೆ ಉಚಿತ','మొదటి AI జ్యోతిష్యుడి ప్రశ్న ఉచితం','முதல் AI ஜோதிடர் கேள்வி இலவசம்','প্রথম AI জ্যোতিষী প্রশ্ন বিনামূল্যে','पहिला AI ज्योतिषी प्रश्न मोफत','પ્રથમ AI જ્યોતિષી પ્રશ્ન મફત','ആദ്യ AI ജ്യോതിഷി ചോദ്യം സൗജന്യം','ପ୍ରଥମ AI ଜ୍ୟୋତିଷୀ ପ୍ରଶ୍ନ ମାଗଣା','ਪਹਿਲਾ AI ਜੋਤਸ਼ੀ ਸਵਾਲ ਮੁਫ਼ਤ','প্ৰথম AI জ্যোতিষী প্ৰশ্ন বিনামূলীয়া','1ª pregunta al astrólogo AI gratis','1re question à l’astrologue IA gratuite','1. KI-Astrologen-Frage kostenlos','1ª pergunta ao astrólogo IA grátis','أول سؤال للمنجم الذكي مجانًا','AI占星術師への最初の質問無料','第一个 AI 占星师问题免费','Pertanyaan pertama Astrolog AI gratis'],
included:['Included','शामिल है','ಸೇರಿದೆ','చేర్చబడింది','சேர்க்கப்பட்டுள்ளது','অন্তর্ভুক্ত','समाविष्ट','સમાવેશ','ഉൾപ്പെടുത്തിയിരിക്കുന്നു','ଅନ୍ତର୍ଭୁକ୍ତ','ਸ਼ਾਮਲ ਹੈ','অন্তৰ্ভুক্ত','Incluido','Inclus','Inbegriffen','Incluído','مشمول','含まれます','已包含','Termasuk'],
jatakaSub:['Janma Kundali • Planetary Longitudes & Dashas','जन्म कुंडली • ग्रह देशांतर और दशाएँ','ಜನ್ಮ ಕುಂಡಲಿ • ಗ್ರಹ ರೇಖಾಂಶ ಮತ್ತು ದಶಾಗಳು','జన్మ కుండలి • గ్రహ రేఖాంశాలు & దశలు','ஜன்ம குண்டலி • கிரக தீர்க்கரேகைகள் & தசைகள்','জন্ম কুণ্ডলী • গ্রহ দ্রাঘিমাংশ ও দশা','जन्म कुंडली • ग्रह रेखांश आणि दशा','જન્મ કુંડળી • ગ્રહ રેખાંશ અને દશાઓ','ജന്മ കുണ്ഡലി • ഗ്രഹ രേഖാംശങ്ങളും ദശകളും','ଜନ୍ମ କୁଣ୍ଡଳୀ • ଗ୍ରହ ଦ୍ରାଘିମା ଓ ଦଶା','ਜਨਮ ਕੁੰਡਲੀ • ਗ੍ਰਹਿ ਰੇਖਾਂਸ਼ ਅਤੇ ਦਸ਼ਾਵਾਂ','জন্ম কুণ্ডলী • গ্ৰহ দ্ৰাঘিমাংশ আৰু দশা','Janma Kundali • Longitudes planetarias y dashas','Janma Kundali • Longitudes planétaires et dashas','Janma Kundali • Planetenlängen & Dashas','Janma Kundali • Longitudes planetárias e dashas','جانما كوندلي • خطوط طول الكواكب والدشا','ジャンマ・クンドリ • 惑星黄経とダシャー','Janma Kundali • 行星黄经与 Dasha','Janma Kundali • Bujur Planet & Dasha'],
badgeMuh:['Auspicious Timing','शुभ समय','ಶುಭ ಸಮಯ','శుభ సమయం','சுப நேரம்','শুভ সময়','शुभ वेळ','શુભ સમય','ശുഭ സമയം','ଶୁଭ ସମୟ','ਸ਼ੁਭ ਸਮਾਂ','শুভ সময়','Momento auspicioso','Moment favorable','Günstiger Zeitpunkt','Momento auspicioso','توقيت مبارك','吉兆のタイミング','吉时','Waktu Baik'],
badgePra:['1-108 Horary','1-108 प्रश्न ज्योतिष','1-108 ಪ್ರಶ್ನಾ ಜ್ಯೋತಿಷ್ಯ','1-108 ప్రశ్న జ్యోతిష్యం','1-108 பிரசன்ன ஜோதிடம்','1-108 প্রশ্ন জ্যোতিষ','1-108 प्रश्न ज्योतिष','1-108 પ્રશ્ન જ્યોતિષ','1-108 പ്രശ്ന ജ്യോതിഷം','1-108 ପ୍ରଶ୍ନ ଜ୍ୟୋତିଷ','1-108 ਪ੍ਰਸ਼ਨ ਜੋਤਿਸ਼','1-108 প্ৰশ্ন জ্যোতিষ','Horaria 1-108','Horaire 1-108','Stundenastrologie 1-108','Horária 1-108','سؤال 1-108','1-108 ホラリー','1-108 卜卦占星','Horari 1-108'],
badgeSade:['Saturn 7.5-Yr Transit','शनि 7.5-वर्ष गोचर','ಶನಿ 7.5-ವರ್ಷ ಸಂಚಾರ','శని 7.5-సంవత్సర సంచారం','சனி 7.5-ஆண்டு கோசாரம்','শনি 7.5-বছরের গোচর','शनि 7.5-वर्ष गोचर','શનિ 7.5-વર્ષ ગોચર','ശനി 7.5-വർഷ ഗോചരം','ଶନି 7.5-ବର୍ଷ ଗୋଚର','ਸ਼ਨੀ 7.5-ਸਾਲ ਗੋਚਰ','শনি 7.5-বছৰৰ গোচৰ','Tránsito de Saturno de 7.5 años','Transit de Saturne de 7.5 ans','Saturn-Transit 7.5 Jahre','Trânsito de Saturno de 7.5 anos','عبور زحل 7.5 سنة','土星7.5年トランジット','土星7.5年行运','Transit Saturnus 7.5 Tahun'],
badgeRect:['Lagna Timing','लग्न समय','ಲಗ್ನ ಸಮಯ','లగ్న సమయం','லக்ன நேரம்','লগ্ন সময়','लग्न वेळ','લગ્ન સમય','ലഗ്ന സമയം','ଲଗ୍ନ ସମୟ','ਲਗਨ ਸਮਾਂ','লগ্ন সময়','Hora del Lagna','Heure du Lagna','Lagna-Zeit','Hora do Lagna','توقيت اللاغنا','ラグナのタイミング','上升点时间','Waktu Lagna'],
badgeLal:['Vedic Remedies','वैदिक उपाय','ವೈದಿಕ ಪರಿಹಾರಗಳು','వైదిక పరిహారాలు','வேத பரிகாரங்கள்','বৈদিক প্রতিকার','वैदिक उपाय','વૈદિક ઉપાયો','വൈദിക പരിഹാരങ്ങൾ','ବୈଦିକ ଉପାୟ','ਵੈਦਿਕ ਉਪਾਅ','বৈদিক প্ৰতিকাৰ','Remedios védicos','Remèdes védiques','Vedische Heilmittel','Remédios védicos','علاجات فيدية','ヴェーダの対策','吠陀化解','Pengobatan Weda'],
badgeVastu:['Home Alignment','घर संरेखण','ಮನೆ ಹೊಂದಾಣಿಕೆ','ఇంటి అమరిక','வீட்டு அமைப்பு','বাড়ির সামঞ্জস্য','घर संरेखन','ઘર સંરેખણ','വീട് ക്രമീകരണം','ଘର ସମନ୍ୱୟ','ਘਰ ਸੰਰੇਖਣ','ঘৰৰ সামঞ্জস্য','Alineación del hogar','Alignement de la maison','Hausausrichtung','Alinhamento da casa','محاذاة المنزل','家の配置','家居方位','Penyelarasan Rumah'],
jatakaTitle:['Jataka (Life Horoscope)','जातक (जीवन कुंडली)','ಜಾತಕ (ಜೀವನ ಜಾತಕ)','జాతకం (జీవిత జాతకం)','ஜாதகம் (வாழ்க்கை ஜாதகம்)','জাতক (জীবন কুণ্ডলী)','जातक (जीवन कुंडली)','જાતક (જીવન કુંડળી)','ജാതകം (ജീവിത ജാതകം)','ଜାତକ (ଜୀବନ କୁଣ୍ଡଳୀ)','ਜਾਤਕ (ਜੀਵਨ ਕੁੰਡਲੀ)','জাতক (জীৱন কুণ্ডলী)','Jataka (horóscopo de vida)','Jataka (horoscope de vie)','Jataka (Lebenshoroskop)','Jataka (horóscopo de vida)','جاتاكا (برج الحياة)','ジャータカ（人生ホロスコープ）','Jataka（人生运势）','Jataka (Horoskop Hidup)'],
ayanLahiri:['Ayanamsha: Lahiri (Chitrapaksha)','अयनांश: Lahiri (Chitrapaksha)','ಅಯನಾಂಶ: Lahiri (Chitrapaksha)','అయనాంశం: Lahiri (Chitrapaksha)','அயனாம்சம்: Lahiri (Chitrapaksha)','অয়নাংশ: Lahiri (Chitrapaksha)','अयनांश: Lahiri (Chitrapaksha)','અયનાંશ: Lahiri (Chitrapaksha)','അയനാംശം: Lahiri (Chitrapaksha)','ଅୟନାଂଶ: Lahiri (Chitrapaksha)','ਅਯਨਾਂਸ਼: Lahiri (Chitrapaksha)','অয়নাংশ: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)','أيانامشا: Lahiri (Chitrapaksha)','アヤナムシャ: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)','Ayanamsha: Lahiri (Chitrapaksha)'],
ayanKp:['Ayanamsha: KP (Krishnamurti)','अयनांश: KP (Krishnamurti)','ಅಯನಾಂಶ: KP (Krishnamurti)','అయనాంశం: KP (Krishnamurti)','அயனாம்சம்: KP (Krishnamurti)','অয়নাংশ: KP (Krishnamurti)','अयनांश: KP (Krishnamurti)','અયનાંશ: KP (Krishnamurti)','അയനാംശം: KP (Krishnamurti)','ଅୟନାଂଶ: KP (Krishnamurti)','ਅਯਨਾਂਸ਼: KP (Krishnamurti)','অয়নাংশ: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)','أيانامشا: KP (Krishnamurti)','アヤナムシャ: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)','Ayanamsha: KP (Krishnamurti)'],
ayanRaman:['Ayanamsha: Raman','अयनांश: Raman','ಅಯನಾಂಶ: Raman','అయనాంశం: Raman','அயனாம்சம்: Raman','অয়নাংশ: Raman','अयनांश: Raman','અયનાંશ: Raman','അയനാംശം: Raman','ଅୟନାଂଶ: Raman','ਅਯਨਾਂਸ਼: Raman','অয়নাংশ: Raman','Ayanamsha: Raman','Ayanamsha: Raman','Ayanamsha: Raman','Ayanamsha: Raman','أيانامشا: Raman','アヤナムシャ: Raman','Ayanamsha: Raman','Ayanamsha: Raman'],
share:['Share','साझा करें','ಹಂಚಿಕೊಳ್ಳಿ','పంచుకోండి','பகிரவும்','শেয়ার করুন','शेअर करा','શેર કરો','പങ്കിടുക','ସେୟାର କରନ୍ତୁ','ਸਾਂਝਾ ਕਰੋ','শ্বেয়াৰ কৰক','Compartir','Partager','Teilen','Partilhar','مشاركة','共有','分享','Bagikan'],
rowRashi:['Rashi Chart (D1) & Navamsha (D9)','राशि चार्ट (D1) और नवांश (D9)','ರಾಶಿ ಚಾರ್ಟ್ (D1) ಮತ್ತು ನವಾಂಶ (D9)','రాశి చార్ట్ (D1) & నవాంశం (D9)','ராசி அட்டவணை (D1) & நவாம்சம் (D9)','রাশি চার্ট (D1) ও নবাংশ (D9)','राशी चार्ट (D1) आणि नवांश (D9)','રાશિ ચાર્ટ (D1) અને નવાંશ (D9)','രാശി ചാർട്ട് (D1) & നവാംശം (D9)','ରାଶି ଚାର୍ଟ (D1) ଓ ନବାଂଶ (D9)','ਰਾਸ਼ੀ ਚਾਰਟ (D1) ਅਤੇ ਨਵਾਂਸ਼ (D9)','ৰাশি চাৰ্ট (D1) আৰু নবাংশ (D9)','Carta Rashi (D1) y Navamsha (D9)','Carte Rashi (D1) et Navamsha (D9)','Rashi-Chart (D1) & Navamsha (D9)','Mapa Rashi (D1) e Navamsha (D9)','مخطط راشي (D1) ونافامشا (D9)','ラーシチャート (D1) とナヴァムシャ (D9)','Rashi 星盘 (D1) 与 Navamsha (D9)','Bagan Rashi (D1) & Navamsha (D9)'],
rowDegrees:['Planetary Degrees & Houses','ग्रह अंश और भाव','ಗ್ರಹ ಡಿಗ್ರಿ ಮತ್ತು ಮನೆಗಳು','గ్రహ డిగ్రీలు & భావాలు','கிரக பாகைகள் & வீடுகள்','গ্রহ ডিগ্রি ও ভাব','ग्रह अंश आणि भाव','ગ્રહ અંશ અને ભાવ','ഗ്രഹ ഡിഗ്രികളും ഭാവങ്ങളും','ଗ୍ରହ ଡିଗ୍ରୀ ଓ ଭାବ','ਗ੍ਰਹਿ ਡਿਗਰੀ ਅਤੇ ਭਾਵ','গ্ৰহ ডিগ্ৰী আৰু ভাৱ','Grados planetarios y casas','Degrés planétaires et maisons','Planetengrade & Häuser','Graus planetários e casas','درجات الكواكب والبيوت','惑星の度数とハウス','行星度数与宫位','Derajat Planet & Rumah'],
rowKp:['KP Sub-Lord Table','KP उप-स्वामी तालिका','KP ಉಪ-ಸ್ವಾಮಿ ಕೋಷ್ಟಕ','KP ఉప-అధిపతి పట్టిక','KP துணை அதிபதி அட்டவணை','KP উপ-অধিপতি তালিকা','KP उप-स्वामी तक्ता','KP ઉપ-સ્વામી કોષ્ટક','KP ഉപ-അധിപൻ പട്ടിക','KP ଉପ-ଅଧିପତି ତାଲିକା','KP ਉਪ-ਸਵਾਮੀ ਤਾਲਿਕਾ','KP উপ-অধিপতি তালিকা','Tabla KP de subseñores','Table KP des sous-seigneurs','KP Sub-Lord Tabelle','Tabela KP de subsenhores','جدول KP للحكام الفرعيين','KPサブロード表','KP 次主星表','Tabel Sub-Lord KP'],
badgeKpSystem:['KP System','KP प्रणाली','KP ವ್ಯವಸ್ಥೆ','KP వ్యవస్థ','KP முறை','KP ব্যবস্থা','KP प्रणाली','KP પ્રણાલી','KP സംവിധാനം','KP ପ୍ରଣାଳୀ','KP ਪ੍ਰਣਾਲੀ','KP ব্যৱস্থা','Sistema KP','Système KP','KP-System','Sistema KP','نظام KP','KPシステム','KP 系统','Sistem KP'],
rowVargottama:['Vargottama & Neecha Bhanga','वर्गोत्तम और नीच भंग','ವರ್ಗೋತ್ತಮ ಮತ್ತು ನೀಚ ಭಂಗ','వర్గోత్తమ & నీచ భంగం','வர்கோத்தமம் & நீச பங்கம்','বর্গোত্তম ও নীচ ভঙ্গ','वर्गोत्तम आणि नीच भंग','વર્ગોત્તમ અને નીચ ભંગ','വർഗ്ഗോത്തമവും നീച ഭംഗവും','ବର୍ଗୋତ୍ତମ ଓ ନୀଚ ଭଙ୍ଗ','ਵਰਗੋਤਮ ਅਤੇ ਨੀਚ ਭੰਗ','বৰ্গোত্তম আৰু নীচ ভংগ','Vargottama y Neecha Bhanga','Vargottama et Neecha Bhanga','Vargottama & Neecha Bhanga','Vargottama e Neecha Bhanga','فارغوتاما ونيتشا بهانغا','ヴァルゴッタマとニーチャ・バンガ','Vargottama 与 Neecha Bhanga','Vargottama & Neecha Bhanga'],
badgeYogas:['Yogas','योग','ಯೋಗಗಳು','యోగాలు','யோகங்கள்','যোগ','योग','યોગો','യോഗങ്ങൾ','ଯୋଗ','ਯੋਗ','যোগ','Yogas','Yogas','Yogas','Yogas','يوغا','ヨーガ','Yoga','Yoga'],
rowSadeMeter:['Sade Sati & Dhaiya Meter','साढ़े साती और ढैया मीटर','ಸಾಡೇ ಸಾತಿ ಮತ್ತು ಢೈಯಾ ಮೀಟರ್','ఏలినాటి శని & అర్ధాష్టమ శని మీటర్','ஏழரை சனி & அர்த்தாஷ்டம சனி மீட்டர்','সাড়ে সাতি ও ঢাইয়া মিটার','साडेसाती व ढैय्या मीटर','સાડા સાતી અને ઢૈયા મીટર','ഏഴര ശനിയും അർദ്ധാഷ്ടമ ശനിയും മീറ്റർ','ସାଢ଼େ ସାତି ଓ ଢୈୟା ମିଟର','ਸਾਢੇ ਸਾਤੀ ਅਤੇ ਢੈਯਾ ਮੀਟਰ','সাৰে সাতি আৰু ঢাইয়া মিটাৰ','Medidor Sade Sati y Dhaiya','Compteur Sade Sati et Dhaiya','Sade Sati & Dhaiya Meter','Medidor Sade Sati e Dhaiya','مقياس سادي ساتي ودايا','サデサティとダイヤメーター','Sade Sati 与 Dhaiya 计量','Meteran Sade Sati & Dhaiya'],
badgeSaturnTransit:['Saturn Transit','शनि गोचर','ಶನಿ ಸಂಚಾರ','శని సంచారం','சனி கோசாரம்','শনি গোচর','शनि गोचर','શનિ ગોચર','ശനി ഗോചരം','ଶନି ଗୋଚର','ਸ਼ਨੀ ਗੋਚਰ','শনি গোচৰ','Tránsito de Saturno','Transit de Saturne','Saturn-Transit','Trânsito de Saturno','عبور زحل','土星トランジット','土星行运','Transit Saturnus'],
rowDashaSystems:['Vimshottari · Yogini · Chara Dasha','विंशोत्तरी · योगिनी · चर दशा','ವಿಂಶೋತ್ತರಿ · ಯೋಗಿನಿ · ಚರ ದಶಾ','వింశోత్తరి · యోగిని · చర దశ','விம்சோத்தரி · யோகினி · சர தசை','বিংশোত্তরী · যোগিনী · চর দশা','विंशोत्तरी · योगिनी · चर दशा','વિંશોત્તરી · યોગિની · ચર દશા','വിംശോത്തരി · യോഗിനി · ചര ദശ','ବିଂଶୋତ୍ତରୀ · ଯୋଗିନୀ · ଚର ଦଶା','ਵਿੰਸ਼ੋਤਰੀ · ਯੋਗਿਨੀ · ਚਰ ਦਸ਼ਾ','বিংশোত্তৰী · যোগিনী · চৰ দশা','Vimshottari · Yogini · Chara Dasha','Vimshottari · Yogini · Chara Dasha','Vimshottari · Yogini · Chara Dasha','Vimshottari · Yogini · Chara Dasha','فيمشوتاري · يوغيني · تشارا دشا','ヴィムショッタリ · ヨギニ · チャラ ダシャー','Vimshottari · Yogini · Chara Dasha','Vimshottari · Yogini · Chara Dasha'],
badge3Dashas:['3 Dashas','3 दशाएँ','3 ದಶಾಗಳು','3 దశలు','3 தசைகள்','3 দশা','3 दशा','3 દશાઓ','3 ദശകൾ','3 ଦଶା','3 ਦਸ਼ਾਵਾਂ','3 দশা','3 dashas','3 dashas','3 Dashas','3 dashas','3 دشا','3つのダシャー','3 种 Dasha','3 Dasha'],
rowAshtakavarga:['Ashtakavarga & Bhinnashtakavarga','अष्टकवर्ग और भिन्नाष्टकवर्ग','ಅಷ್ಟಕವರ್ಗ ಮತ್ತು ಭಿನ್ನಾಷ್ಟಕವರ್ಗ','అష్టకవర్గం & భిన్నాష్టకవర్గం','அஷ்டகவர்க்கம் & பின்னாஷ்டகவர்க்கம்','অষ্টকবর্গ ও ভিন্নাষ্টকবর্গ','अष्टकवर्ग आणि भिन्नाष्टकवर्ग','અષ્ટકવર્ગ અને ભિન્નાષ્ટકવર્ગ','അഷ്ടകവർഗവും ഭിന്നാഷ്ടകവർഗവും','ଅଷ୍ଟକବର୍ଗ ଓ ଭିନ୍ନାଷ୍ଟକବର୍ଗ','ਅਸ਼ਟਕਵਰਗ ਅਤੇ ਭਿੰਨਾਸ਼ਟਕਵਰਗ','অষ্টকবৰ্গ আৰু ভিন্নাষ্টকবৰ্গ','Ashtakavarga y Bhinnashtakavarga','Ashtakavarga et Bhinnashtakavarga','Ashtakavarga & Bhinnashtakavarga','Ashtakavarga e Bhinnashtakavarga','أشتاكافارغا وبهيناشتاكافارغا','アシュタカヴァルガとビンナシュタカヴァルガ','Ashtakavarga 与 Bhinnashtakavarga','Ashtakavarga & Bhinnashtakavarga'],
rowBhavaChalit:['Bhava Chalit & Shodashvarga','भाव चलित और षोडशवर्ग','ಭಾವ ಚಲಿತ ಮತ್ತು ಷೋಡಶವರ್ಗ','భావ చలితం & షోడశవర్గం','பாவ சலிதம் & சோடசவர்க்கம்','ভাব চলিত ও ষোড়শবর্গ','भाव चलित आणि षोडशवर्ग','ભાવ ચલિત અને ષોડશવર્ગ','ഭാവ ചലിതവും ഷോഡശവർഗവും','ଭାବ ଚଳିତ ଓ ଷୋଡଶବର୍ଗ','ਭਾਵ ਚਲਿਤ ਅਤੇ ਸ਼ੋਡਸ਼ਵਰਗ','ভাৱ চলিত আৰু ষোড়শবৰ্গ','Bhava Chalit y Shodashvarga','Bhava Chalit et Shodashvarga','Bhava Chalit & Shodashvarga','Bhava Chalit e Shodashvarga','بهافا تشاليت وشوداشافارغا','バーヴァ・チャリットとショダシャヴァルガ','Bhava Chalit 与 Shodashvarga','Bhava Chalit & Shodashvarga'],
rowKuja:['Kuja Dosha & Vedic Remedies','कुज दोष और वैदिक उपाय','ಕುಜ ದೋಷ ಮತ್ತು ವೈದಿಕ ಪರಿಹಾರಗಳು','కుజ దోషం & వైదిక పరిహారాలు','குஜ தோஷம் & வேத பரிகாரங்கள்','কুজ দোষ ও বৈদিক প্রতিকার','कुज दोष आणि वैदिक उपाय','કુજ દોષ અને વૈદિક ઉપાયો','കുജ ദോഷവും വൈദിക പരിഹാരങ്ങളും','କୁଜ ଦୋଷ ଓ ବୈଦିକ ଉପାୟ','ਕੁਜ ਦੋਸ਼ ਅਤੇ ਵੈਦਿਕ ਉਪਾਅ','কুজ দোষ আৰু বৈদিক প্ৰতিকাৰ','Kuja Dosha y remedios védicos','Kuja Dosha et remèdes védiques','Kuja Dosha & vedische Heilmittel','Kuja Dosha e remédios védicos','كوجا دوشا والعلاجات الفيدية','クジャ・ドーシャとヴェーダの対策','Kuja Dosha 与吠陀化解','Kuja Dosha & Pengobatan Weda'],
snapshot:['Daily Cosmic Snapshot','दैनिक ब्रह्मांडीय झलक','ದೈನಂದಿನ ಕಾಸ್ಮಿಕ್ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್','రోజువారీ కాస్మిక్ స్నాప్‌షాట్','தினசரி காஸ்மிக் ஸ்னாப்ஷாட்','দৈনিক মহাজাগতিক ঝলক','दैनिक वैश्विक झलक','દૈનિક બ્રહ્માંડીય ઝલક','ദൈനംദിന കോസ്മിക് സ്നാപ്പ്ഷോട്ട്','ଦୈନିକ ମହାଜାଗତିକ ଝଲକ','ਰੋਜ਼ਾਨਾ ਬ੍ਰਹਿਮੰਡੀ ਝਲਕ','দৈনিক মহাজাগতিক আভাস','Resumen cósmico diario','Aperçu cosmique quotidien','Täglicher kosmischer Überblick','Resumo cósmico diário','لقطة كونية يومية','毎日のコズミックスナップショット','每日宇宙快照','Ringkasan Kosmik Harian'],
luckyColour:['Lucky Colour','शुभ रंग','ಅದೃಷ್ಟ ಬಣ್ಣ','అదృష్ట రంగు','அதிர்ஷ்ட நிறம்','শুভ রঙ','शुभ रंग','શુભ રંગ','ഭാഗ്യ നിറം','ଶୁଭ ରଙ୍ଗ','ਸ਼ੁਭ ਰੰਗ','শুভ ৰং','Color de la suerte','Couleur porte-bonheur','Glücksfarbe','Cor da sorte','لون الحظ','ラッキーカラー','幸运颜色','Warna Keberuntungan'],
ratingWord:['Overall Rating','कुल रेटिंग','ಒಟ್ಟು ರೇಟಿಂಗ್','మొత్తం రేటింగ్','மொத்த மதிப்பீடு','সামগ্রিক রেটিং','एकूण रेटिंग','કુલ રેટિંગ','മൊത്തം റേറ്റിംഗ്','ମୋଟ ରେଟିଂ','ਕੁੱਲ ਰੇਟਿੰਗ','মুঠ ৰেটিং','Valoración general','Note globale','Gesamtbewertung','Avaliação geral','التقييم العام','総合評価','总体评分','Peringkat Keseluruhan']};
function mk(k){const a=MK_L[k];if(!a)return k;const i=MK_LANGS.indexOf(typeof lang!='undefined'?lang:'en');return digits(i>=0&&a[i]?a[i]:a[0])}
function mkEsc(s){return (typeof esc=='function')?esc(s):String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mkBadge(tier){ // tier: '' free, or trial/level1/level2/level3
  if(!tier)return '<span class="mkBadge mkBadgeFree">'+mk('free')+'</span>';
  const name=(typeof htxt=='function')?htxt({trial:'planTrial',level1:'planLevel1',level2:'planLevel2',level3:'planLevel3'}[tier]||'planTrial'):tier;
  const locked=(typeof hasPaidTier=='function')?!hasPaidTier(tier):true;
  return '<span class="mkBadge'+(locked?' mkBadgeLock':' mkBadgeOpen')+'">'+(locked?'🔒 ':'✓ ')+mkEsc(name)+'</span>';
}
function mkTextBadge(key,tier){ // exact descriptive badge; tier only drives lock state/gate
  const locked=tier?((typeof hasPaidTier=='function')?!hasPaidTier(tier):true):false;
  return '<span class="mkBadge '+(locked?'mkBadgeLock':'mkBadgeOpen')+'" data-tier="'+mkEsc(tier||'free')+'">'+mkEsc(mk(key))+'</span>';
}

// ---------- All Tools (hubPage override) ----------
let mkToolQuery='';
// Primary 6 tiles, exact mockup order. Gates match existing setTool() reqs.
function mkPrimaryTools(){return [
 {key:'muhurat',icon:'☀',tier:'trial',badge:'badgeMuh',title:fl('muhurat'),kw:'muhurat shubha auspicious timing date wedding vehicle business griha pravesh'},
 {key:'prashna',icon:'✦',tier:'trial',badge:'badgePra',title:apf('prashna'),kw:'prashna horary 1-108 question yes no'},
 {key:'sade',icon:'♄',tier:'trial',badge:'badgeSade',title:fl('sade'),kw:'sade sati dhaiya saturn 7.5 transit shani elinati'},
 {key:'yogaTimeline',icon:'✦',tier:'',badge:'badgeYogaTimeline',title:(typeof ytl=='function'?ytl('title'):'Yoga Status & Timeline'),kw:'yoga status timeline active upcoming closed gajakesari rajayoga dhana'},
 {key:'dashaTimeline',icon:'◷',tier:'',badge:'badgeDashaTimeline',title:(typeof dtl=='function'?dtl('title'):'Dasha (Vimshottari Timeline)'),kw:'dasha vimshottari mahadasha antardasha bhukti pratyantardasha timeline active upcoming dates 120'}, 
 {key:'gandanta',icon:'🛡',tier:'',badge:'badgeGandanta',title:(typeof gdc=='function'?gdc('title'):'Gandantara (Ganda & Caution Periods)'),kw:'gandanta gandantara ganda caution dosha junction revati ashlesha jyeshtha mula magha ashwini tithi lagna ghataka chandrashtama vehicle travel water fire health dispute'},
 {key:'rectify',icon:'◷',tier:'',badge:'badgeRect',title:fl('rectify'),kw:'rectification lagna timing birth time unknown correct'},
 {key:'lal',icon:'❖',tier:'level3',badge:'badgeLal',title:ult('lal'),kw:'lal kitab vedic remedies upaya'},
 {key:'vastu',icon:'◎',tier:'level3',badge:'badgeVastu',title:ult('vastu'),kw:'vastu compass direction home alignment room'}]}
function mkMoreTools(){return [
 {type:'tool',key:'baby',icon:'☽',tier:'',title:apf('baby'),kw:'baby names nakshatra syllable'},
 {type:'tool',key:'transit2027',icon:'♃',tier:'trial',title:apf('transit2027'),kw:'2027 transit gochar saturn jupiter rahu ketu'},
 {type:'tool',key:'gem',icon:'◆',tier:'',title:apf('gem'),kw:'gemstone rudraksha ratna'},
 {type:'tool',key:'vrat',icon:'☾',tier:'',title:apf('vrat'),kw:'vrat festival calendar ekadashi'},
 {type:'tool',key:'choghadiya',icon:'◐',tier:'',title:apf('choghadiya'),kw:'choghadiya hora auspicious time'},
 {type:'tool',key:'shadbala',icon:'♂',tier:'level3',title:ult('shadbala'),kw:'shadbala planetary strength'},
 {type:'tool',key:'varshaphal',icon:'☉',tier:'level3',title:ult('varshaphal'),kw:'tajika varshaphal annual chart solar return'},
 {type:'section',key:'reports',icon:'▤',tier:'level2',title:hub('reports'),kw:'reports career wealth education marriage stock chinese'},
 {type:'section',key:'matching',icon:'♡',tier:'',title:hub('matching'),kw:'matching porutham ashtakoota love name kundali match'},
 {type:'section',key:'pathfinder',icon:'➤',tier:'level2',title:hub('pathfinder'),kw:'pathfinder lifepath questions 2027 jupiter saturn'},
 {type:'section',key:'festivals',icon:'✿',tier:'',title:hub('festivals'),kw:'festivals 2027 holidays sankranti diwali'},
 {type:'section',key:'global',icon:'◍',tier:'level3',title:apg('globalTools'),kw:'global western chinese moon phase divisional settings ayanamsha'}]}
function mkTileHTML(it,primary){
  const action=it.type=='section'?"mkOpenSection('"+it.key+"')":"mkOpenTool('"+it.key+"')";
  return '<button type="button" class="mkTile'+(primary?' mkTilePrimary':'')+'" onclick="'+action+'">'
   +'<span class="mkTileIcon" aria-hidden="true">'+it.icon+'</span>'
   +'<span class="mkTileText"><span class="mkTileTitle">'+mkEsc(it.title)+'</span>'
   +'<span class="mkTileMeta">'+(primary&&it.badge?(it.key=='yogaTimeline'?'<span class="mkBadge mkBadgeOpen">'+mkEsc(ytl('badge'))+'</span>':it.key=='dashaTimeline'?'<span class="mkBadge mkBadgeOpen">'+mkEsc(dtl('badge'))+'</span>':it.key=='gandanta'?'<span class="mkBadge mkBadgeOpen">'+mkEsc(gdc('badge'))+'</span>':mkTextBadge(it.badge,it.tier)):mkBadge(it.tier))+'</span></span>'
   +'<span class="mkTileArrow" aria-hidden="true">›</span></button>';
}
function mkCatalog(){
  const prim=mkPrimaryTools().map(function(x){return Object.assign({type:'tool',primary:true},x)});
  return prim.concat(mkMoreTools());
}
function mkSearchResultsHTML(){
  const q=mkToolQuery.trim().toLowerCase();
  if(!q)return '';
  const hits=mkCatalog().filter(function(it){
    return (it.title+' '+(it.badge?mk(it.badge):'')+' '+(it.kw||'')).toLowerCase().indexOf(q)>=0;
  });
  if(!hits.length)return '<p class="muted mkNoResults">'+mk('noResults')+'</p>';
  return '<div class="mkGrid mkGridMore">'+hits.map(function(it){return mkTileHTML(it,false)}).join('')+'</div>';
}
function mkSearchInput(v){
  mkToolQuery=String(v||'');
  const res=document.getElementById('mkSearchResults');
  const main=document.getElementById('mkToolsMain');
  if(res)res.innerHTML=mkSearchResultsHTML();
  if(main)main.style.display=mkToolQuery.trim()?'none':'';
}
function mkOpenTool(key){
  if(key=='yogaTimeline'){mkToolQuery='';openYogaTimeline();return}
  if(key=='dashaTimeline'){mkToolQuery='';openDashaTimeline();return}
 if(key=='gandanta'){mkToolQuery='';try{openGandanta()}catch(e){try{openGandantaraModal()}catch(e2){}}return}
  const it=mkCatalog().filter(function(x){return x.type=='tool'&&x.key==key})[0];
  const tier=it?it.tier:'';
  if(tier&&typeof hasPaidTier=='function'&&!hasPaidTier(tier)){
    if(typeof requirePaidPlan=='function')requirePaidPlan(tier,it?it.title:key);
    return;
  }
  mkToolQuery='';
  if(typeof apHubSection!='undefined')apHubSection='tools';
  if(typeof apTool!='undefined')apTool=key;
  if(typeof page!='undefined'&&page!='hub'&&typeof navTo=='function'){navTo('hub');return}
  if(typeof render=='function')render();
  try{scrollTo(0,0)}catch(e){}
}
function mkOpenSection(key){
  mkToolQuery='';
  // Existing setHubSection enforces section gates (reports/pathfinder L2, global L3).
  if(typeof setHubSection=='function'){setHubSection(key);return}
  if(typeof apHubSection!='undefined')apHubSection=key;
  if(typeof render=='function')render();
}
function mkHubHomeHTML(){
  const prim=mkPrimaryTools();
  return '<section class="mkTools">'
   +'<h1 class="mkTitle">✦ '+mk('toolsTitle')+'</h1>'
   +'<p class="mkSub">'+mk('toolsSub')+'</p>'
   +'<div class="mkSearchWrap"><span class="mkSearchIcon" aria-hidden="true">⌕</span>'
   +'<input id="mkSearch" class="mkSearch" type="search" autocomplete="off" placeholder="'+mkEsc(mk('searchPh'))+'" aria-label="'+mkEsc(mk('searchPh'))+'" value="'+mkEsc(mkToolQuery)+'" oninput="mkSearchInput(this.value)"></div>'
   +'<div id="mkSearchResults">'+mkSearchResultsHTML()+'</div>'
   +'<div id="mkToolsMain"'+(mkToolQuery.trim()?' style="display:none"':'')+'>'
   +'<div class="mkGrid mkGridPrimary">'+prim.map(function(it){return mkTileHTML(Object.assign({type:'tool'},it),true)}).join('')+'</div>'
   +'<h2 class="mkMoreTitle">'+mk('moreTools')+'</h2>'
   +'<div class="mkGrid mkGridMore">'+mkMoreTools().map(function(it){return mkTileHTML(it,false)}).join('')+'</div>'
   +'</div></section>';
}
if(typeof hubPage=='function'){
  const _mkHubPage=hubPage;
  hubPage=function(){
    const sec=(typeof apHubSection!='undefined')?apHubSection:'';
    const tool=(typeof apTool!='undefined')?apTool:'';
    if(sec=='tools'&&tool&&typeof toolsPage=='function')return toolsPage(); // dedicated tool + its back row
    if(sec&&sec!='tools')return _mkHubPage(); // existing section page + back to hub
    if(sec=='tools'&&!tool&&typeof apHubSection!='undefined')apHubSection='';
    return mkHubHomeHTML();
  };
}

function mkAyanHTML(){
  const mode=(typeof apAyanMode=='function')?apAyanMode():'lahiri';
  const label=mk(mode=='kp'?'ayanKp':mode=='raman'?'ayanRaman':'ayanLahiri');
  const opt=function(v,name){return '<option value="'+v+'"'+(mode==v?' selected':'')+'>'+name+'</option>'};
  return '<div class="card flAyan"><label for="mkAyanSel">'+mkEsc(label)+'</label>'
   +'<select id="mkAyanSel" onchange="setAyanMode(this.value)">'
   +opt('lahiri','Lahiri')+opt('kp','KP')+opt('raman','Raman')+'</select></div>';
}
function mkShareHTML(){
  return '<button type="button" class="ghost" onclick="openShareCard(\'jataka\')">'+mkEsc(mk('share'))+'</button>';
}
// ---------- Jataka (jatakaPage override): exact 9 collapsed rows ----------
// Existing 13 chapter cards (with their locked/free gates) and flagship rows
// are extracted from the current page HTML and nested inside the 9 rows, so
// no locked chapter body is ever generated into the page beyond what the
// existing jChapterCard gate already allows.
function mkRowHTML(icon,title,badge,body){
  return '<details class="mkRow"><summary><span class="mkRowIcon" aria-hidden="true">'+icon+'</span>'
   +'<span class="mkRowTitle">'+mkEsc(title)+'</span>'+badge
   +'<span class="mkRowArrow" aria-hidden="true">›</span></summary>'
   +'<div class="mkRowBody">'+body+'</div></details>';
}
function mkBirthLine(p){
  try{
    const c=chart(p);
    const parts=[p.name,digits(p.dob),(p.unknownTime?(typeof unknownTimeLabel=='function'?unknownTimeLabel():''):digits(p.time||'')),p.city,
      ju('lagna')+': '+rashiName(c.lagnaRashi),
      ju('moonSign')+': '+rashiName(c.rashi),
      t('nakshatra')+': '+nakName(c.nak)+' '+padaPhrase(c.pada)];
    return parts.filter(Boolean).join(' · ');
  }catch(e){return [p.name,digits(p.dob||''),p.city].filter(Boolean).join(' · ')}
}
if(typeof jatakaPage=='function'){
  const _mkJatakaPage=jatakaPage;
  jatakaPage=function(){
    const html=_mkJatakaPage();
    const p=(typeof profile=='function')?profile():null;
    if(!p||typeof document=='undefined')return html;
    try{
      const tpl=document.createElement('template');
      tpl.innerHTML=html;
      const root=tpl.content.querySelector('.jataka');
      if(!root)return html;
      const chapters={};
      root.querySelectorAll('details.jChapter').forEach(function(el){
        const n=parseInt(String(el.id||'').replace('jch',''),10);
        if(n>=1&&n<=13)chapters[n]=el.outerHTML;
      });
      if(Object.keys(chapters).length!=13)return html; // safe fallback: original page
      const flRows=[];
      root.querySelectorAll('.flJataka > details.flRow').forEach(function(el){flRows.push(el.outerHTML)});
      // flRows order from flagship wrapper: KP, Strength, Sade, Dasha Systems
      const kpRow=flRows[0]||'',strengthRow=flRows[1]||'',sadeRow=flRows[2]||'',dashaRow=flRows[3]||'';
      const others=[];
      root.querySelectorAll(':scope > details.clickRow').forEach(function(el){
        if(!el.classList.contains('jChapter'))others.push(el.outerHTML);
      });
      // others order: cover, snapshot, toc, disclaimer (AstroPulse)
      const coverRow=others[0]||'',snapRow=others[1]||'',tocRow=others[2]||'',noteRow=others[3]||'';
      const actionsEl=root.querySelector('.jActions');
      let actions='';
      if(actionsEl){
        const clone=actionsEl.cloneNode(true);
        clone.querySelectorAll('button').forEach(function(b){
          if(String(b.getAttribute('onclick')||'').indexOf('openShareCard')>=0)b.remove();
        });
        actions=clone.outerHTML;
      }
      const ch=function(){return Array.prototype.slice.call(arguments).map(function(n){return chapters[n]||''}).join('')};
      // Exact nesting: 1 cover/snapshot/toc, 2 ch13+1+2, 3 KP, 4 strength,
      // 5 sade+ch12, 6 dasha+ch4/5/6, 7 ch11, 8 ch3, 9 ch7/8/9/10.
      // Chapter/flagship bodies are reused as generated, so their existing
      // locked gates still withhold locked bodies (no locked leak).
      const rows=[
        mkRowHTML('☉',mk('rowRashi'),'',coverRow+snapRow+tocRow),
        mkRowHTML('☽',mk('rowDegrees'),'',ch(13,1,2)),
        mkRowHTML('▤',mk('rowKp'),mkTextBadge('badgeKpSystem','level3'),kpRow),
        mkRowHTML('✦',mk('rowVargottama'),mkTextBadge('badgeYogas','level1'),strengthRow),
        mkRowHTML('♄',mk('rowSadeMeter'),mkTextBadge('badgeSaturnTransit','trial'),sadeRow+ch(12)),
        mkRowHTML('◷',mk('rowDashaSystems'),mkTextBadge('badge3Dashas','level3'),dashaRow+ch(4,5,6)),
        mkRowHTML('♃',mk('rowAshtakavarga'),'',ch(11)),
        mkRowHTML('⌂',mk('rowBhavaChalit'),'',ch(3)),
        mkRowHTML('♂',mk('rowKuja'),'',ch(7,8,9,10))
      ].join('');
      const birthLine=mkBirthLine(p);
      return '<div class="jataka mkJataka">'
       +'<h1 class="mkTitle">'+mkEsc(mk('jatakaTitle'))+'</h1>'
       +'<p class="mkSub">'+mk('jatakaSub')+'</p>'
       +'<div class="mkControls noPrint"><div class="mkAyan">'+mkAyanHTML()+'</div><div class="mkShareBtn">'+mkShareHTML()+'</div></div>'
       +'<p class="mkBirthLine" title="'+mkEsc(birthLine)+'">'+mkEsc(birthLine)+'</p>'
       +actions
       +'<section class="mkRows">'+rows+'</section>'
       +noteRow
       +actions
       +'</div>';
    }catch(e){return html}
  };
}
// TOC / snapshot chapter jumps must open the containing mockup row first.
if(typeof jGoChapter=='function'){
  const _mkGoChapter=jGoChapter;
  jGoChapter=function(n){
    try{
      const el=document.getElementById('jch'+n);
      let a=el?el.parentElement:null;
      while(a){if(a.tagName=='DETAILS')a.open=true;a=a.parentElement}
    }catch(e){}
    return _mkGoChapter(n);
  };
}

// ---------- Share card override: 1080x1920 obsidian / gold mandala ----------
function mkFitFont(x,text,maxWidth,weight,size,family){
  let s=size;
  x.font=weight+' '+s+'px '+family;
  while(s>28&&x.measureText(text).width>maxWidth){s-=4;x.font=weight+' '+s+'px '+family}
  return s;
}
function mkColourHex(name){
  const map={red:'#c0392b',orange:'#e67e22',yellow:'#f2c94c',gold:'#c99738',green:'#27ae60',blue:'#2e6fd8',white:'#fbf6ec',cream:'#f5e6c4',pink:'#e88bb0',purple:'#8e5bb5',brown:'#8a5a2b',black:'#222222',grey:'#9aa0a6',gray:'#9aa0a6',copper:'#b87333',maroon:'#6b141a',silver:'#cfd6e4'};
  const s=String(name||'').toLowerCase();
  for(const k in map)if(s.indexOf(k)>=0)return map[k];
  return '#f2c94c';
}
function mkDrawMandala(x,cx,cy,R){
  const gold='#c99738',bright='#f2c94c';
  x.save();
  // deterministic star field
  for(let i=0;i<140;i++){
    const sx=((i*137.508)%1)*1080,sy=((i*0.6180339887)%1)*1920,r=0.6+((i*37)%10)/10*2.2;
    x.globalAlpha=0.25+((i*53)%10)/10*0.6;x.fillStyle=bright;
    x.beginPath();x.arc(sx,sy,r,0,Math.PI*2);x.fill();
  }
  x.globalAlpha=1;
  // concentric rings
  [R,R*0.86,R*0.62,R*0.44,R*0.30].forEach(function(r,i){
    x.strokeStyle=i%2?'rgba(242,201,76,.55)':gold;x.lineWidth=i==0?5:2.5;
    x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.stroke();
  });
  // petals
  x.strokeStyle='rgba(201,151,56,.75)';x.lineWidth=2.5;
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    x.beginPath();
    x.ellipse(cx+Math.cos(a)*R*0.53,cy+Math.sin(a)*R*0.53,R*0.16,R*0.055,a,0,Math.PI*2);
    x.stroke();
  }
  // 12 zodiac sectors + glyphs
  const glyphs=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
  x.textAlign='center';x.textBaseline='middle';
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6-Math.PI/2;
    x.strokeStyle='rgba(242,201,76,.5)';x.lineWidth=2;
    x.beginPath();
    x.moveTo(cx+Math.cos(a)*R*0.62,cy+Math.sin(a)*R*0.62);
    x.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);
    x.stroke();
    const ga=a+Math.PI/12;
    x.fillStyle=bright;x.font='64px Georgia,serif';
    x.fillText(glyphs[i],cx+Math.cos(ga)*R*0.74,cy+Math.sin(ga)*R*0.74);
    x.fillStyle=gold;
    x.beginPath();x.arc(cx+Math.cos(a)*R*0.93,cy+Math.sin(a)*R*0.93,6,0,Math.PI*2);x.fill();
  }
  // centre sun / moon
  x.fillStyle=bright;x.font='150px Georgia,serif';
  x.fillText('☉',cx,cy-6);
  x.font='54px Georgia,serif';x.fillStyle='#fbf6ec';
  x.fillText('✦ ☽ ✦',cx,cy+R*0.30);
  x.restore();
}
openShareCard=function(kind){
  const p=(typeof profile=='function')?profile():null;
  if(!p){if(typeof showToast=='function')showToast(t('fillProfile'));return}
  const c=chart(p);
  let h=null;try{h=horo('daily')}catch(e){}
  const rating=(h&&h.report&&typeof h.report.rating=='number')?h.report.rating:0;
  const luckyColour=h?h.color:'';
  const luckyNum=h?h.lucky:null;
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;
  const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,0,1920);
  g.addColorStop(0,'#0b0b14');g.addColorStop(.55,'#07070d');g.addColorStop(1,'#120a10');
  x.fillStyle=g;x.fillRect(0,0,1080,1920);
  mkDrawMandala(x,540,695,355);
  // gold double frame
  x.strokeStyle='#c99738';x.lineWidth=8;x.strokeRect(44,44,992,1832);
  x.strokeStyle='rgba(242,201,76,.55)';x.lineWidth=2.5;x.strokeRect(72,72,936,1776);
  // watermark (diagonal, translucent)
  x.save();x.translate(540,960);x.rotate(-Math.PI/7);
  x.globalAlpha=0.07;x.fillStyle='#f2c94c';x.textAlign='center';x.textBaseline='middle';
  x.font='700 150px Georgia,serif';
  x.fillText('AstroPulse',0,-420);x.fillText('AstroPulse',0,0);x.fillText('AstroPulse',0,420);
  x.restore();x.globalAlpha=1;
  x.textAlign='center';x.textBaseline='alphabetic';
  // header
  x.fillStyle='#f2c94c';x.font='700 84px Georgia,serif';
  x.fillText('✦ AstroPulse ✦',540,190);
  mkFitFont(x,mk('snapshot'),900,'700',72,'Georgia,serif');
  x.fillStyle='#fbf6ec';x.fillText(mk('snapshot'),540,292);
  x.font='italic 46px Georgia,serif';x.fillStyle='rgba(251,246,236,.85)';
  x.fillText(digits(fmtISTDate(new Date())),540,362);
  mkFitFont(x,String(p.name||''),900,'700',76,'Georgia,serif');
  x.fillStyle='#f2c94c';x.fillText(String(p.name||''),540,1135);
  // data box: Lagna / Rashi / Nakshatra (+ match score when relevant)
  const rows=[
    [vedicLabel('lagna'),rashiName(c.lagnaRashi)],
    [t('janmaRashi'),rashiName(c.rashi)],
    [t('nakshatra'),nakName(c.nak)+' '+padaPhrase(c.pada)]
  ];
  if(kind=='match'&&typeof window!='undefined'&&window._matchScore!=null)
    rows.push([t('match'),num(window._matchScore)+' / 36']);
  const boxX=140,boxW=800,boxY=1185,rowH=80,boxH=rows.length*rowH+30;
  x.save();
  x.fillStyle='rgba(10,10,20,.72)';
  x.strokeStyle='#c99738';x.lineWidth=3;
  if(x.roundRect){x.beginPath();x.roundRect(boxX,boxY,boxW,boxH,28);x.fill();x.stroke()}
  else{x.fillRect(boxX,boxY,boxW,boxH);x.strokeRect(boxX,boxY,boxW,boxH)}
  rows.forEach(function(r,i){
    const y=boxY+58+i*rowH;
    x.textAlign='left';x.fillStyle='rgba(242,201,76,.95)';
    mkFitFont(x,r[0],330,'700',44,'Georgia,serif');
    x.fillText(r[0],boxX+44,y);
    x.textAlign='right';x.fillStyle='#fbf6ec';
    mkFitFont(x,String(r[1]),430,'700',48,'Georgia,serif');
    x.fillText(String(r[1]),boxX+boxW-44,y);
    if(i<rows.length-1){
      x.strokeStyle='rgba(201,151,56,.35)';x.lineWidth=1.5;
      x.beginPath();x.moveTo(boxX+44,y+30);x.lineTo(boxX+boxW-44,y+30);x.stroke();
    }
  });
  x.restore();
  // rating stars (rating is /10 -> 5 stars)
  const starsY=boxY+boxH+92;
  const filled=Math.max(0,Math.min(5,Math.round(rating/2)));
  x.textAlign='center';x.font='92px Georgia,serif';
  let starStr='';
  for(let i=0;i<5;i++)starStr+=(i<filled?'★':'☆');
  x.fillStyle='#f2c94c';x.fillText(starStr,540,starsY);
  x.font='700 46px Georgia,serif';x.fillStyle='#fbf6ec';
  x.fillText(mk('ratingWord')+': '+digits(rating.toFixed(1))+' / 10',540,starsY+66);
  // lucky colour (+ number)
  const ly=starsY+150;
  x.beginPath();x.arc(300,ly-20,30,0,Math.PI*2);
  x.fillStyle=mkColourHex(luckyColour);x.fill();
  x.strokeStyle='#c99738';x.lineWidth=3;x.stroke();
  x.textAlign='left';x.fillStyle='#fbf6ec';
  const luckyText=mk('luckyColour')+': '+luckyColour+(luckyNum!=null?'  ·  '+num(luckyNum):'');
  mkFitFont(x,luckyText,560,'700',50,'Georgia,serif');
  x.fillText(luckyText,352,ly);
  // footer watermark line
  x.textAlign='center';x.font='700 48px Georgia,serif';x.fillStyle='rgba(242,201,76,.92)';
  x.fillText('✦ astropulseblr.vercel.app ✦',540,1832);
  cv.toBlob(function(blob){
    _shareBlob=blob;
    if(_shareUrl)URL.revokeObjectURL(_shareUrl);
    _shareUrl=URL.createObjectURL(blob);
    let el=document.getElementById('shareCardModal');
    if(!el){el=document.createElement('div');el.id='shareCardModal';document.body.appendChild(el)}
    apModalBeforeOpen('shareCard',function(){openShareCard(kind)});el.innerHTML='<div class="modalOverlay" role="dialog" aria-modal="true" aria-label="'+mkEsc(fl('shareCard'))+'" onclick="if(event.target==this)closeShareCard()"><div class="modalBox shareCardBox">'
     +apModalBackHTML()+'<button type="button" class="modalClose ghost" aria-label="'+mkEsc(gtxt('close'))+'" onclick="closeShareCard()">✕</button>'
     +'<h2>📤 '+fl('shareCard')+'</h2><img class="shareCardImg" src="'+_shareUrl+'" alt="AstroPulse">'
     +'<p><a href="'+_shareUrl+'" download="AstroPulse-Share-Card.png"><button type="button">'+fl('downloadPng')+'</button></a> '
     +'<button type="button" class="ghost" onclick="shareCardWhats()">'+fl('shareWa')+'</button></p></div></div>';
    document.body.classList.add('modalOpen');
  },'image/png');
};

// ---------- Pricing: add Free ₹0 tier before existing paid tiers ----------
if(typeof pricingCardsHTML=='function'){
  const _mkPricingCardsHTML=pricingCardsHTML;
  pricingCardsHTML=function(highlight){
    const html=_mkPricingCardsHTML(highlight);
    if(html.indexOf('data-tier="free"')>=0)return html;
    let rank=0;try{rank=(typeof paidTierRank=='function')?paidTierRank():0}catch(e){}
    const isCurrent=rank<=0;
    const freeCard='<article class="priceTier mkFreeTier" data-tier="free">'
     +'<span class="tierBadge mkFreeBadge">'+mk('forever')+'</span>'
     +'<h3>'+mk('free')+'</h3>'
     +'<div class="priceAmt">₹'+num(0)+'</div>'
     +'<p class="muted">'+((typeof htxt=='function')?htxt('validity'):'Validity')+': '+mk('forever')+'</p>'
     +'<ul><li>✓ '+mk('freeF1')+'</li><li>✓ '+mk('freeF2')+'</li><li>✓ '+mk('freeF3')+'</li><li>✓ '+mk('freeF4')+'</li></ul>'
     +(isCurrent
       ?'<button type="button" disabled>'+((typeof htxt=='function')?htxt('currentPlan'):'Current Plan')+'</button>'
       :'<button type="button" class="ghost" onclick="closePricing()">'+mk('included')+'</button>')
     +'</article>';
    return html.replace('<div class="pricingGrid">','<div class="pricingGrid">'+freeCard);
  };
}
// ---------- Bottom nav: gold active indicator dot ----------
// Existing nav() already marks the active button .on and the header avatar
// already has its gold ring; CSS draws the dot under the active item. This
// wrapper only adds aria-current for accessibility.
if(typeof nav=='function'){
  const _mkNav=nav;
  nav=function(){
    _mkNav();
    try{
      document.querySelectorAll('#nav button').forEach(function(b){
        if(b.classList.contains('on'))b.setAttribute('aria-current','page');
        else b.removeAttribute('aria-current');
      });
    }catch(e){}
  };
}
