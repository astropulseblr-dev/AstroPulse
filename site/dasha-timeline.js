// AstroPulse Dasha (Vimshottari Timeline) — exact birth Moon balance, 120 years.
const DT_LANGS=['en','hi','kn','te','ta','bn','mr','gu','ml','or','pa','as','es','fr','de','pt','ar','ja','zh','id'];
const DT_L={
title:['Dasha (Vimshottari Timeline)','दशा (विम्शोत्तरी समयरेखा)','ದಶೆ (ವಿಂಶೋತ್ತರಿ ಕಾಲರೇಖೆ)','దశ (వింశోత్తరి కాలరేఖ)','தசை (விம்சோத்தரி காலவரிசை)','দশা (বিংশোত্তরী সময়রেখা)','दशा (विंशोत्तरी कालरेषा)','દશા (વિંશોત્તરી સમયરેખા)','ദശ (വിംശോത്തരി കാലരേഖ)','ଦଶା (ବିଂଶୋତ୍ତରୀ ସମୟରେଖା)','ਦਸ਼ਾ (ਵਿੰਸ਼ੋਤਰੀ ਸਮਾਂਰੇਖਾ)','দশা (বিংশোত্তৰী সময়ৰেখা)','Dasha (cronología Vimshottari)','Dasha (chronologie Vimshottari)','Dasha (Vimshottari-Zeitlinie)','Dasha (cronologia Vimshottari)','الدشا (الجدول الزمني فيمشوتاري)','ダシャー（ヴィムショッタリ年表）','Dasha（Vimshottari 时间线）','Dasha (Linimasa Vimshottari)'],
badge:['Active · Upcoming · Dates','सक्रिय · आगामी · तिथियाँ','ಸಕ್ರಿಯ · ಮುಂದಿನ · ದಿನಾಂಕಗಳು','సక్రియం · రాబోయే · తేదీలు','செயலில் · வரவிருக்கும் · தேதிகள்','সক্রিয় · আসন্ন · তারিখ','सक्रिय · आगामी · तारखा','સક્રિય · આગામી · તારીખો','സജീവം · വരാനിരിക്കുന്നത് · തീയതികൾ','ସକ୍ରିୟ · ଆଗାମୀ · ତାରିଖ','ਸਰਗਰਮ · ਆਉਣ ਵਾਲਾ · ਤਾਰੀਖਾਂ','সক্ৰিয় · আগন্তুক · তাৰিখ','Activo · Próximo · Fechas','Actif · À venir · Dates','Aktiv · Bevorstehend · Daten','Ativo · Próximo · Datas','نشط · قادم · تواريخ','現在 · 今後 · 日付','当前 · 即将到来 · 日期','Aktif · Mendatang · Tanggal'],
activeNext:['🟢 Active & Next','🟢 सक्रिय और अगला','🟢 ಸಕ್ರಿಯ ಮತ್ತು ಮುಂದಿನ','🟢 సక్రియం & తదుపరి','🟢 செயலில் & அடுத்தது','🟢 সক্রিয় ও পরবর্তী','🟢 सक्रिय आणि पुढील','🟢 સક્રિય અને આગળ','🟢 സജീവവും അടുത്തതും','🟢 ସକ୍ରିୟ ଓ ପରବର୍ତ୍ତୀ','🟢 ਸਰਗਰਮ ਅਤੇ ਅਗਲਾ','🟢 সক্ৰিয় আৰু পৰৱৰ্তী','🟢 Activo y siguiente','🟢 Actif et suivant','🟢 Aktiv & Nächstes','🟢 Ativo e próximo','🟢 نشط والتالي','🟢 現在と次','🟢 当前与下一个','🟢 Aktif & Berikutnya'],
coming:['🟡 Coming Dashas','🟡 आने वाली दशाएँ','🟡 ಬರುವ ದಶೆಗಳು','🟡 రాబోయే దశలు','🟡 வரும் தசைகள்','🟡 আসন্ন দশা','🟡 येणाऱ्या दशा','🟡 આવતી દશાઓ','🟡 വരാനിരിക്കുന്ന ദശകൾ','🟡 ଆସୁଥିବା ଦଶା','🟡 ਆਉਣ ਵਾਲੀਆਂ ਦਸ਼ਾਵਾਂ','🟡 আহিবলগীয়া দশা','🟡 Dashas próximos','🟡 Dashas à venir','🟡 Kommende Dashas','🟡 Dashas próximos','🟡 الدشات القادمة','🟡 今後のダシャー','🟡 即将到来的 Dasha','🟡 Dasha Mendatang'],
full:['📅 Full 120-Yr Timeline','📅 पूर्ण 120-वर्ष समयरेखा','📅 ಪೂರ್ಣ 120-ವರ್ಷ ಕಾಲರೇಖೆ','📅 పూర్తి 120-సంవత్సరాల కాలరేఖ','📅 முழு 120-ஆண்டு காலவரிசை','📅 পূর্ণ 120-বছরের সময়রেখা','📅 पूर्ण 120-वर्ष कालरेषा','📅 સંપૂર્ણ 120-વર્ષ સમયરેખા','📅 പൂർണ്ണ 120-വർഷ കാലരേഖ','📅 ପୂର୍ଣ୍ଣ 120-ବର୍ଷ ସମୟରେଖା','📅 ਪੂਰੀ 120-ਸਾਲ ਸਮਾਂਰੇਖਾ','📅 সম্পূৰ্ণ 120-বছৰীয়া সময়ৰেখা','📅 Cronología completa de 120 años','📅 Chronologie complète de 120 ans','📅 Volle 120-Jahre-Zeitlinie','📅 Cronologia completa de 120 anos','📅 جدول زمني كامل 120 عامًا','📅 120年全体の年表','📅 完整120年时间线','📅 Linimasa Penuh 120 Tahun'],
activeNow:['Active Dasha Right Now','अभी सक्रिय दशा','ಈಗ ಸಕ್ರಿಯ ದಶೆ','ఇప్పుడు సక్రియ దశ','இப்போது செயலில் உள்ள தசை','এখন সক্রিয় দশা','आता सक्रिय दशा','હમણાં સક્રિય દશા','ഇപ്പോൾ സജീവമായ ദശ','ଏବେ ସକ୍ରିୟ ଦଶା','ਹੁਣ ਸਰਗਰਮ ਦਸ਼ਾ','এতিয়া সক্ৰিয় দশা','Dasha activo ahora','Dasha actif maintenant','Aktives Dasha jetzt','Dasha ativo agora','الدشا النشط الآن','現在のダシャー','当前 Dasha','Dasha Aktif Sekarang'],
maha:['Mahadasha','महादशा','ಮಹಾದಶೆ','మహాదశ','மகாதசை','মহাদশা','महादशा','મહાદશા','മഹാദശ','ମହାଦଶା','ਮਹਾਦਸ਼ਾ','মহাদশা','Mahadasha','Mahadasha','Mahadasha','Mahadasha','ماهادشا','マハーダシャー','Mahadasha','Mahadasha'],
antar:['Antardasha (Bhukti)','अंतर्दशा (भुक्ति)','ಅಂತರ್ದಶೆ (ಭುಕ್ತಿ)','అంతర్దశ (భుక్తి)','அந்தர்தசை (புக்தி)','অন্তর্দশা (ভুক্তি)','अंतर्दशा (भुक्ती)','અંતર્દશા (ભુક્તિ)','അന്തർദശ (ഭുക്തി)','ଅନ୍ତର୍ଦଶା (ଭୁକ୍ତି)','ਅੰਤਰਦਸ਼ਾ (ਭੁਕਤੀ)','অন্তৰ্দশা (ভুক্তি)','Antardasha (Bhukti)','Antardasha (Bhukti)','Antardasha (Bhukti)','Antardasha (Bhukti)','أنتاردشا (بهوكتي)','アンタルダシャー（ブクティ）','Antardasha（Bhukti）','Antardasha (Bhukti)'],
pratyantar:['Pratyantardasha','प्रत्यंतर्दशा','ಪ್ರತ್ಯಂತರ್ದಶೆ','ప్రత్యంతర్దశ','பிரத்யந்தர்தசை','প্রত্যস্তর্দশা','प्रत्यंतरदशा','પ્રત્યંતર્દશા','പ്രത്യന്തർദശ','ପ୍ରତ୍ୟନ୍ତର୍ଦଶା','ਪ੍ਰਤਯੰਤਰਦਸ਼ਾ','প্ৰত্যন্তৰ্দশা','Pratyantardasha','Pratyantardasha','Pratyantardasha','Pratyantardasha','براتيانتاردشا','プラティアンタルダシャー','Pratyantardasha','Pratyantardasha'],
guidance:['Simple Guidance','सरल मार्गदर्शन','ಸರಳ ಮಾರ್ಗದರ್ಶನ','సరళ మార్గదర్శనం','எளிய வழிகாட்டுதல்','সহজ নির্দেশনা','सोपे मार्गदर्शन','સરળ માર્ગદર્શન','ലളിത മാർഗ്ഗനിർദ്ദേശം','ସରଳ ମାର୍ଗଦର୍ଶନ','ਸਧਾਰਨ ਮਾਰਗਦਰਸ਼ਨ','সৰল নিৰ্দেশনা','Guía sencilla','Guide simple','Einfache Anleitung','Orientação simples','إرشاد بسيط','簡単な指針','简单指导','Panduan Sederhana'],
nextAntars:['Next Antardashas','अगली अंतर्दशाएँ','ಮುಂದಿನ ಅಂತರ್ದಶೆಗಳು','తదుపరి అంతర్దశలు','அடுத்த அந்தர்தசைகள்','পরবর্তী অন্তর্দশা','पुढील अंतर्दशा','આગળની અંતર્દશાઓ','അടുത്ത അന്തർദശകൾ','ପରବର୍ତ୍ତୀ ଅନ୍ତର୍ଦଶା','ਅਗਲੀਆਂ ਅੰਤਰਦਸ਼ਾਵਾਂ','পৰৱৰ্তী অন্তৰ্দশা','Antardashas siguientes','Antardashas suivants','Nächste Antardashas','Antardashas seguintes','الأنتاردشات التالية','次のアンタルダシャー','下一个 Antardasha','Antardasha Berikutnya'],
upcomingMaha:['Upcoming Mahadashas','आगामी महादशाएँ','ಮುಂದಿನ ಮಹಾದಶೆಗಳು','రాబోయే మహాదశలు','வரவிருக்கும் மகாதசைகள்','আসন্ন মহাদশা','आगामी महादशा','આગામી મહાદશાઓ','വരാനിരിക്കുന്ന മഹാദശകൾ','ଆଗାମୀ ମହାଦଶା','ਆਉਣ ਵਾਲੀਆਂ ਮਹਾਦਸ਼ਾਵਾਂ','আগন্তুক মহাদশা','Mahadashas próximos','Mahadashas à venir','Bevorstehende Mahadashas','Mahadashas próximos','الماهادشات القادمة','今後のマハーダシャー','即将到来的 Mahadasha','Mahadasha Mendatang'],
remaining:['remaining','शेष','ಉಳಿದಿದೆ','మిగిలింది','மீதம்','বাকি','उरलेले','બાકી','ബാക്കി','ବାକି','ਬਾਕੀ','বাকী','restante','restant','verbleibend','restante','متبقي','残り','剩余','tersisa'],
years:['Years','वर्ष','ವರ್ಷಗಳು','సంవత్సరాలు','ஆண்டுகள்','বছর','वर्षे','વર્ષ','വർഷങ്ങൾ','ବର୍ଷ','ਸਾਲ','বছৰ','Años','Ans','Jahre','Anos','سنوات','年','年','Tahun'],
year:['Year','वर्ष','ವರ್ಷ','సంవత్సరం','ஆண்டு','বছর','वर्ष','વર્ષ','വർഷം','ବର୍ଷ','ਸਾਲ','বছৰ','Año','An','Jahr','Ano','سنة','年','年','Tahun'],
months:['months','महीने','ತಿಂಗಳುಗಳು','నెలలు','மாதங்கள்','মাস','महिने','મહિના','മാസങ്ങൾ','ମାସ','ਮਹੀਨੇ','মাহ','meses','mois','Monate','meses','أشهر','か月','个月','bulan'],
days:['days','दिन','ದಿನಗಳು','రోజులు','நாட்கள்','দিন','दिवस','દિવસ','ദിവസങ്ങൾ','ଦିନ','ਦਿਨ','দিন','días','jours','Tage','dias','أيام','日','天','hari'],
janma:['Janma Nakshatra','जन्म नक्षत्र','ಜನ್ಮ ನಕ್ಷತ್ರ','జన్మ నక్షత్రం','ஜன்ம நட்சத்திரம்','জন্ম নক্ষত্র','जन्म नक्षत्र','જન્મ નક્ષત્ર','ജന്മ നക്ഷത്രം','ଜନ୍ମ ନକ୍ଷତ୍ର','ਜਨਮ ਨਕਸ਼ਤਰ','জন্ম নক্ষত্ৰ','Nakshatra de nacimiento','Nakshatra de naissance','Geburts-Nakshatra','Nakshatra de nascimento','ناكشاترا الميلاد','出生ナクシャトラ','出生 Nakshatra','Nakshatra Kelahiran'],
pada:['Pada','पाद','ಪಾದ','పాదం','பாதம்','পাদ','पाद','પાદ','പാദം','ପାଦ','ਪਾਦ','পাদ','Pada','Pada','Pada','Pada','بادا','パダ','Pada','Pada'],
profile:['Add your birth profile first.','पहले अपना जन्म प्रोफ़ाइल जोड़ें।','ಮೊದಲು ನಿಮ್ಮ ಜನ್ಮ ಪ್ರೊಫೈಲ್ ಸೇರಿಸಿ.','ముందు మీ జన్మ ప్రొఫైల్ జోడించండి.','முதலில் உங்கள் பிறப்பு சுயவிவரத்தைச் சேர்க்கவும்.','প্রথমে আপনার জন্ম প্রোফাইল যোগ করুন।','आधी तुमची जन्म प्रोफाइल जोडा.','પહેલા તમારી જન્મ પ્રોફાઇલ ઉમેરો.','ആദ്യം നിങ്ങളുടെ ജനന പ്രൊഫൈൽ ചേർക്കുക.','ପ୍ରଥମେ ଆପଣଙ୍କ ଜନ୍ମ ପ୍ରୋଫାଇଲ୍ ଯୋଡନ୍ତୁ।','ਪਹਿਲਾਂ ਆਪਣੀ ਜਨਮ ਪ੍ਰੋਫਾਈਲ ਜੋੜੋ।','প্ৰথমে আপোনাৰ জন্ম প্ৰফাইল যোগ কৰক।','Añade primero tu perfil de nacimiento.','Ajoutez d’abord votre profil de naissance.','Fügen Sie zuerst Ihr Geburtsprofil hinzu.','Adicione primeiro seu perfil de nascimento.','أضف ملف ميلادك أولاً.','まず出生プロフィールを追加してください。','请先添加出生资料。','Tambahkan profil kelahiran Anda terlebih dahulu.'],
loading:['Calculating your exact Dasha…','आपकी सटीक दशा गणना हो रही है…','ನಿಮ್ಮ ನಿಖರ ದಶೆಯನ್ನು ಲೆಕ್ಕಿಸಲಾಗುತ್ತಿದೆ…','మీ ఖచ్చితమైన దశను లెక్కిస్తోంది…','உங்கள் சரியான தசை கணக்கிடப்படுகிறது…','আপনার সঠিক দশা গণনা করা হচ্ছে…','तुमची अचूक दशा मोजत आहे…','તમારી ચોક્કસ દશા ગણાઈ રહી છે…','നിങ്ങളുടെ കൃത്യമായ ദശ കണക്കാക്കുന്നു…','ଆପଣଙ୍କ ସଠିକ୍ ଦଶା ଗଣନା ହେଉଛି…','ਤੁਹਾਡੀ ਸਹੀ ਦਸ਼ਾ ਗਿਣੀ ਜਾ ਰਹੀ ਹੈ…','আপোনাৰ সঠিক দশা গণনা কৰা হৈছে…','Calculando tu Dasha exacto…','Calcul de votre Dasha exact…','Ihr genaues Dasha wird berechnet…','Calculando seu Dasha exato…','جارٍ حساب الدشا الدقيق…','正確なダシャーを計算中…','正在计算您的确切 Dasha…','Menghitung Dasha tepat Anda…'],
guide:['{planet} brings focus to {owned}. In your chart it sits in {placed}, so steady choices there matter most. The {antar} sub-period adds focus to {antarFocus}; move calmly, one priority at a time.','{planet} {owned} पर ध्यान लाता है। आपकी कुंडली में यह {placed} में है, इसलिए वहाँ स्थिर निर्णय सबसे महत्वपूर्ण हैं। {antar} उप-अवधि {antarFocus} पर ध्यान जोड़ती है; शांत रहकर एक समय में एक प्राथमिकता लें।','{planet} {owned} ಮೇಲೆ ಗಮನ ತರುತ್ತದೆ. ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ ಇದು {placed} ನಲ್ಲಿದೆ, ಆದ್ದರಿಂದ ಅಲ್ಲಿ ಸ್ಥಿರ ನಿರ್ಧಾರಗಳು ಮುಖ್ಯ. {antar} ಉಪ-ಅವಧಿ {antarFocus} ಮೇಲೆ ಗಮನ ಹೆಚ್ಚಿಸುತ್ತದೆ; ಶಾಂತವಾಗಿ ಒಂದೇ ಆದ್ಯತೆಯಿಂದ ಮುಂದುವರಿಯಿರಿ.','{planet} {owned} పై దృష్టి తెస్తుంది. మీ జాతకంలో ఇది {placed} లో ఉంది, కాబట్టి అక్కడ స్థిర నిర్ణయాలు ముఖ్యం. {antar} ఉప-కాలం {antarFocus} పై దృష్టి పెంచుతుంది; ప్రశాంతంగా ఒక ప్రాధాన్యతతో ముందుకు సాగండి.','{planet} {owned} மீது கவனம் கொண்டுவருகிறது. உங்கள் ஜாதகத்தில் இது {placed} இல் உள்ளது, எனவே அங்கு நிலையான முடிவுகள் முக்கியம். {antar} துணைக்காலம் {antarFocus} மீது கவனத்தைச் சேர்க்கிறது; அமைதியாக ஒரு முன்னுரிமையுடன் செல்லுங்கள்.','{planet} {owned} বিষয়ে মনোযোগ আনে। আপনার কুণ্ডলীতে এটি {placed} এ আছে, তাই সেখানে স্থির সিদ্ধান্ত সবচেয়ে গুরুত্বপূর্ণ। {antar} উপ-সময় {antarFocus} বিষয়ে মনোযোগ যোগ করে; শান্তভাবে একবারে একটি অগ্রাধিকার নিন।','{planet} {owned} वर लक्ष आणतो. तुमच्या कुंडलीत तो {placed} मध्ये आहे, म्हणून तेथील स्थिर निर्णय सर्वात महत्त्वाचे आहेत. {antar} उप-काळ {antarFocus} वर लक्ष वाढवतो; शांतपणे एका वेळी एक प्राधान्य घ्या.','{planet} {owned} પર ધ્યાન લાવે છે. તમારી કુંડળીમાં તે {placed} માં છે, તેથી ત્યાં સ્થિર નિર્ણયો સૌથી મહત્વના છે. {antar} પેટા-સમય {antarFocus} પર ધ્યાન ઉમેરે છે; શાંતિથી એક સમયે એક પ્રાથમિકતા લો.','{planet} {owned} ലേക്ക് ശ്രദ്ധ കൊണ്ടുവരുന്നു. നിങ്ങളുടെ ജാതകത്തിൽ ഇത് {placed} ൽ ആണ്, അതിനാൽ അവിടെ സ്ഥിരമായ തീരുമാനങ്ങൾ പ്രധാനമാണ്. {antar} ഉപകാലം {antarFocus} ലേക്ക് ശ്രദ്ധ ചേർക്കുന്നു; ശാന്തമായി ഒരു മുൻഗണനയോടെ മുന്നോട്ട് പോകുക.','{planet} {owned} ଉପରେ ଧ୍ୟାନ ଆଣେ। ଆପଣଙ୍କ ଜାତକରେ ଏହା {placed} ରେ ଅଛି, ତେଣୁ ସେଠାରେ ସ୍ଥିର ନିଷ୍ପତ୍ତି ସବୁଠୁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ। {antar} ଉପ-ଅବଧି {antarFocus} ଉପରେ ଧ୍ୟାନ ଯୋଡ଼େ; ଶାନ୍ତ ଭାବେ ଗୋଟିଏ ପ୍ରାଥମିକତା ନିଅନ୍ତୁ।','{planet} {owned} ਵੱਲ ਧਿਆਨ ਲਿਆਉਂਦਾ ਹੈ। ਤੁਹਾਡੀ ਕੁੰਡਲੀ ਵਿੱਚ ਇਹ {placed} ਵਿੱਚ ਹੈ, ਇਸ ਲਈ ਉੱਥੇ ਸਥਿਰ ਫੈਸਲੇ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਹਨ। {antar} ਉਪ-ਸਮਾਂ {antarFocus} ਵੱਲ ਧਿਆਨ ਜੋੜਦਾ ਹੈ; ਸ਼ਾਂਤੀ ਨਾਲ ਇੱਕ ਸਮੇਂ ਇੱਕ ਤਰਜੀਹ ਲਓ।','{planet} {owned} লৈ মনোযোগ আনে। আপোনাৰ কুণ্ডলীত ই {placed} ত আছে, সেয়ে তাত স্থিৰ সিদ্ধান্ত আটাইতকৈ গুৰুত্বপূৰ্ণ। {antar} উপ-সময়ে {antarFocus} লৈ মনোযোগ যোগ কৰে; শান্তভাৱে এবাৰত এটা অগ্ৰাধিকাৰ লওক।','{planet} centra la atención en {owned}. En tu carta está en {placed}, por lo que las decisiones constantes allí importan más. El subperíodo {antar} añade enfoque en {antarFocus}; avanza con calma, una prioridad a la vez.','{planet} met l’accent sur {owned}. Dans votre thème, il se trouve en {placed}; des choix réguliers y comptent le plus. La sous-période {antar} ajoute l’accent sur {antarFocus}; avancez calmement, une priorité à la fois.','{planet} bringt den Fokus auf {owned}. In Ihrem Horoskop steht er in {placed}, daher zählen dort beständige Entscheidungen am meisten. Die {antar}-Unterperiode verstärkt den Fokus auf {antarFocus}; gehen Sie ruhig vor, eine Priorität nach der anderen.','{planet} traz foco para {owned}. No seu mapa está em {placed}, por isso decisões constantes ali importam mais. O subperíodo {antar} acrescenta foco em {antarFocus}; avance com calma, uma prioridade de cada vez.','يجلب {planet} التركيز إلى {owned}. في خريطتك يوجد في {placed}، لذا تهم القرارات الثابتة هناك أكثر. تضيف الفترة الفرعية {antar} التركيز إلى {antarFocus}؛ تقدم بهدوء، أولوية واحدة في كل مرة.','{planet}は{owned}に焦点をもたらします。あなたのチャートでは{placed}にあるため、そこでの安定した選択が最も重要です。{antar}の副期間は{antarFocus}への焦点を加えます。落ち着いて、一度に一つの優先事項を進めてください。','{planet} 将重点带到 {owned}。在您的星盘中它位于 {placed}，因此那里的稳定选择最重要。{antar} 子期增加了对 {antarFocus} 的关注；请冷静地一次处理一个优先事项。','{planet} membawa fokus pada {owned}. Dalam bagan Anda ia berada di {placed}, jadi pilihan yang stabil di sana paling penting. Subperiode {antar} menambah fokus pada {antarFocus}; majulah dengan tenang, satu prioritas pada satu waktu.']};
function dtl(k){const a=DT_L[k];if(!a)return k;const i=DT_LANGS.indexOf(typeof lang!='undefined'?lang:'en');return digits(i>=0&&a[i]?a[i]:a[0])}
function dtEsc(s){return typeof esc=='function'?esc(s):String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function dtDate(d){try{const p=(typeof istParts=='function')?istParts(d):{y:d.getFullYear(),m:d.getMonth(),d:d.getDate()};const loc=(typeof LOCALE!='undefined'&&typeof lang!='undefined'&&LOCALE[lang])?LOCALE[lang]:'en-IN';return digits(new Date(Date.UTC(p.y,p.m,p.d)).toLocaleDateString(loc,{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}))}catch(e){return digits(d.toISOString().slice(0,10))}}
function dtDur(ms){let days=Math.max(0,Math.round(ms/86400000));const y=Math.floor(days/365.2425);days-=Math.round(y*365.2425);const mo=Math.floor(days/30.436875);days-=Math.round(mo*30.436875);const out=[];if(y)out.push(num(y)+' '+(y==1?dtl('year'):dtl('years')));if(mo)out.push(num(mo)+' '+dtl('months'));if(days||!out.length)out.push(num(days)+' '+dtl('days'));return out.join(' ')}
function dtCompute(p){
 const c=chart(p),birth=birthUtc(p),yearMs=365.2425*86400000,cap=birth.getTime()+120*yearMs;
 const startIdx=c.nak%9,elapsedFrac=(c.sid%(40/3))/(40/3),remainingFrac=1-elapsedFrac;
 const periods=[];let cursor=birth.getTime(),i=0;
 while(cursor<cap&&i<18){const idx=(startIdx+i)%9,fullYears=DASHA_YEARS[idx],years=i==0?fullYears*remainingFrac:fullYears,end=cursor+years*yearMs;
  periods.push({lord:DASHA_LORDS[idx],idx,years,fullYears,start:new Date(cursor),end:new Date(end),theoreticalStart:new Date(cursor-(i==0?fullYears*elapsedFrac*yearMs:0))});cursor=end;i++}
 const now=Date.now();
 const current=periods.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||(now<birth.getTime()?periods[0]:periods[periods.length-1]);
 const antars=dashaAntarList(current);
 const currentAntar=antars.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||antars[antars.length-1];
 const paryas=dashaParyantaraList(currentAntar);
 const currentParya=paryas.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||paryas[paryas.length-1];
 return{p,c,birth,periods,current,antars,currentAntar,currentParya,now};
}
function dtOwnedFocus(c,natal,planet){
 const owned=[];for(let h=1;h<=12;h++){if(RASHI_LORD[(c.lagnaRashi+h-1)%12]===planet)owned.push(h)}
 const placed=natal[planet]?natal[planet].houseLagna:1;
 const focus=hs=>hs.map(h=>houseTheme(h)).join(' · ');
 return{ownedText:focus(owned.length?owned:[placed]),placedText:housePhrase(placed)+' · '+houseTheme(placed),placedFocus:houseTheme(placed)};
}
function dtGuidance(d){
 const natal=(typeof jNatal=='function')?jNatal(d.p,d.c):{};
 const a=dtOwnedFocus(d.c,natal,d.current.lord),b=dtOwnedFocus(d.c,natal,d.currentAntar.lord);
 return dtl('guide').replace('{planet}',planetName(d.current.lord)).replace('{owned}',a.ownedText).replace('{placed}',a.placedText).replace('{antar}',planetName(d.currentAntar.lord)).replace('{antarFocus}',b.placedFocus);
}
function dtPeriodRow(label,x,extra){
 return '<div class="dtPeriod"><span class="dtPeriodLabel">'+dtEsc(label)+'</span><b>'+dtEsc(planetName(x.lord))+'</b><span class="dtDates">'+dtDate(x.start)+' → '+dtDate(x.end)+'</span>'+(extra||'')+'</div>';
}
function dtAntarRows(maha,onlyFuture,now){
 return dashaAntarList(maha).filter(x=>!onlyFuture||x.end.getTime()>now).map(x=>{
  const active=now>=x.start.getTime()&&now<x.end.getTime();
  return '<div class="dtSubRow'+(active?' dtNow':'')+'"><span>'+(active?'🟢 ':'')+dtEsc(planetName(x.lord))+' '+dtEsc(dtl('antar'))+'</span><span class="dtDates">'+dtDate(x.start)+' → '+dtDate(x.end)+'</span></div>';
 }).join('');
}
function dtMahaCard(d,maha,open){
 const now=d.now,active=now>=maha.start.getTime()&&now<maha.end.getTime(),future=maha.start.getTime()>now;
 const pill=active?'🟢':future?'🟡':'⚪';
 return '<details class="ytlCard dtCard clickRow"'+(open?' open':'')+'><summary><span class="ytlName">'+pill+' '+dtEsc(planetName(maha.lord))+' '+dtEsc(dtl('maha'))+'</span>'
  +'<span class="ytlPill">'+num(maha.fullYears)+' '+dtEsc(maha.fullYears==1?dtl('year'):dtl('years'))+'</span><span class="ytlArrow">›</span>'
  +'<span class="ytlDates">'+dtDate(maha.start)+' → '+dtDate(maha.end)+'</span></summary>'
  +'<div class="ytlBody dtBody">'+dtAntarRows(maha,false,now)+'</div></details>';
}
let apDashaTab='active';
function dtListHTML(d){
 if(apDashaTab=='full'){
  return '<h3>'+dtEsc(dtl('full'))+'</h3>'+d.periods.map(m=>dtMahaCard(d,m,m===d.current)).join('');
 }
 const nextAntars=d.antars.filter(x=>x.start.getTime()>d.now);
 const upcoming=d.periods.filter(x=>x.start.getTime()>d.now);
 if(apDashaTab=='coming'){
  return '<h3>'+dtEsc(dtl('nextAntars'))+'</h3><div class="dtCardBox">'+(nextAntars.length?nextAntars.map(x=>'<div class="dtSubRow"><span>'+dtEsc(planetName(x.lord))+' '+dtEsc(dtl('antar'))+'</span><span class="dtDates">'+dtDate(x.start)+' → '+dtDate(x.end)+'</span></div>').join(''):'')+'</div>'
   +'<h3>'+dtEsc(dtl('upcomingMaha'))+'</h3>'+upcoming.map(m=>dtMahaCard(d,m,false)).join('');
 }
 const pct=Math.max(0,Math.min(100,((d.now-d.current.start.getTime())/(d.current.end.getTime()-d.current.start.getTime()))*100));
 const nextMaha=upcoming[0];
 return '<section class="dtActive"><h3>🟢 '+dtEsc(dtl('activeNow'))+'</h3>'
  +dtPeriodRow(dtl('maha'),d.current,'<span class="dtProgress"><span style="width:'+pct.toFixed(1)+'%"></span></span><span class="dtRemain">'+dtDur(d.current.end.getTime()-d.now)+' '+dtEsc(dtl('remaining'))+' · '+digits(pct.toFixed(0))+'%</span>')
  +dtPeriodRow(dtl('antar'),d.currentAntar)
  +dtPeriodRow(dtl('pratyantar'),d.currentParya)
  +'<h4>'+dtEsc(dtl('guidance'))+'</h4><p>'+dtEsc(dtGuidance(d))+'</p></section>'
  +'<h3>'+dtEsc(dtl('nextAntars'))+'</h3><div class="dtCardBox">'+nextAntars.slice(0,4).map(x=>'<div class="dtSubRow"><span>'+dtEsc(planetName(x.lord))+' '+dtEsc(dtl('antar'))+'</span><span class="dtDates">'+dtDate(x.start)+' → '+dtDate(x.end)+'</span></div>').join('')+'</div>'
  +(nextMaha?'<h3>'+dtEsc(dtl('upcomingMaha'))+'</h3>'+dtMahaCard(d,nextMaha,false):'');
}
function dtBannerHTML(d){
 return (typeof apBirthBanner=='function'?apBirthBanner(d.p):'')
  +'<p class="gdtBanner"><b>'+dtEsc(dtl('janma'))+':</b> '+dtEsc(nakName(d.c.nak))+' · '+dtEsc(dtl('pada'))+' '+num(d.c.pada)+'</p>';
}
function dtRenderBody(){
 const body=document.getElementById('dtBody');if(!body)return;
 try{
  const p=(typeof getResolvedBirthProfile=='function')?getResolvedBirthProfile():((typeof profile=='function')?profile():null);
  if(!p||!p.dob){body.innerHTML='<p class="muted">'+dtEsc(dtl('profile'))+'</p>'+(typeof apLegalNote=='function'?apLegalNote():'');return}
  const d=dtCompute(p);
  const tabs=[['active',dtl('activeNext')],['coming',dtl('coming')],['full',dtl('full')]];
  body.innerHTML=dtBannerHTML(d)
   +'<div class="ytlTabs">'+tabs.map(t=>'<button type="button" class="ytlTab'+(apDashaTab==t[0]?' on':'')+'" onclick="setDashaTab(\''+t[0]+'\')">'+dtEsc(t[1])+'</button>').join('')+'</div>'
   +'<div id="dtList">'+dtListHTML(d)+'</div>'+(typeof apLegalNote=='function'?apLegalNote():'');
 }catch(e){try{console.warn('Dasha render',e)}catch(_){}
  body.innerHTML='<p class="muted">'+dtEsc(dtl('profile'))+'</p>'+(typeof apLegalNote=='function'?apLegalNote():'');
 }
}
function setDashaTab(tab){apDashaTab=tab;dtRenderBody()}
function openDashaTimeline(){
 let el=document.getElementById('dashaTimelineModal');
 if(!el){el=document.createElement('div');el.id='dashaTimelineModal';document.body.appendChild(el)}
 if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('dashaTimeline',openDashaTimeline,()=>{el.innerHTML=''});
 el.innerHTML='<div class="modalOverlay dtOverlay" role="dialog" aria-modal="true" aria-label="'+dtEsc(dtl('title'))+'" onclick="if(event.target==this)closeDashaTimeline()">'
  +'<div class="modalBox ytlBox dtBox">'+(typeof apModalBackHTML=='function'?apModalBackHTML():'')
  +'<button type="button" class="modalClose ghost" aria-label="Close" onclick="closeDashaTimeline()">✕</button>'
  +'<h2>◷ '+dtEsc(dtl('title'))+'</h2><p class="muted">'+dtEsc(dtl('badge'))+'</p>'
  +'<div id="dtBody"><p class="muted">'+dtEsc(dtl('loading'))+'</p></div></div></div>';
 document.body.classList.add('modalOpen');
 if(typeof requestAnimationFrame=='function')requestAnimationFrame(dtRenderBody);else setTimeout(dtRenderBody,0);
}
function closeDashaTimeline(){if(typeof apModalClose=='function')apModalClose('dashaTimeline');else{const el=document.getElementById('dashaTimelineModal');if(el)el.innerHTML='';document.body.classList.remove('modalOpen')}}
