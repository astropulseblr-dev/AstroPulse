// AstroPulse Gandantara (Gandanta) Checker + Terms & Conditions.
// Exact Chitrapaksha Lahiri longitudes via existing chart()/jNatal()/sidLon()
// (bundled astronomy.min.js). Junctions: 0° / 120° / 240° sidereal
// (Revati–Ashwini, Ashlesha–Magha, Jyeshtha–Mula).
const GDT_LANGS=['en','hi','kn','te','ta','bn','mr','gu','ml','or','pa','as','es','fr','de','pt','ar','ja','zh','id'];
const GDT_L={
title:['Gandantara (Gandanta)','गंडांतरा (गंडांत)','ಗಂಡಾಂತರ (ಗಂಡಾಂತ)','గండాంతర (గండాంతం)','கண்டாந்தர (கண்டாந்தம்)','গণ্ডান্তর (গণ্ডান্ত)','गंडांतर (गंडांत)','ગંડાંતર (ગંડાંત)','ഗണ്ഡാന്തര (ഗണ്ഡാന്തം)','ଗଣ୍ଡାନ୍ତର (ଗଣ୍ଡାନ୍ତ)','ਗੰਡਾਂਤਰ (ਗੰਡਾਂਤ)','গণ্ডান্তৰ (গণ্ডান্ত)','Gandantara (Gandanta)','Gandantara (Gandanta)','Gandantara (Gandanta)','Gandantara (Gandanta)','غاندانتارا (غاندانتا)','ガンダンタラ（ガンダンタ）','Gandantara（Gandanta）','Gandantara (Gandanta)'],
badge:['Exact Jataka Check','सटीक जातक जाँच','ನಿಖರ ಜಾತಕ ಪರಿಶೀಲನೆ','ఖచ్చితమైన జాతక తనిఖీ','சரியான ஜாதக சோதனை','সঠিক জাতক যাচাই','अचूक जातक तपासणी','ચોક્કસ જાતક તપાસ','കൃത്യമായ ജാതക പരിശോധന','ସଠିକ୍ ଜାତକ ଯାଞ୍ଚ','ਸਹੀ ਜਾਤਕ ਜਾਂਚ','সঠিক জাতক পৰীক্ষা','Verificación exacta del Jataka','Vérification exacte du Jataka','Genaue Jataka-Prüfung','Verificação exata do Jataka','فحص جاتاكا الدقيق','正確なジャータカ確認','确切 Jataka 检查','Pemeriksaan Jataka Tepat'],
termsTitle:['Terms & Conditions & Disclaimer','नियम व शर्तें और अस्वीकरण','ನಿಯಮಗಳು, ಷರತ್ತುಗಳು ಮತ್ತು ನಿರಾಕರಣೆ','నిబంధనలు & షరతులు & నిరాకరణ','விதிமுறைகள் & நிபந்தனைகள் & மறுப்பு','শর্তাবলী ও অস্বীকৃতি','अटी व शर्ती आणि अस्वीकरण','નિયમો અને શરતો અને અસ્વીકરણ','നിബന്ധനകളും വ്യവസ്ഥകളും നിരാകരണവും','ସର୍ତ୍ତାବଳୀ ଓ ଅସ୍ୱୀକାର','ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ ਅਤੇ ਬੇਦਾਅਵਾ','চৰ্তাৱলী আৰু অস্বীকাৰ','Términos, condiciones y aviso legal','Conditions générales et avis de non-responsabilité','Allgemeine Geschäftsbedingungen & Haftungsausschluss','Termos, condições e aviso legal','الشروط والأحكام وإخلاء المسؤولية','利用規約と免責事項','条款与条件及免责声明','Syarat, Ketentuan & Penafian'],
found0:['0 Natal Gandantaras Found — Your Birth Chart is Free from Birth Gandanta','0 गंडांतरा मिले — आपकी जातक जन्म गंडांतरा से मुक्त है','0 ಗಂಡಾಂತರಗಳು ಕಂಡುಬಂದಿವೆ — ನಿಮ್ಮ ಜಾತಕ ಜನ್ಮ ಗಂಡಾಂತರದಿಂದ ಮುಕ್ತವಾಗಿದೆ','0 గండాంతరాలు కనుగొనబడ్డాయి — మీ జాతకం జన్మ గండాంతరం నుండి విముక్తం','0 கண்டாந்தரங்கள் கண்டறியப்பட்டன — உங்கள் ஜாதகம் பிறப்பு கண்டாந்தரத்திலிருந்து விடுபட்டது','0 গণ্ডান্তর পাওয়া গেছে — আপনার জাতক জন্ম গণ্ডান্তর থেকে মুক্ত','0 गंडांतर आढळले — तुमची जातक जन्म गंडांतरापासून मुक्त आहे','0 ગંડાંતર મળ્યા — તમારી જાતક જન્મ ગંડાંતરથી મુક્ત છે','0 ഗണ്ഡാന്തരങ്ങൾ കണ്ടെത്തി — നിങ്ങളുടെ ജാതകം ജനന ഗണ്ഡാന്തരത്തിൽ നിന്ന് മുക്തമാണ്','0 ଗଣ୍ଡାନ୍ତର ମିଳିଲା — ଆପଣଙ୍କ ଜାତକ ଜନ୍ମ ଗଣ୍ଡାନ୍ତରରୁ ମୁକ୍ତ','0 ਗੰਡਾਂਤਰ ਮਿਲੇ — ਤੁਹਾਡੀ ਜਾਤਕ ਜਨਮ ਗੰਡਾਂਤਰ ਤੋਂ ਮੁਕਤ ਹੈ','0 গণ্ডান্তৰ পোৱা গ’ল — আপোনাৰ জাতক জন্ম গণ্ডান্তৰৰ পৰা মুক্ত','0 Gandantara encontrados — tu Jataka está libre de Gandantara de nacimiento','0 Gandantara trouvés — votre Jataka est libre de Gandantara de naissance','0 Gandantara gefunden — Ihr Jataka ist frei von Geburts-Gandantara','0 Gandantara encontrados — seu Jataka está livre de Gandantara de nascimento','تم العثور على 0 غاندانتارا — جاتاكا الخاصة بك خالية من غاندانتارا الولادة','ガンダンタラ 0 件 — あなたのジャータカに出生ガンダンタラはありません','发现 0 个 Gandantara — 您的 Jataka 无出生 Gandantara','0 Gandantara Ditemukan — Jataka Anda Bebas dari Gandantara Kelahiran'],
foundX:['{n} Gandantara(s) Found in Your Jataka','आपकी जातक में {n} गंडांतरा मिले','ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ {n} ಗಂಡಾಂತರ(ಗಳು) ಕಂಡುಬಂದಿವೆ','మీ జాతకంలో {n} గండాంతరం(లు) కనుగొనబడ్డాయి','உங்கள் ஜாதகத்தில் {n} கண்டாந்தரம்(கள்) கண்டறியப்பட்டன','আপনার জাতকে {n} গণ্ডান্তর পাওয়া গেছে','तुमच्या जातकात {n} गंडांतर आढळले','તમારી જાતકમાં {n} ગંડાંતર મળ્યા','നിങ്ങളുടെ ജാതകത്തിൽ {n} ഗണ്ഡാന്തരം(ങ്ങൾ) കണ്ടെത്തി','ଆପଣଙ୍କ ଜାତକରେ {n} ଗଣ୍ଡାନ୍ତର ମିଳିଲା','ਤੁਹਾਡੀ ਜਾਤਕ ਵਿੱਚ {n} ਗੰਡਾਂਤਰ ਮਿਲੇ','আপোনাৰ জাতকত {n} গণ্ডান্তৰ পোৱা গ’ল','{n} Gandantara encontrado(s) en tu Jataka','{n} Gandantara trouvé(s) dans votre Jataka','{n} Gandantara in Ihrem Jataka gefunden','{n} Gandantara encontrado(s) no seu Jataka','تم العثور على {n} غاندانتارا في جاتاكا الخاصة بك','あなたのジャータカにガンダンタラ {n} 件が見つかりました','在您的 Jataka 中发现 {n} 个 Gandantara','{n} Gandantara Ditemukan di Jataka Anda'],
birthDate:['Birth Date','जन्म तिथि','ಜನ್ಮ ದಿನಾಂಕ','జన్మ తేదీ','பிறந்த தேதி','জন্ম তারিখ','जन्म तारीख','જન્મ તારીખ','ജനന തീയതി','ଜନ୍ମ ତାରିଖ','ਜਨਮ ਮਿਤੀ','জন্ম তাৰিখ','Fecha de nacimiento','Date de naissance','Geburtsdatum','Data de nascimento','تاريخ الولادة','生年月日','出生日期','Tanggal Lahir'],
birthTime:['Birth Time','जन्म समय','ಜನ್ಮ ಸಮಯ','జన్మ సమయం','பிறந்த நேரம்','জন্ম সময়','जन्म वेळ','જન્મ સમય','ജനന സമയം','ଜନ୍ମ ସମୟ','ਜਨਮ ਸਮਾਂ','জন্ম সময়','Hora de nacimiento','Heure de naissance','Geburtszeit','Hora de nascimento','وقت الولادة','出生時刻','出生时间','Waktu Lahir'],
birthPlace:['Birth Place','जन्म स्थान','ಜನ್ಮ ಸ್ಥಳ','జన్మ స్థలం','பிறந்த இடம்','জন্ম স্থান','जन्म ठिकाण','જન્મ સ્થળ','ജനന സ്ഥലം','ଜନ୍ମ ସ୍ଥାନ','ਜਨਮ ਸਥਾਨ','জন্ম স্থান','Lugar de nacimiento','Lieu de naissance','Geburtsort','Local de nascimento','مكان الولادة','出生地','出生地点','Tempat Lahir'],
how:['How it happened in your Jataka','आपकी जातक में यह कैसे हुआ','ನಿಮ್ಮ ಜಾತಕದಲ್ಲಿ ಇದು ಹೇಗೆ ಆಯಿತು','మీ జాతకంలో ఇది ఎలా జరిగింది','உங்கள் ஜாதகத்தில் இது எப்படி நிகழ்ந்தது','আপনার জাতকে এটি কীভাবে ঘটেছে','तुमच्या जातकात हे कसे घडले','તમારી જાતકમાં આ કેવી રીતે થયું','നിങ്ങളുടെ ജാതകത്തിൽ ഇത് എങ്ങനെ സംഭവിച്ചു','ଆପଣଙ୍କ ଜାତକରେ ଏହା କିପରି ଘଟିଲା','ਤੁਹਾਡੀ ਜਾਤਕ ਵਿੱਚ ਇਹ ਕਿਵੇਂ ਹੋਇਆ','আপোনাৰ জাতকত এইটো কেনেকৈ ঘটিল','Cómo ocurrió en tu Jataka','Comment cela s’est produit dans votre Jataka','Wie es in Ihrem Jataka entstanden ist','Como aconteceu no seu Jataka','كيف حدث ذلك في جاتاكا الخاصة بك','あなたのジャータカでどのように生じたか','它在您的 Jataka 中如何形成','Bagaimana ini terjadi di Jataka Anda'],
effects:['Traditional effects','पारंपरिक प्रभाव','ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಣಾಮಗಳು','సాంప్రదాయ ప్రభావాలు','பாரம்பரிய விளைவுகள்','ঐতিহ্যবাহী প্রভাব','पारंपरिक परिणाम','પરંપરાગત અસરો','പരമ്പരാഗത ഫലങ്ങൾ','ପାରମ୍ପରିକ ପ୍ରଭାବ','ਪਰੰਪਰਾਗਤ ਪ੍ਰਭਾਵ','পৰম্পৰাগত প্ৰভাৱ','Efectos tradicionales','Effets traditionnels','Traditionelle Wirkungen','Efeitos tradicionais','الآثار التقليدية','伝統的な影響','传统影响','Efek tradisional'],
remedies:['Traditional remedies','पारंपरिक उपाय','ಸಾಂಪ್ರದಾಯಿಕ ಪರಿಹಾರಗಳು','సాంప్రదాయ పరిహారాలు','பாரம்பரிய பரிகாரங்கள்','ঐতিহ্যবাহী প্রতিকার','पारंपरिक उपाय','પરંપરાગત ઉપાયો','പരമ്പരാഗത പരിഹാരങ്ങൾ','ପାରମ୍ପରିକ ଉପାୟ','ਪਰੰਪਰਾਗਤ ਉਪਾਅ','পৰম্পৰাগত প্ৰতিকাৰ','Remedios tradicionales','Remèdes traditionnels','Traditionelle Heilmittel','Remédios tradicionais','العلاجات التقليدية','伝統的な対策','传统化解方法','Pengobatan tradisional'],
activation:['Activation periods','सक्रिय अवधि','ಸಕ್ರಿಯ ಅವಧಿಗಳು','సక్రియ కాలాలు','செயல்பாட்டு காலங்கள்','সক্রিয় সময়','सक्रिय कालावधी','સક્રિય સમયગાળા','സജീവ കാലങ്ങൾ','ସକ୍ରିୟ ଅବଧି','ਸਰਗਰਮ ਸਮੇਂ','সক্ৰিয় সময়','Períodos de activación','Périodes d’activation','Aktivierungszeiträume','Períodos de ativação','فترات التفعيل','活性期間','生效期','Periode aktivasi'],
dashaWin:['Dasha / Antardasha','दशा / अंतर्दशा','ದಶಾ / ಅಂತರ್ದಶಾ','దశ / అంతర్దశ','தசை / அந்தர்தசை','দশা / অন্তর্দশা','दशा / अंतर्दशा','દશા / અંતર્દશા','ദശ / അന്തർദശ','ଦଶା / ଅନ୍ତର୍ଦଶା','ਦਸ਼ਾ / ਅੰਤਰਦਸ਼ਾ','দশা / অন্তৰ্দশা','Dasha / Antardasha','Dasha / Antardasha','Dasha / Antardasha','Dasha / Antardasha','دشا / أنتاردشا','ダシャー／アンタルダシャー','Dasha / Antardasha','Dasha / Antardasha'],
transitWin:['Slow-planet transit over the junction','संधि पर धीमे ग्रह का गोचर','ಸಂಧಿಯ ಮೇಲೆ ನಿಧಾನ ಗ್ರಹ ಸಂಚಾರ','సంధిపై నెమ్మదైన గ్రహ సంచారం','சந்தியின் மீது மெதுவான கிரக கோசாரம்','সন্ধির উপর ধীর গ্রহের গোচর','संधीवर मंद ग्रहाचे गोचर','સંધિ પર ધીમા ગ્રહનું ગોચર','സന്ധിക്ക് മുകളിലൂടെ മന്ദഗ്രഹ ഗോചരം','ସନ୍ଧି ଉପରେ ଧୀର ଗ୍ରହ ଗୋଚର','ਸੰਧੀ ਉੱਤੇ ਹੌਲੀ ਗ੍ਰਹਿ ਦਾ ਗੋਚਰ','সন্ধিৰ ওপৰত ধীৰ গ্ৰহৰ গোচৰ','Tránsito de planeta lento sobre la unión','Transit de planète lente sur la jonction','Transit eines langsamen Planeten über die Verbindung','Trânsito de planeta lento sobre a junção','عبور كوكب بطيء فوق نقطة الالتقاء','接合部を通過する遅い惑星のトランジット','慢行星经过交界处','Transit planet lambat di atas persimpangan'],
typeMoon:['Nakshatra Gandanta (Moon)','नक्षत्र गंडांत (चंद्र)','ನಕ್ಷತ್ರ ಗಂಡಾಂತ (ಚಂದ್ರ)','నక్షత్ర గండాంతం (చంద్రుడు)','நட்சத்திர கண்டாந்தம் (சந்திரன்)','নক্ষত্র গণ্ডান্ত (চন্দ্র)','नक्षत्र गंडांत (चंद्र)','નક્ષત્ર ગંડાંત (ચંદ્ર)','നക്ഷത്ര ഗണ്ഡാന്തം (ചന്ദ്രൻ)','ନକ୍ଷତ୍ର ଗଣ୍ଡାନ୍ତ (ଚନ୍ଦ୍ର)','ਨਕਸ਼ਤਰ ਗੰਡਾਂਤ (ਚੰਦਰਮਾ)','নক্ষত্ৰ গণ্ডান্ত (চন্দ্ৰ)','Gandanta Nakshatra (Luna)','Gandanta Nakshatra (Lune)','Nakshatra-Gandanta (Mond)','Gandanta Nakshatra (Lua)','غاندانتا ناكشاترا (القمر)','ナクシャトラ・ガンダンタ（月）','Nakshatra Gandanta（月亮）','Gandanta Nakshatra (Bulan)'],
typeLagna:['Lagna Gandanta (Ascendant)','लग्न गंडांत (लग्न)','ಲಗ್ನ ಗಂಡಾಂತ (ಲಗ್ನ)','లగ్న గండాంతం (లగ్నం)','லக்ன கண்டாந்தம் (லக்னம்)','লগ্ন গণ্ডান্ত (লগ্ন)','लग्न गंडांत (लग्न)','લગ્ન ગંડાંત (લગ્ન)','ലഗ്ന ഗണ്ഡാന്തം (ലഗ്നം)','ଲଗ୍ନ ଗଣ୍ଡାନ୍ତ (ଲଗ୍ନ)','ਲਗਨ ਗੰਡਾਂਤ (ਲਗਨ)','লগ্ন গণ্ডান্ত (লগ্ন)','Gandanta Lagna (Ascendente)','Gandanta Lagna (Ascendant)','Lagna-Gandanta (Aszendent)','Gandanta Lagna (Ascendente)','غاندانتا لاغنا (الطالع)','ラグナ・ガンダンタ（上昇点）','Lagna Gandanta（上升点）','Gandanta Lagna (Ascendant)'],
typeTithi:['Tithi Gandanta','तिथि गंडांत','ತಿಥಿ ಗಂಡಾಂತ','తిథి గండాంతం','திதி கண்டாந்தம்','তিথি গণ্ডান্ত','तिथी गंडांत','તિથિ ગંડાંત','തിഥി ഗണ്ഡാന്തം','ତିଥି ଗଣ୍ଡାନ୍ତ','ਤਿਥੀ ਗੰਡਾਂਤ','তিথি গণ্ডান্ত','Gandanta Tithi','Gandanta Tithi','Tithi-Gandanta','Gandanta Tithi','غاندانتا تيثي','ティティ・ガンダンタ','Tithi Gandanta','Gandanta Tithi'],
typePlanet:['Planetary Gandanta','ग्रह गंडांत','ಗ್ರಹ ಗಂಡಾಂತ','గ్రహ గండాంతం','கிரக கண்டாந்தம்','গ্রহ গণ্ডান্ত','ग्रह गंडांत','ગ્રહ ગંડાંત','ഗ്രഹ ഗണ്ഡാന്തം','ଗ୍ରହ ଗଣ୍ଡାନ୍ତ','ਗ੍ਰਹਿ ਗੰਡਾਂਤ','গ্ৰহ গণ্ডান্ত','Gandanta planetario','Gandanta planétaire','Planeten-Gandanta','Gandanta planetário','غاندانتا كوكبي','惑星ガンダンタ','行星 Gandanta','Gandanta Planet'],
junction:['Junction','संधि','ಸಂಧಿ','సంధి','சந்தி','সন্ধি','संधी','સંધિ','സന്ധി','ସନ୍ଧି','ਸੰਧੀ','সন্ধি','Unión','Jonction','Verbindung','Junção','نقطة الالتقاء','接合部','交界','Persimpangan'],
strict:['Strict (2 Ghatikas)','कठोर (2 घटिका)','ಕಠಿಣ (2 ಘಟಿಕಾ)','కఠినం (2 ఘటికలు)','கடுமையான (2 கடிகை)','কঠোর (2 ঘটিকা)','कठोर (2 घटिका)','કડક (2 ઘટિકા)','കർശനം (2 ഘടിക)','କଠୋର (2 ଘଟିକା)','ਸਖ਼ਤ (2 ਘਟਿਕਾ)','কঠোৰ (2 ঘটিকা)','Estricto (2 Ghatikas)','Strict (2 Ghatikas)','Streng (2 Ghatikas)','Estrito (2 Ghatikas)','صارم (2 غاتيكا)','厳格（2ガティカ）','严格（2 Ghatika）','Ketat (2 Ghatika)'],
standard:['Standard zone','मानक क्षेत्र','ಪ್ರಮಾಣಿತ ವಲಯ','ప్రామాణిక ప్రాంతం','நிலையான மண்டலம்','মানক অঞ্চল','मानक क्षेत्र','પ્રમાણભૂત ઝોન','സാധാരണ മേഖല','ମାନକ ଅଞ୍ଚଳ','ਮਾਨਕ ਖੇਤਰ','মানক অঞ্চল','Zona estándar','Zone standard','Standardzone','Zona padrão','المنطقة القياسية','標準ゾーン','标准区','Zona standar'],
checked:['Checked from your exact birth details','आपके सटीक जन्म विवरण से जाँचा गया','ನಿಮ್ಮ ನಿಖರ ಜನ್ಮ ವಿವರಗಳಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ','మీ ఖచ్చితమైన జన్మ వివరాల నుండి తనిఖీ చేయబడింది','உங்கள் சரியான பிறப்பு விவரங்களிலிருந்து சோதிக்கப்பட்டது','আপনার সঠিক জন্ম বিবরণ থেকে যাচাই করা হয়েছে','तुमच्या अचूक जन्म तपशीलांवरून तपासले','તમારી ચોક્કસ જન્મ વિગતોથી તપાસ્યું','നിങ്ങളുടെ കൃത്യമായ ജനന വിവരങ്ങളിൽ നിന്ന് പരിശോധിച്ചു','ଆପଣଙ୍କ ସଠିକ୍ ଜନ୍ମ ବିବରଣୀରୁ ଯାଞ୍ଚ ହୋଇଛି','ਤੁਹਾਡੇ ਸਹੀ ਜਨਮ ਵੇਰਵਿਆਂ ਤੋਂ ਜਾਂਚਿਆ','আপোনাৰ সঠিক জন্ম বিৱৰণৰ পৰা পৰীক্ষা কৰা হৈছে','Verificado desde tus datos exactos de nacimiento','Vérifié à partir de vos données exactes de naissance','Aus Ihren genauen Geburtsdaten geprüft','Verificado a partir dos seus dados exatos de nascimento','تم الفحص من بيانات ميلادك الدقيقة','正確な出生情報から確認しました','已根据您的确切出生资料检查','Diperiksa dari detail kelahiran tepat Anda'],
clear:['Clear — not in a Gandanta zone','स्पष्ट — गंडांत क्षेत्र में नहीं','ಸ್ಪಷ್ಟ — ಗಂಡಾಂತ ವಲಯದಲ್ಲಿಲ್ಲ','స్పష్టం — గండాంత ప్రాంతంలో లేదు','தெளிவு — கண்டாந்த மண்டலத்தில் இல்லை','স্পষ্ট — গণ্ডান্ত অঞ্চলে নেই','स्पष्ट — गंडांत क्षेत्रात नाही','સ્પષ્ટ — ગંડાંત ઝોનમાં નથી','വ്യക്തം — ഗണ്ഡാന്ത മേഖലയിലില്ല','ସ୍ପଷ୍ଟ — ଗଣ୍ଡାନ୍ତ ଅଞ୍ଚଳରେ ନାହିଁ','ਸਪਸ਼ਟ — ਗੰਡਾਂਤ ਖੇਤਰ ਵਿੱਚ ਨਹੀਂ','স্পষ্ট — গণ্ডান্ত অঞ্চলত নাই','Claro — no está en zona Gandanta','Clair — pas dans une zone Gandanta','Klar — nicht in einer Gandanta-Zone','Claro — não está em zona Gandanta','واضح — ليس في منطقة غاندانتا','明確 — ガンダンタゾーンではありません','清楚 — 不在 Gandanta 区','Jelas — tidak di zona Gandanta'],
profile:['Add your birth profile first.','पहले अपना जन्म प्रोफ़ाइल जोड़ें।','ಮೊದಲು ನಿಮ್ಮ ಜನ್ಮ ಪ್ರೊಫೈಲ್ ಸೇರಿಸಿ.','ముందు మీ జన్మ ప్రొఫైల్ జోడించండి.','முதலில் உங்கள் பிறப்பு சுயவிவரத்தைச் சேர்க்கவும்.','প্রথমে আপনার জন্ম প্রোফাইল যোগ করুন।','आधी तुमची जन्म प्रोफाइल जोडा.','પહેલા તમારી જન્મ પ્રોફાઇલ ઉમેરો.','ആദ്യം നിങ്ങളുടെ ജനന പ്രൊഫൈൽ ചേർക്കുക.','ପ୍ରଥମେ ଆପଣଙ୍କ ଜନ୍ମ ପ୍ରୋଫାଇଲ୍ ଯୋଡନ୍ତୁ।','ਪਹਿਲਾਂ ਆਪਣੀ ਜਨਮ ਪ੍ਰੋਫਾਈਲ ਜੋੜੋ।','প্ৰথমে আপোনাৰ জন্ম প্ৰফাইল যোগ কৰক।','Añade primero tu perfil de nacimiento.','Ajoutez d’abord votre profil de naissance.','Fügen Sie zuerst Ihr Geburtsprofil hinzu.','Adicione primeiro seu perfil de nascimento.','أضف ملف ميلادك أولاً.','まず出生プロフィールを追加してください。','请先添加出生资料。','Tambahkan profil kelahiran Anda terlebih dahulu.'],
unknownNote:['Birth time is unknown, so Lagna Gandanta is not judged and Tithi is approximate (12:00 PM used).','जन्म समय अज्ञात है, इसलिए लग्न गंडांत नहीं जाँचा गया और तिथि अनुमानित है (12:00 PM प्रयुक्त)।','ಜನ್ಮ ಸಮಯ ತಿಳಿದಿಲ್ಲ, ಆದ್ದರಿಂದ ಲಗ್ನ ಗಂಡಾಂತ ನಿರ್ಣಯಿಸಲಾಗಿಲ್ಲ ಮತ್ತು ತಿಥಿ ಅಂದಾಜು (12:00 PM ಬಳಸಲಾಗಿದೆ).','జన్మ సమయం తెలియదు, కాబట్టి లగ్న గండాంతం నిర్ణయించబడలేదు మరియు తిథి సుమారు (12:00 PM ఉపయోగించబడింది).','பிறந்த நேரம் தெரியாததால் லக்ன கண்டாந்தம் மதிப்பிடப்படவில்லை, திதி தோராயமானது (12:00 PM பயன்படுத்தப்பட்டது).','জন্ম সময় অজানা, তাই লগ্ন গণ্ডান্ত বিচার করা হয়নি এবং তিথি আনুমানিক (12:00 PM ব্যবহৃত)।','जन्म वेळ अज्ञात आहे, म्हणून लग्न गंडांत ठरवले नाही आणि तिथी अंदाजे आहे (12:00 PM वापरले).','જન્મ સમય અજ્ઞાત છે, તેથી લગ્ન ગંડાંત નક્કી કર્યું નથી અને તિથિ અંદાજિત છે (12:00 PM વપરાયું).','ജനന സമയം അറിയില്ല, അതിനാൽ ലഗ്ന ഗണ്ഡാന്തം വിലയിരുത്തിയില്ല, തിഥി ഏകദേശമാണ് (12:00 PM ഉപയോഗിച്ചു).','ଜନ୍ମ ସମୟ ଅଜଣା, ତେଣୁ ଲଗ୍ନ ଗଣ୍ଡାନ୍ତ ବିଚାର ହୋଇନାହିଁ ଏବଂ ତିଥି ଆନୁମାନିକ (12:00 PM ବ୍ୟବହୃତ)।','ਜਨਮ ਸਮਾਂ ਅਣਜਾਣ ਹੈ, ਇਸ ਲਈ ਲਗਨ ਗੰਡਾਂਤ ਨਹੀਂ ਜਾਂਚਿਆ ਅਤੇ ਤਿਥੀ ਅੰਦਾਜ਼ਨ ਹੈ (12:00 PM ਵਰਤਿਆ)।','জন্ম সময় অজ্ঞাত, সেয়েহে লগ্ন গণ্ডান্ত বিচাৰ কৰা হোৱা নাই আৰু তিথি আনুমানিক (12:00 PM ব্যৱহাৰ কৰা হৈছে)।','La hora de nacimiento es desconocida, por lo que no se juzga el Gandanta Lagna y el Tithi es aproximado (se usó 12:00 PM).','L’heure de naissance est inconnue, donc le Gandanta Lagna n’est pas jugé et le Tithi est approximatif (12:00 PM utilisé).','Die Geburtszeit ist unbekannt, daher wird Lagna-Gandanta nicht beurteilt und Tithi ist ungefähr (12:00 PM verwendet).','A hora de nascimento é desconhecida, por isso o Gandanta Lagna não é julgado e o Tithi é aproximado (12:00 PM usado).','وقت الولادة غير معروف، لذلك لا يُحكم على غاندانتا لاغنا والتيثي تقريبي (استُخدم 12:00 PM).','出生時刻が不明なため、ラグナ・ガンダンタは判定せず、ティティは概算です（12:00 PM 使用）。','出生时间未知，因此不判断 Lagna Gandanta，Tithi 为近似值（使用 12:00 PM）。','Waktu kelahiran tidak diketahui, jadi Gandanta Lagna tidak dinilai dan Tithi perkiraan (12:00 PM digunakan).'],
effectsText:['Classical texts describe a sensitive junction period: beginnings may need extra care, patience and steady routine. This is traditional guidance only, not a fixed fate, and many charts balance it through other strengths.','शास्त्रीय ग्रंथ इसे संवेदनशील संधि काल बताते हैं: शुरुआत में अतिरिक्त सावधानी, धैर्य और स्थिर दिनचर्या सहायक होती है। यह केवल पारंपरिक मार्गदर्शन है, निश्चित भाग्य नहीं, और कई कुंडलियों में अन्य बल इसे संतुलित करते हैं।','ಶಾಸ್ತ್ರೀಯ ಗ್ರಂಥಗಳು ಇದನ್ನು ಸೂಕ್ಷ್ಮ ಸಂಧಿ ಕಾಲ ಎಂದು ವಿವರಿಸುತ್ತವೆ: ಆರಂಭಗಳಿಗೆ ಹೆಚ್ಚಿನ ಎಚ್ಚರಿಕೆ, ತಾಳ್ಮೆ ಮತ್ತು ಸ್ಥಿರ ದಿನಚರಿ ಸಹಾಯಕ. ಇದು ಸಾಂಪ್ರದಾಯಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ, ನಿಶ್ಚಿತ ಭಾಗ್ಯವಲ್ಲ, ಮತ್ತು ಅನೇಕ ಜಾತಕಗಳಲ್ಲಿ ಇತರ ಬಲಗಳು ಇದನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತವೆ.','శాస్త్ర గ్రంథాలు దీనిని సున్నితమైన సంధి కాలంగా వర్ణిస్తాయి: ప్రారంభాలకు అదనపు జాగ్రత్త, ఓపిక మరియు స్థిర దినచర్య సహాయపడతాయి. ఇది సాంప్రదాయ మార్గదర్శనం మాత్రమే, నిశ్చిత విధి కాదు, అనేక జాతకాలలో ఇతర బలాలు దీనిని సమతుల్యం చేస్తాయి.','சாஸ்திர நூல்கள் இதை உணர்திறன் மிக்க சந்தி காலமாக விவரிக்கின்றன: தொடக்கங்களுக்கு கூடுதல் கவனம், பொறுமை மற்றும் நிலையான வழக்கம் உதவும். இது பாரம்பரிய வழிகாட்டல் மட்டுமே, நிலையான விதி அல்ல, பல ஜாதகங்களில் மற்ற பலங்கள் இதை சமநிலைப்படுத்தும்.','শাস্ত্রীয় গ্রন্থে এটিকে সংবেদনশীল সন্ধিকাল বলা হয়েছে: শুরুতে অতিরিক্ত সতর্কতা, ধৈর্য ও স্থির রুটিন সহায়ক। এটি কেবল ঐতিহ্যবাহী নির্দেশনা, নির্দিষ্ট ভাগ্য নয়, এবং অনেক কুণ্ডলীতে অন্য শক্তি এটি ভারসাম্য করে।','शास्त्रीय ग्रंथ याला संवेदनशील संधिकाल म्हणतात: सुरुवातीला अतिरिक्त काळजी, संयम व स्थिर दिनचर्या मदत करते. हे फक्त पारंपरिक मार्गदर्शन आहे, निश्चित नशीब नाही, आणि अनेक कुंडल्यांमध्ये इतर बळे याचा समतोल राखतात.','શાસ્ત્રીય ગ્રંથો આને સંવેદનશીલ સંધિકાળ કહે છે: શરૂઆતમાં વધારાની કાળજી, ધીરજ અને સ્થિર દિનચર્યા મદદરૂપ છે. આ માત્ર પરંપરાગત માર્ગદર્શન છે, નિશ્ચિત ભાગ્ય નથી, અને ઘણી કુંડળીઓમાં અન્ય બળો તેને સંતુલિત કરે છે.','ശാസ്ത്ര ഗ്രന്ഥങ്ങൾ ഇതിനെ സൂക്ഷ്മമായ സന്ധികാലമായി വിവരിക്കുന്നു: തുടക്കങ്ങൾക്ക് അധിക ശ്രദ്ധ, ക്ഷമ, സ്ഥിര ദിനചര്യ എന്നിവ സഹായിക്കും. ഇത് പരമ്പരാഗത മാർഗ്ഗനിർദ്ദേശം മാത്രമാണ്, നിശ്ചിത വിധിയല്ല, പല ജാതകങ്ങളിലും മറ്റ് ശക്തികൾ ഇതിനെ സന്തുലിതമാക്കുന്നു.','ଶାସ୍ତ୍ରୀୟ ଗ୍ରନ୍ଥ ଏହାକୁ ସମ୍ବେଦନଶୀଳ ସନ୍ଧିକାଳ ବୋଲି ବର୍ଣ୍ଣନା କରେ: ଆରମ୍ଭରେ ଅଧିକ ଯତ୍ନ, ଧୈର୍ଯ୍ୟ ଓ ସ୍ଥିର ଦିନଚର୍ଯ୍ୟା ସହାୟକ। ଏହା କେବଳ ପାରମ୍ପରିକ ମାର୍ଗଦର୍ଶନ, ନିଶ୍ଚିତ ଭାଗ୍ୟ ନୁହେଁ, ଏବଂ ଅନେକ ଜାତକରେ ଅନ୍ୟ ବଳ ଏହାକୁ ସନ୍ତୁଳିତ କରେ।','ਸ਼ਾਸਤਰੀ ਗ੍ਰੰਥ ਇਸਨੂੰ ਸੰਵੇਦਨਸ਼ੀਲ ਸੰਧੀ ਕਾਲ ਦੱਸਦੇ ਹਨ: ਸ਼ੁਰੂਆਤ ਵਿੱਚ ਵਾਧੂ ਸਾਵਧਾਨੀ, ਧੀਰਜ ਅਤੇ ਸਥਿਰ ਰੁਟੀਨ ਸਹਾਇਕ ਹੈ। ਇਹ ਸਿਰਫ਼ ਪਰੰਪਰਾਗਤ ਮਾਰਗਦਰਸ਼ਨ ਹੈ, ਨਿਸ਼ਚਿਤ ਕਿਸਮਤ ਨਹੀਂ, ਅਤੇ ਕਈ ਕੁੰਡਲੀਆਂ ਵਿੱਚ ਹੋਰ ਬਲ ਇਸਨੂੰ ਸੰਤੁਲਿਤ ਕਰਦੇ ਹਨ।','শাস্ত্ৰীয় গ্ৰন্থই ইয়াক সংবেদনশীল সন্ধিকাল বুলি বৰ্ণনা কৰে: আৰম্ভণিত অতিৰিক্ত সাৱধানতা, ধৈৰ্য আৰু স্থিৰ ৰুটিন সহায়ক। এইটো কেৱল পৰম্পৰাগত নিৰ্দেশনা, নিশ্চিত ভাগ্য নহয়, আৰু বহু কুণ্ডলীত আন শক্তিয়ে ইয়াক ভাৰসাম্য কৰে।','Los textos clásicos describen un período de unión sensible: los comienzos pueden necesitar cuidado extra, paciencia y rutina estable. Es solo guía tradicional, no un destino fijo, y muchas cartas lo equilibran con otras fortalezas.','Les textes classiques décrivent une période de jonction sensible : les débuts peuvent demander soin, patience et routine stable. C’est un guide traditionnel seulement, pas un destin fixe, et de nombreux thèmes l’équilibrent par d’autres forces.','Klassische Texte beschreiben eine empfindliche Verbindungszeit: Anfänge brauchen besondere Sorgfalt, Geduld und stabile Routine. Dies ist nur traditionelle Orientierung, kein festes Schicksal, und viele Horoskope gleichen es durch andere Stärken aus.','Textos clássicos descrevem um período de junção sensível: começos podem precisar de cuidado extra, paciência e rotina estável. É apenas orientação tradicional, não destino fixo, e muitos mapas o equilibram com outras forças.','تصف النصوص الكلاسيكية فترة التقاء حساسة: قد تحتاج البدايات إلى عناية إضافية وصبر وروتين ثابت. هذا إرشاد تقليدي فقط وليس قدرًا ثابتًا، وتوازنه خرائط كثيرة بقوى أخرى.','古典文献は敏感な接合期と述べます。始まりには特別な注意、忍耐、安定した日常が役立ちます。これは伝統的指針のみで固定された運命ではなく、多くのチャートでは他の強みが均衡します。','古典文献将其描述为敏感的交界期：开始时可能需要额外谨慎、耐心和稳定作息。这只是传统指导，并非固定命运，许多星盘会以其他力量平衡它。','Teks klasik menggambarkan masa persimpangan yang sensitif: permulaan mungkin memerlukan kehati-hatian ekstra, kesabaran, dan rutinitas stabil. Ini hanya panduan tradisional, bukan takdir tetap, dan banyak bagan menyeimbangkannya dengan kekuatan lain.'],
remedyText:['Traditional options: Gandanta Shanti with a qualified priest if you wish, Maha Mrityunjaya Mantra, charity/food donation, respecting elders, and calm, planned beginnings.','पारंपरिक विकल्प: चाहें तो योग्य पुजारी से गंडांत शांति, महा मृत्युंजय मंत्र, दान/अन्नदान, बड़ों का सम्मान और शांत, योजनाबद्ध शुरुआत।','ಸಾಂಪ್ರದಾಯಿಕ ಆಯ್ಕೆಗಳು: ಬಯಸಿದರೆ ಅರ್ಹ ಪುರೋಹಿತರಿಂದ ಗಂಡಾಂತ ಶಾಂತಿ, ಮಹಾ ಮೃತ್ಯುಂಜಯ ಮಂತ್ರ, ದಾನ/ಅನ್ನದಾನ, ಹಿರಿಯರ ಗೌರವ ಮತ್ತು ಶಾಂತ, ಯೋಜಿತ ಆರಂಭಗಳು.','సాంప్రదాయ ఎంపికలు: కోరుకుంటే అర్హ పురోహితుడితో గండాంత శాంతి, మహా మృత్యుంజయ మంత్రం, దానం/అన్నదానం, పెద్దల గౌరవం మరియు ప్రశాంత, ప్రణాళికాబద్ధ ప్రారంభాలు.','பாரம்பரிய விருப்பங்கள்: விரும்பினால் தகுதியான புரோகிதரிடம் கண்டாந்த சாந்தி, மகா மிருத்யுஞ்ஜய மந்திரம், தானம்/அன்னதானம், பெரியவர்களை மதித்தல் மற்றும் அமைதியான திட்டமிட்ட தொடக்கங்கள்.','ঐতিহ্যবাহী বিকল্প: চাইলে যোগ্য পুরোহিতের কাছে গণ্ডান্ত শান্তি, মহা মৃত্যুঞ্জয় মন্ত্র, দান/অন্নদান, বড়দের সম্মান এবং শান্ত পরিকল্পিত শুরু।','पारंपरिक पर्याय: इच्छा असल्यास पात्र पुरोहिताकडून गंडांत शांती, महा मृत्युंजय मंत्र, दान/अन्नदान, वडीलधाऱ्यांचा सन्मान आणि शांत नियोजित सुरुवात.','પરંપરાગત વિકલ્પો: ઈચ્છો તો લાયક પુરોહિત પાસે ગંડાંત શાંતિ, મહા મૃત્યુંજય મંત્ર, દાન/અન્નદાન, વડીલોનું સન્માન અને શાંત આયોજિત શરૂઆત.','പരമ്പരാഗത ഓപ്ഷനുകൾ: ആഗ്രഹിക്കുന്നുവെങ്കിൽ യോഗ്യനായ പുരോഹിതനിൽ നിന്ന് ഗണ്ഡാന്ത ശാന്തി, മഹാ മൃത്യുഞ്ജയ മന്ത്രം, ദാനം/അന്നദാനം, മുതിർന്നവരെ ബഹുമാനിക്കൽ, ശാന്തമായ ആസൂത്രിത തുടക്കങ്ങൾ.','ପାରମ୍ପରିକ ବିକଳ୍ପ: ଚାହିଁଲେ ଯୋଗ୍ୟ ପୁରୋହିତଙ୍କ ଦ୍ୱାରା ଗଣ୍ଡାନ୍ତ ଶାନ୍ତି, ମହା ମୃତ୍ୟୁଞ୍ଜୟ ମନ୍ତ୍ର, ଦାନ/ଅନ୍ନଦାନ, ବଡ଼ଙ୍କୁ ସମ୍ମାନ ଏବଂ ଶାନ୍ତ ଯୋଜନାବଦ୍ଧ ଆରମ୍ଭ।','ਪਰੰਪਰਾਗਤ ਵਿਕਲਪ: ਚਾਹੋ ਤਾਂ ਯੋਗ ਪੁਜਾਰੀ ਤੋਂ ਗੰਡਾਂਤ ਸ਼ਾਂਤੀ, ਮਹਾ ਮ੍ਰਿਤਯੁੰਜਯ ਮੰਤਰ, ਦਾਨ/ਅੰਨਦਾਨ, ਵੱਡਿਆਂ ਦਾ ਸਤਕਾਰ ਅਤੇ ਸ਼ਾਂਤ ਯੋਜਨਾਬੱਧ ਸ਼ੁਰੂਆਤ।','পৰম্পৰাগত বিকল্প: বিচাৰিলে যোগ্য পুৰোহিতৰ পৰা গণ্ডান্ত শান্তি, মহা মৃত্যুঞ্জয় মন্ত্ৰ, দান/অন্নদান, ডাঙৰক সন্মান আৰু শান্ত পৰিকল্পিত আৰম্ভণি।','Opciones tradicionales: Gandanta Shanti con un sacerdote calificado si lo deseas, mantra Maha Mrityunjaya, caridad/donación de alimentos, respeto a los mayores y comienzos tranquilos y planificados.','Options traditionnelles : Gandanta Shanti avec un prêtre qualifié si vous le souhaitez, mantra Maha Mrityunjaya, charité/don de nourriture, respect des aînés et débuts calmes et planifiés.','Traditionelle Optionen: Gandanta Shanti mit einem qualifizierten Priester, wenn Sie wünschen, Maha-Mrityunjaya-Mantra, Wohltätigkeit/Essensspende, Respekt vor Älteren und ruhige, geplante Anfänge.','Opções tradicionais: Gandanta Shanti com sacerdote qualificado, se desejar, mantra Maha Mrityunjaya, caridade/doação de alimentos, respeito aos mais velhos e começos calmos e planejados.','خيارات تقليدية: غاندانتا شانتي مع كاهن مؤهل إذا رغبت، مانترا ماها مريتيونجايا، صدقة/تبرع بالطعام، احترام الكبار، وبدايات هادئة ومخططة.','伝統的な選択肢：希望すれば資格ある僧侶によるガンダンタ・シャンティ、マハー・ムリティユンジャヤ・マントラ、慈善／食物の寄付、年長者への敬意、穏やかで計画的な始まり。','传统选择：如愿可由合格祭司举行 Gandanta Shanti、Maha Mrityunjaya 咒语、慈善／食物捐赠、尊敬长辈，以及平静有计划的开始。','Pilihan tradisional: Gandanta Shanti dengan pendeta yang memenuhi syarat jika Anda mau, Mantra Maha Mrityunjaya, amal/donasi makanan, menghormati orang tua, dan permulaan yang tenang dan terencana.'],
mini:['Note: AstroPulse has not created or fabricated any Dosha or Gandantara on its own. Everything shown above is strictly calculated from traditional Vedic texts based solely on the birth details you entered. View our','नोट: AstroPulse ने अपने आप कोई दोष या गंडांतरा नहीं बनाया है। ऊपर दिखाया गया सब कुछ केवल आपके द्वारा दिए गए जन्म विवरण के आधार पर पारंपरिक वैदिक ग्रंथों से गणना किया गया है। हमारा देखें','ಟಿಪ್ಪಣಿ: AstroPulse ತನ್ನಷ್ಟಕ್ಕೆ ಯಾವುದೇ ದೋಷ ಅಥವಾ ಗಂಡಾಂತರವನ್ನು ಸೃಷ್ಟಿಸಿಲ್ಲ. ಮೇಲೆ ತೋರಿಸಿರುವುದೆಲ್ಲವೂ ನೀವು ನೀಡಿದ ಜನ್ಮ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಗ್ರಂಥಗಳಿಂದ ಕಟ್ಟುನಿಟ್ಟಾಗಿ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ. ನಮ್ಮದನ್ನು ನೋಡಿ','గమనిక: AstroPulse స్వయంగా ఏ దోషాన్ని లేదా గండాంతరాన్ని సృష్టించలేదు. పైన చూపినదంతా మీరు నమోదు చేసిన జన్మ వివరాల ఆధారంగా సాంప్రదాయ వైదిక గ్రంథాల నుండి ఖచ్చితంగా లెక్కించబడింది. మా చూడండి','குறிப்பு: AstroPulse தானாக எந்த தோஷத்தையோ கண்டாந்தரத்தையோ உருவாக்கவில்லை. மேலே காட்டப்பட்ட அனைத்தும் நீங்கள் உள்ளிட்ட பிறப்பு விவரங்களின் அடிப்படையில் பாரம்பரிய வேத நூல்களிலிருந்து கண்டிப்பாக கணக்கிடப்பட்டது. எங்கள் பார்க்கவும்','নোট: AstroPulse নিজে কোনো দোষ বা গণ্ডান্তর তৈরি করেনি। উপরে দেখানো সবকিছু কেবল আপনার দেওয়া জন্ম বিবরণের ভিত্তিতে ঐতিহ্যবাহী বৈদিক গ্রন্থ থেকে কঠোরভাবে গণনা করা হয়েছে। আমাদের দেখুন','नोंद: AstroPulse ने स्वतः कोणताही दोष किंवा गंडांतर तयार केलेला नाही. वर दाखवलेले सर्व काही फक्त तुम्ही दिलेल्या जन्म तपशीलांवर आधारित पारंपरिक वैदिक ग्रंथांवरून काटेकोरपणे मोजले आहे. आमचे पहा','નોંધ: AstroPulse એ પોતાની મેળે કોઈ દોષ કે ગંડાંતર બનાવ્યો નથી. ઉપર બતાવેલ બધું માત્ર તમે દાખલ કરેલી જન્મ વિગતોના આધારે પરંપરાગત વૈદિક ગ્રંથોથી કડક રીતે ગણવામાં આવ્યું છે. અમારું જુઓ','കുറിപ്പ്: AstroPulse സ്വയം ഒരു ദോഷമോ ഗണ്ഡാന്തരമോ സൃഷ്ടിച്ചിട്ടില്ല. മുകളിൽ കാണിച്ചതെല്ലാം നിങ്ങൾ നൽകിയ ജനന വിവരങ്ങളുടെ അടിസ്ഥാനത്തിൽ പരമ്പരാഗത വൈദിക ഗ്രന്ഥങ്ങളിൽ നിന്ന് കർശനമായി കണക്കാക്കിയതാണ്. ഞങ്ങളുടെ കാണുക','ଟିପ୍ପଣୀ: AstroPulse ନିଜେ କୌଣସି ଦୋଷ କିମ୍ବା ଗଣ୍ଡାନ୍ତର ସୃଷ୍ଟି କରିନାହିଁ। ଉପରେ ଦେଖାଯାଇଥିବା ସବୁକିଛି କେବଳ ଆପଣ ଦେଇଥିବା ଜନ୍ମ ବିବରଣୀ ଆଧାରରେ ପାରମ୍ପରିକ ବୈଦିକ ଗ୍ରନ୍ଥରୁ କଠୋର ଭାବେ ଗଣନା କରାଯାଇଛି। ଆମର ଦେଖନ୍ତୁ','ਨੋਟ: AstroPulse ਨੇ ਆਪਣੇ ਆਪ ਕੋਈ ਦੋਸ਼ ਜਾਂ ਗੰਡਾਂਤਰ ਨਹੀਂ ਬਣਾਇਆ। ਉੱਪਰ ਦਿਖਾਇਆ ਸਭ ਕੁਝ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਦਿੱਤੇ ਜਨਮ ਵੇਰਵਿਆਂ ਦੇ ਆਧਾਰ ਤੇ ਪਰੰਪਰਾਗਤ ਵੈਦਿਕ ਗ੍ਰੰਥਾਂ ਤੋਂ ਸਖ਼ਤੀ ਨਾਲ ਗਿਣਿਆ ਗਿਆ ਹੈ। ਸਾਡਾ ਵੇਖੋ','টোকা: AstroPulse নিজে কোনো দোষ বা গণ্ডান্তৰ সৃষ্টি কৰা নাই। ওপৰত দেখুওৱা সকলো কেৱল আপুনি দিয়া জন্ম বিৱৰণৰ ভিত্তিত পৰম্পৰাগত বৈদিক গ্ৰন্থৰ পৰা কঠোৰভাৱে গণনা কৰা হৈছে। আমাৰ চাওক','Nota: AstroPulse no ha creado ni fabricado ningún Dosha o Gandantara por sí mismo. Todo lo mostrado arriba se calcula estrictamente desde textos védicos tradicionales basándose solo en los datos de nacimiento que ingresaste. Consulta nuestros','Note : AstroPulse n’a créé ni fabriqué aucun Dosha ou Gandantara de lui-même. Tout ce qui est montré ci-dessus est strictement calculé à partir de textes védiques traditionnels, uniquement sur la base des données de naissance que vous avez saisies. Voir nos','Hinweis: AstroPulse hat keinen Dosha oder Gandantara selbst geschaffen oder erfunden. Alles oben Gezeigte wird streng aus traditionellen vedischen Texten allein auf Grundlage der von Ihnen eingegebenen Geburtsdaten berechnet. Sehen Sie unsere','Nota: AstroPulse não criou nem fabricou nenhum Dosha ou Gandantara por si só. Tudo mostrado acima é calculado estritamente a partir de textos védicos tradicionais com base apenas nos dados de nascimento que você inseriu. Veja nossos','ملاحظة: لم ينشئ AstroPulse أو يختلق أي دوشا أو غاندانتارا من تلقاء نفسه. كل ما يظهر أعلاه محسوب بدقة من النصوص الفيدية التقليدية بناءً فقط على بيانات الولادة التي أدخلتها. اطلع على','注：AstroPulse はドーシャやガンダンタラを自ら作成・捏造していません。上記はすべて、入力された出生情報のみに基づき伝統的ヴェーダ文献から厳密に計算されています。当社の','注：AstroPulse 并未自行创造或捏造任何 Dosha 或 Gandantara。以上所有内容均严格根据您输入的出生资料、依据传统吠陀文献计算。查看我们的','Catatan: AstroPulse tidak menciptakan atau mengarang Dosha atau Gandantara apa pun sendiri. Semua yang ditampilkan di atas dihitung secara ketat dari teks Weda tradisional hanya berdasarkan detail kelahiran yang Anda masukkan. Lihat'],
viewTerms:['* Terms & Conditions','* नियम व शर्तें','* ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು','* నిబంధనలు & షరతులు','* விதிமுறைகள் & நிபந்தனைகள்','* শর্তাবলী','* अटी व शर्ती','* નિયમો અને શરતો','* നിബന്ധനകളും വ്യവസ്ഥകളും','* ସର୍ତ୍ତାବଳୀ','* ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ','* চৰ্তাৱলী','* Términos y condiciones','* Conditions générales','* Allgemeine Geschäftsbedingungen','* Termos e condições','* الشروط والأحكام','* 利用規約','* 条款与条件','* Syarat & Ketentuan']};
function gdt(k){const a=GDT_L[k];if(!a)return k;const i=GDT_LANGS.indexOf(typeof lang!='undefined'?lang:'en');return digits(i>=0&&a[i]?a[i]:a[0])}
function gdtEsc(s){return typeof esc=='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
// ---- Exact Gandantara engine ----
const GDT_JUNCTIONS=[
 {lon:0,nak:'Revati–Ashwini',signs:[11,0]},
 {lon:120,nak:'Ashlesha–Magha',signs:[3,4]},
 {lon:240,nak:'Jyeshtha–Mula',signs:[7,8]}];
function gdtDiff(lon,j){return ((norm360(lon)-j+540)%360)-180}
function gdtNearest(lon){let best=null;GDT_JUNCTIONS.forEach(j=>{const d=gdtDiff(lon,j.lon);if(!best||Math.abs(d)<Math.abs(best.d))best={j,d}});return best}
function gdtDeg(lon){lon=norm360(lon);const inSign=lon%30,d=Math.floor(inSign),m=Math.floor((inSign-d)*60),s=Math.round(((inSign-d)*60-m)*60);
 const ss=s==60?0:s,mm=s==60?m+1:m;return digits(d)+'°'+digits(String(mm).padStart(2,'0'))+'′'+digits(String(ss).padStart(2,'0'))+'″'}
function gdtDate(d){const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 return digits(String(d.getDate()).padStart(2,'0'))+' '+m[d.getMonth()]+' '+digits(d.getFullYear())}
function gdtDateTime(d){return gdtDate(d)+' '+digits(String(d.getHours()).padStart(2,'0'))+':'+digits(String(d.getMinutes()).padStart(2,'0'))}
function gdtPlace(p){return [p.city,p.state,p.country].filter(Boolean).join(', ')}
function gdtDashaWindows(p,c,planet){
 const v=vimshottari(p,c),now=new Date(),wins=[];
 v.periods.forEach(maha=>{dashaAntarList(maha).forEach(antar=>{
  if(maha.lord!==planet&&antar.lord!==planet)return;
  const start=new Date(Math.max(antar.start.getTime(),birthUtc(p).getTime()));
  if(antar.end<=birthUtc(p))return;
  wins.push({start,end:antar.end,maha:maha.lord,antar:antar.lord,
   status:now>=start&&now<=antar.end?'active':start>now?'upcoming':'closed'});
 })});
 wins.sort((a,b)=>a.start-b.start);
 const cur=wins.filter(w=>w.status=='active'),next=wins.filter(w=>w.status=='upcoming').slice(0,2),
       last=wins.filter(w=>w.status=='closed').slice(-1);
 return cur.concat(next.length?next:last);
}
const gdtTransitCache={};
function gdtTransitWindow(junctionLon){
 if(gdtTransitCache[junctionLon])return gdtTransitCache[junctionLon];
 // First active/upcoming interval (next 12 years) where Saturn/Jupiter/Rahu
 // sidereal longitude is within 3°20' of the junction point. 10-day scan.
 const out=[],now=Date.now(),step=10*86400000,limit=now+12*365.2425*86400000;
 ['Saturn','Jupiter','Rahu'].forEach(name=>{
  let start=null,prev=null;
  for(let t=now;t<=limit;t+=step){
   const inside=Math.abs(gdtDiff(sidLon(name,new Date(t)),junctionLon))<=10/3;
   if(inside&&start===null)start=t;
   if(!inside&&start!==null){out.push({planet:name,start:new Date(start),end:new Date(prev||t)});start=null;break}
   prev=t;
  }
  if(start!==null)out.push({planet:name,start:new Date(start),end:new Date(limit)});
 });
 out.sort((a,b)=>a.start-b.start);gdtTransitCache[junctionLon]=out;return out;
}
function gdtDetect(p){
 const c=chart(p),natal=jNatal(p,c),utc=birthUtc(p),items=[],checks=[];
 const addCheck=(label,lon,limit)=>{const n=gdtNearest(lon);
  checks.push({label,lon,dist:Math.abs(n.d),clear:Math.abs(n.d)>limit});return n};
 // 1. Nakshatra Gandanta (Moon): 3°20' zone, strict 2 ghatikas = 0°26'40"
 let n=addCheck(gdt('typeMoon'),c.sid,10/3);
 if(Math.abs(n.d)<=10/3)items.push({type:'typeMoon',planet:'Moon',dashaPlanet:'Moon',lon:c.sid,junction:n.j,d:n.d,strict:Math.abs(n.d)<=4/9});
 // 2. Lagna Gandanta: last/first 0°30' (not judged if birth time unknown)
 if(!p.unknownTime){n=addCheck(gdt('typeLagna'),c.lagnaLon,0.5);
  if(Math.abs(n.d)<=0.5)items.push({type:'typeLagna',planet:'Lagna',dashaPlanet:RASHI_LORD[c.lagnaRashi],lon:c.lagnaLon,junction:n.j,d:n.d,strict:Math.abs(n.d)<=4/9});}
 // 3. Tithi Gandanta: within 2 ghatikas (~0.407° elongation) of a
 // Purna->Nanda boundary (elongation 0/60/120/180/240/300).
 const elong=norm360(moonLon(utc)-sunLon(utc));
 const bounds=[0,60,120,180,240,300];
 let tb=null;bounds.forEach(b=>{const d=gdtDiff(elong,b);if(!tb||Math.abs(d)<Math.abs(tb.d))tb={b,d}});
 const tithiNum=Math.floor(elong/12)+1;
 checks.push({label:gdt('typeTithi'),lon:elong,dist:Math.abs(tb.d),clear:Math.abs(tb.d)>0.407,tithi:true,tithiNum});
 if(Math.abs(tb.d)<=0.407){const near=gdtNearest(c.sid);
  items.push({type:'typeTithi',planet:'Moon',dashaPlanet:'Moon',lon:c.sid,junction:near.j,d:tb.d,strict:true,elong,tithiNum,boundary:tb.b});}
 // 4. Other natal planets in the 3°20' junction zone
 ['Sun','Mars','Mercury','Jupiter','Venus','Saturn'].forEach(name=>{
  const lon=natal[name].lon,nn=gdtNearest(lon);
  if(Math.abs(nn.d)<=10/3)items.push({type:'typePlanet',planet:name,dashaPlanet:name,lon,junction:nn.j,d:nn.d,strict:Math.abs(nn.d)<=4/9});
 });
 items.forEach(it=>{
  it.dasha=gdtDashaWindows(p,c,it.dashaPlanet);
  it.transits=gdtTransitWindow(it.junction.lon);
 });
 return{c,natal,items,checks,elong,tithiNum};
}
function gdtItemTitle(it){
 const j=it.junction;
 const jName=j.nak+' '+gdt('junction')+' ('+rashiName(j.signs[0])+'–'+rashiName(j.signs[1])+')';
 if(it.type=='typePlanet')return gdt(it.type)+' · '+planetName(it.planet)+' · '+jName;
 return gdt(it.type)+' · '+jName;
}
function gdtHow(p,it){
 const sign=Math.floor(norm360(it.lon)/30),nak=Math.floor(norm360(it.lon)/(40/3)),
       pada=Math.floor((norm360(it.lon)%(40/3))/(10/3))+1;
 const side=it.d<0?'−':'+';
 let s=(it.planet=='Lagna'?gdt('typeLagna'):planetName(it.planet))+': '+rashiName(sign)+' '+gdtDeg(it.lon)
  +' · '+nakName(nak)+' '+(typeof padaPhrase=='function'?padaPhrase(pada):('Pada '+digits(pada)))
  +' · '+side+gdtDeg(Math.abs(it.d))+' / '+gdt('junction')+' '+digits(it.junction.lon)+'°'
  +' · '+(it.strict?gdt('strict'):gdt('standard'));
 if(it.type=='typeTithi')s+=' · Tithi '+digits(it.tithiNum)+' · '+gdtDeg(it.elong)+' / '+digits(it.boundary)+'°';
 return s;
}
function gdtCard(p,it){
 const dasha=it.dasha.map(w=>'<li>'+planetName(w.maha)+' / '+planetName(w.antar)+' · '
   +gdtDate(w.start)+' → '+gdtDate(w.end)+'</li>').join('');
 const trans=it.transits.map(w=>'<li>'+planetName(w.planet)+' · '
   +gdtDate(w.start)+' → '+gdtDate(w.end)+'</li>').join('');
 return '<details class="ytlCard gdtCard"><summary><span class="ytlName">'+gdtEsc(gdtItemTitle(it))+'</span>'
  +'<span class="ytlPill '+(it.strict?'gdtStrict':'ytl-upcoming')+'">'+(it.strict?gdt('strict'):gdt('standard'))+'</span>'
  +'<span class="ytlDates">'+gdtEsc(gdtHow(p,it))+'</span><span class="ytlArrow">›</span></summary>'
  +'<div class="ytlBody">'
  +'<p><b>'+gdt('birthDate')+':</b> '+digits(p.dob)+' · <b>'+gdt('birthTime')+':</b> '
  +(p.unknownTime?(typeof unknownTimeLabel=='function'?unknownTimeLabel():'12:00'):digits(p.time||''))
  +' · <b>'+gdt('birthPlace')+':</b> '+gdtEsc(gdtPlace(p))+'</p>'
  +'<p><b>'+gdt('how')+':</b> '+gdtEsc(gdtHow(p,it))+'</p>'
  +'<p><b>'+gdt('effects')+':</b> '+gdt('effectsText')+'</p>'
  +'<p><b>'+gdt('remedies')+':</b> '+gdt('remedyText')+'</p>'
  +'<h4>'+gdt('activation')+'</h4>'
  +(dasha?'<p><b>'+gdt('dashaWin')+' ('+planetName(it.dashaPlanet)+'):</b></p><ul>'+dasha+'</ul>':'')
  +(trans?'<p><b>'+gdt('transitWin')+':</b></p><ul>'+trans+'</ul>':'')
  +'</div></details>';
}
// List renderer for All/High/Upcoming/Past filters (was missing: ReferenceError).
function gdtListHTML(p,d,scan,f){
 scan=scan||{upcoming:[],past:[],pastReady:false};
 const natalCards=d.items.length?d.items.map(it=>gdtCard(p,it)).join('')
  :'<p class="muted">'+gdt('found0')+'</p>';
 const natal='<h3>'+gdc('natalHead')+'</h3>'+natalCards;
 const cards=list=>list.length?list.map(gdcCard).join(''):'<p class="muted">'+gdc('none')+'</p>';
 if(f==='past')return gdtPastAgeHTML(p,d,natalCards);
 if(f==='upcoming')return '<h3>'+gdc('cautionHead')+'</h3>'+cards(scan.upcoming)+natal;
 if(f==='high'){
  const hi=scan.upcoming.filter(g=>g.high).concat((scan.past||[]).filter(g=>g.high));
  return '<h3>'+gdc('high')+'</h3>'+(hi.length?hi.map(gdcCard).join('')
   :'<p class="muted">'+gdc('noneHigh')+'</p>')
   +(scan.pastReady?'':'<p class="muted" id="gdtPastLoading">'+gdc('pastLoading')+'</p>')+natal;
 }
 return '<h3>'+gdc('cautionHead')+'</h3>'+cards(scan.upcoming)+natal+gdtPastSectionHTML(scan);
}
function gdtPastSectionHTML(scan){
 let html='<h3>'+gdc('past')+'</h3><p class="muted">'+gdc('pastNote')+'</p>';
 if(!scan.pastReady)return html+'<p class="muted" id="gdtPastLoading">'+gdc('pastLoading')+'</p>';
 if(!scan.past.length)return html+'<p class="muted">'+gdc('nonePast')+'</p>';
 const range=gdc('pastRange').replace('{n}',digits(scan.past.length))
  .replace('{a}',gdtDate(scan.past[scan.past.length-1].peak.date))
  .replace('{b}',gdtDate(scan.past[0].peak.date));
 return html+'<p class="muted">'+gdtEsc(range)+'</p>'+scan.past.map(gdcCard).join('');
}
// ---- Full-life Past: 5-year age brackets (Past tab ONLY) ----
// Brackets are completed-age ranges from exact DOB to yesterday (IST):
// Birth (natal check), Age 1-5, 6-10, ... final bracket truncated at the
// current age with "(Up to Yesterday)". Rows render instantly; a bracket's
// day-by-day scan runs lazily only when that bracket is tapped, then caches.
let apGdtPastOrder='newest',apGdtAgeBrackets=[];
function gdtAddYearsUtc(y,m,d,n){return Date.UTC(y+n,m,d)}
function gdtAgeAt(dobParts,utc){
 let age=new Date(utc).getUTCFullYear()-dobParts[0];
 if(utc<gdtAddYearsUtc(dobParts[0],dobParts[1]-1,dobParts[2],age))age--;
 return age;
}
function gdtBuildAgeBrackets(p){
 const dob=String(p.dob||'').split('-').map(Number);
 if(dob.length!==3||!dob[0])return[];
 const tp=istParts(new Date()),todayUtc=Date.UTC(tp.y,tp.m,tp.d);
 const yesterdayUtc=todayUtc-86400000;
 const birthUtc=Date.UTC(dob[0],dob[1]-1,dob[2]);
 if(yesterdayUtc<birthUtc)return[];
 const curAge=gdtAgeAt(dob,yesterdayUtc),out=[];
 for(let start=1;start<=curAge;start+=5){
  const end=Math.min(start+4,curAge);
  const startUtc=gdtAddYearsUtc(dob[0],dob[1]-1,dob[2],start);
  const endUtc=end===curAge?yesterdayUtc
   :gdtAddYearsUtc(dob[0],dob[1]-1,dob[2],end+1)-86400000;
  out.push({startAge:start,endAge:end,startUtc,endUtc,
   startOff:Math.round((startUtc-todayUtc)/86400000),
   endOff:Math.round((endUtc-todayUtc)/86400000),
   upToYesterday:end===curAge});
 }
 return out;
}
function gdtAgeBracketLabel(b){
 return gdc('ageBracket').replace('{a}',digits(b.startAge)).replace('{b}',digits(b.endAge))
  +' ('+digits(new Date(b.startUtc).getUTCFullYear())+' – '
  +digits(new Date(b.endUtc).getUTCFullYear())+')'
  +(b.upToYesterday?' ('+gdc('upToYesterday')+')':'');
}
function gdtPastAgeHTML(p,d,natalCards){
 apGdtAgeBrackets=gdtBuildAgeBrackets(p);
 const birth='<details class="ytlCard gdtCard gdtAgeBracket"><summary>'
  +'<span class="ytlName">▶ '+gdc('birthBracket')+'</span>'
  +'<span class="ytlDates">'+digits(p.dob)+' · '
  +(p.unknownTime?(typeof unknownTimeLabel=='function'?unknownTimeLabel():'12:00'):digits(p.time||''))
  +' · '+gdtEsc(gdtPlace(p))+'</span><span class="ytlArrow">›</span></summary>'
  +'<div class="ytlBody">'+natalCards+'</div></details>';
 const rows=apGdtAgeBrackets.map(b=>{
  const cacheKey=gdcKey(p)+'|age'+b.startAge+'-'+b.endAge+'|'+b.startOff+'-'+b.endOff;
  const cached=gdcCache.ageBrackets&&gdcCache.ageBrackets[cacheKey];
  return '<details class="ytlCard gdtCard gdtAgeBracket" ontoggle="gdtAgeToggle(this,'
   +b.startAge+')"><summary><span class="ytlName">▶ '+gdtEsc(gdtAgeBracketLabel(b))+'</span>'
   +'<span class="ytlPill ytl-closed" id="gdtAgeCount'+b.startAge+'">'
   +(cached?digits(cached.length):'⚪')+'</span>'
   +'<span class="ytlArrow">›</span></summary>'
   +'<div class="ytlBody" id="gdtAgeBody'+b.startAge+'">'
   +(cached?gdtAgeBracketBody(p,b,cached):'')+'</div></details>';
 });
 const ordered=apGdtPastOrder==='birth'?[birth].concat(rows):rows.slice().reverse().concat([birth]);
 return '<h3>'+gdc('past')+'</h3><p class="muted">'+gdc('ageNote')+'</p>'
  +'<div class="ytlTabs">'
  +'<button type="button" class="ytlTab'+(apGdtPastOrder==='newest'?' on':'')
  +'" onclick="setGdtPastOrder(\'newest\')">'+gdc('newestFirst')+'</button>'
  +'<button type="button" class="ytlTab'+(apGdtPastOrder==='birth'?' on':'')
  +'" onclick="setGdtPastOrder(\'birth\')">'+gdc('birthFirst')+'</button></div>'
  +ordered.join('');
}
function gdtAgeBracketBody(p,b,groups){
 if(!groups.length)return '<p class="muted">'+gdc('noneAge')+'</p>';
 const dob=String(p.dob||'').split('-').map(Number);
 groups.forEach(g=>{
  const pp=istParts(g.peak.date);
  g.ageYears=gdtAgeAt(dob,Date.UTC(pp.y,pp.m,pp.d));
 });
 return groups.map(gdcCard).join('');
}
function gdtAgeToggle(el,startAge){
 if(!el.open)return;
 const p=gdtProfile();if(!p)return;
 const b=apGdtAgeBrackets.find(x=>x.startAge===startAge);if(!b)return;
 const body=document.getElementById('gdtAgeBody'+startAge);if(!body||body.innerHTML)return;
 const cacheKey=gdcKey(p)+'|age'+b.startAge+'-'+b.endAge+'|'+b.startOff+'-'+b.endOff;
 const cached=gdcCache.ageBrackets&&gdcCache.ageBrackets[cacheKey];
 if(cached){body.innerHTML=gdtAgeBracketBody(p,b,cached);return}
 body.innerHTML='<p class="muted">'+gdc('ageLoading')+'</p>';
 const key=gdcKey(p);let d;try{d=gdtDetect(p)}catch(e){body.innerHTML=gdtErrorHTML();return}
 gdcAgeScanAsync(p,d.c,b.startOff,b.endOff,cacheKey,groups=>{
  const cur=gdtProfile(),el2=document.getElementById('gdtAgeBody'+startAge);
  if(!cur||gdcKey(cur)!==key||!el2)return; // profile edited / modal closed
  el2.innerHTML=gdtAgeBracketBody(cur,b,groups);
  const cnt=document.getElementById('gdtAgeCount'+startAge);
  if(cnt)cnt.textContent=digits(groups.length);
 });
}
function setGdtPastOrder(o){
 apGdtPastOrder=o;
 const p=gdtProfile(),el=document.getElementById('gdtList');
 try{if(p&&el){const d=gdtDetect(p);el.innerHTML=gdtListHTML(p,d,gdcScan(p,d.c),apGdtFilter)}}catch(e){if(el)el.innerHTML=gdtErrorHTML()}
}
// Lazy past-5-years scan (chunked async, cached per exact profile).
// Runs on Past/All/High view; profile edit clears gdcCache so it recomputes.
function gdtEnsurePast(){
 if(apGdtFilter==='upcoming'||apGdtFilter==='past')return;
 const p=gdtProfile();if(!p)return;
 let d,scan;try{d=gdtDetect(p);scan=gdcScan(p,d.c)}catch(e){return}
 if(scan.pastReady)return;
 const key=gdcKey(p);
 gdcPastScanAsync(p,d.c,()=>{
  const el=document.getElementById('gdtList'),cur=gdtProfile();
  if(!el||!cur||gdcKey(cur)!==key)return; // modal closed or profile changed
  const d2=gdtDetect(cur);
  el.innerHTML=gdtListHTML(cur,d2,gdcScan(cur,d2.c),apGdtFilter);
 });
}
function setGdtFilter(f){
 apGdtFilter=f;
 document.querySelectorAll('#gandantaModal .ytlTab').forEach(b=>
  b.classList.toggle('on',b.dataset.f===f));
 const p=gdtProfile(),el=document.getElementById('gdtList');
 try{if(p&&el){const d=gdtDetect(p);el.innerHTML=gdtListHTML(p,d,gdcScan(p,d.c),f);gdtEnsurePast()}}catch(e){if(el)el.innerHTML=gdtErrorHTML()}
}
function gdtBodyHTML(){
 const p=gdtProfile();if(!p)return '<p class="muted">'+gdt('profile')+'</p>';
 const d=gdtDetect(p),scan=gdcScan(p,d.c);
 const summary=gdc('summary').replace('{n}',digits(scan.upcoming.length))
  .replace('{h}',digits(scan.upcoming.filter(g=>g.high).length))
  .replace('{m}',digits(d.items.length));
 const natalSummary=d.items.length?gdt('foundX').replace('{n}',digits(d.items.length)):gdt('found0');
 let html='<div class="gdtSummary '+(scan.upcoming.some(g=>g.high)?'gdtFound':'gdtFree')+'"><b>'
  +gdtEsc(summary)+'</b><br>'+gdtEsc(natalSummary)+'</div>'
  +'<p class="gdtBanner"><b>'+gdtEsc(p.name||'')+'</b> · <b>'+gdt('birthDate')+':</b> '+digits(p.dob)
  +' · <b>'+gdt('birthTime')+':</b> '+(p.unknownTime?(typeof unknownTimeLabel=='function'?unknownTimeLabel():'12:00'):digits(p.time||''))
  +' · <b>'+gdt('birthPlace')+':</b> '+gdtEsc(gdtPlace(p))+'</p>'
  +'<p class="muted">'+gdt('checked')+' · Lahiri (Chitrapaksha)</p>'
  +'<p class="muted">'+gdc('scanNote')+'</p>';
 if(p.unknownTime)html+='<p class="muted">'+gdt('unknownNote')+'</p>';
 const tabs=[['all',gdc('all')],['high',gdc('high')],['upcoming',gdc('upcoming')],['past',gdc('past')]];
 html+='<div class="ytlTabs">'+tabs.map(t=>'<button type="button" class="ytlTab'
  +(apGdtFilter===t[0]?' on':'')+'" data-f="'+t[0]+'" onclick="setGdtFilter(\''+t[0]+'\')">'
  +t[1]+'</button>').join('')+'</div>'
  +'<div id="gdtList">'+gdtListHTML(p,d,scan,apGdtFilter)+'</div>';
 html+='<p class="gdtMini">'+gdc('mini')+' <button type="button" class="gdtTermsLink" onclick="openTermsModal()">'
   +gdt('viewTerms')+'</button> '+((typeof lang!='undefined'&&lang=='kn')?'(ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ)':'(Bangalore, Karnataka)')+'.</p>';
 return html;
}
// Safe profile parsing: accept DOB as YYYY-MM-DD / DD/MM/YYYY / DD-MM-YYYY
// and TOB as HH:MM / H:MM AM|PM / HH.MM; never crash on missing fields.
function gdtSafeProfile(p){
 if(!p)return null;
 const q=Object.assign({},p);
 let dob=String(q.dob||'').trim();
 let m=dob.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
 if(m)q.dob=m[1]+'-'+String(+m[2]).padStart(2,'0')+'-'+String(+m[3]).padStart(2,'0');
 else{m=dob.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if(m)q.dob=m[3]+'-'+String(+m[2]).padStart(2,'0')+'-'+String(+m[1]).padStart(2,'0');}
 let tm=String(q.time||'').trim();
 m=tm.match(/^(\d{1,2})[:.](\d{2})(?::\d{2})?\s*([AaPp][Mm])?/);
 if(m){let hh=+m[1];const ap=(m[3]||'').toLowerCase();
  if(ap==='pm'&&hh<12)hh+=12;if(ap==='am'&&hh===12)hh=0;
  q.time=String(hh%24).padStart(2,'0')+':'+m[2];}
 else if(!q.unknownTime)q.time='12:00';
 if(!q.city)q.city='Bangalore';
 const lat=parseFloat(q.lat),lon=parseFloat(q.lon);
 if(isFinite(lat))q.lat=lat;else delete q.lat;
 if(isFinite(lon))q.lon=lon;else delete q.lon;
 return q;
}
function gdtProfile(){try{var p=(typeof getResolvedBirthProfile=='function'?getResolvedBirthProfile():(typeof getActiveBirthProfile=='function'?getActiveBirthProfile():profile()));return p?gdtSafeProfile(p):null}catch(e){return null}}
function gdtErrorHTML(){
 var has=false;try{has=!!gdtProfile()}catch(e){}
 var msg=has?('🔄 <button type="button" class="ghost" onclick="openGandanta()">Retry</button>'):gdt('profile');
 return '<p class="muted">'+msg+'</p>'
  +'<p class="gdtMini">'+gdc('mini')+' <button type="button" class="gdtTermsLink" onclick="openTermsModal()">'
  +gdt('viewTerms')+'</button> '+((typeof lang!='undefined'&&lang=='kn')?'(ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ)':'(Bangalore, Karnataka)')+'.</p>';
}
// Zero-crash open: modal shell paints FIRST (0ms), calculation runs after
// paint inside try/catch so a math/field error can never block opening.
function openGandanta(){
 let el=document.getElementById('gandantaModal');
 if(!el){el=document.createElement('div');el.id='gandantaModal';document.body.appendChild(el)}
 try{if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('gandanta',openGandanta,()=>{el.innerHTML=''})}catch(e){}
 let title='Gandantara (Ganda & Caution Periods)',badge='';
 try{title=gdc('title');badge=gdc('badge')}catch(e){}
 el.innerHTML='<div class="modalOverlay ytlOverlay" style="display:flex;z-index:99999;pointer-events:auto;touch-action:manipulation" role="dialog" aria-modal="true" aria-label="'+gdtEsc(title)+'" onclick="if(event.target==this)closeGandanta()">'
  +'<div class="modalBox ytlBox gdtBox">'+(typeof apModalBackHTML=='function'?apModalBackHTML():'')
  +'<button type="button" class="modalClose ghost" aria-label="Close" onclick="closeGandanta()">✕</button>'
  +'<h2>🛡 '+gdtEsc(title)+'</h2><p class="muted">'+gdtEsc(badge)+'</p>'
  +'<div id="gdtBody"><p class="muted">'+gdc('ageLoading')+'</p></div></div></div>';
 document.body.classList.add('modalOpen');
 const fill=()=>{
  const body=document.getElementById('gdtBody');if(!body)return; // closed already
  try{
   if(typeof Astronomy=='undefined'||typeof chart!='function'||typeof gdcScan!='function')
    throw new Error('engine not ready');
   body.innerHTML=gdtBodyHTML();
  }catch(err){
   try{console.warn('Gandantara:',err&&err.message)}catch(e){}
   body.innerHTML=gdtErrorHTML();
  }
  try{gdtEnsurePast()}catch(e){}
 };
 if(window.requestAnimationFrame)requestAnimationFrame(()=>setTimeout(fill,0));
 else setTimeout(fill,0);
}
function openGandantaraModal(){return openGandanta()}
function closeGandanta(){if(typeof apModalClose=='function')apModalClose('gandanta');
 else{const el=document.getElementById('gandantaModal');if(el)el.innerHTML='';document.body.classList.remove('modalOpen')}}
// ---- Terms & Conditions modal ----
function termsBodyHTML(){
 const i=GDT_LANGS.indexOf(typeof lang!='undefined'?lang:'en'),idx=i>=0?i:0;
 return GDT_TERMS_H[idx].map((h,n)=>'<section class="gdtTermsSec"><h3>'+digits(h)+'</h3><p>'
   +digits(GDT_TERMS_B[idx][n])+'</p></section>').join('')
  +'<p class="muted">AstroPulse · astropulseblr.vercel.app · '
  +'<a href="mailto:astropulseblr@gmail.com">astropulseblr@gmail.com</a></p>';
}
function openTermsModal(){
 let el=document.getElementById('termsModal');
 if(!el){el=document.createElement('div');el.id='termsModal';document.body.appendChild(el)}
 if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('terms',openTermsModal,()=>{el.innerHTML=''});
 el.innerHTML='<div class="modalOverlay ytlOverlay" role="dialog" aria-modal="true" aria-label="'+gdtEsc(gdt('termsTitle'))+'" onclick="if(event.target==this)closeTermsModal()">'
  +'<div class="modalBox ytlBox gdtBox">'+(typeof apModalBackHTML=='function'?apModalBackHTML():'')
  +'<button type="button" class="modalClose ghost" aria-label="Close" onclick="closeTermsModal()">✕</button>'
  +'<h2>📜 '+gdt('termsTitle')+'</h2>'+termsBodyHTML()+'</div></div>';
 document.body.classList.add('modalOpen');
}
function closeTermsModal(){if(typeof apModalClose=='function')apModalClose('terms');
 else{const el=document.getElementById('termsModal');if(el)el.innerHTML='';document.body.classList.remove('modalOpen')}}
function termsBtnHTML(cls){return '<button type="button" class="'+(cls||'ghost')+'" onclick="openTermsModal()">📜 '+gdt('termsTitle')+'</button>'}
