// AstroPulse Yoga Status & Timeline — exact natal detection + Vimshottari windows.
const YTL_LANGS=['en','hi','kn','te','ta','bn','mr','gu','ml','or','pa','as','es','fr','de','pt','ar','ja','zh','id'];
const YTL_L={
title:['Yoga Status & Timeline','योग स्थिति और समयरेखा','ಯೋಗ ಸ್ಥಿತಿ ಮತ್ತು ಕಾಲರೇಖೆ','యోగ స్థితి & కాలరేఖ','யோக நிலை & காலவரிசை','যোগ অবস্থা ও সময়রেখা','योग स्थिती व कालरेषा','યોગ સ્થિતિ અને સમયરેખા','യോഗ നിലയും കാലരേഖയും','ଯୋଗ ସ୍ଥିତି ଓ ସମୟରେଖା','ਯੋਗ ਸਥਿਤੀ ਅਤੇ ਸਮਾਂਰੇਖਾ','যোগ অৱস্থা আৰু সময়ৰেখা','Estado y cronología de yogas','État et chronologie des yogas','Yoga-Status & Zeitlinie','Estado e cronologia dos yogas','حالة اليوغا والجدول الزمني','ヨーガの状態と年表','Yoga 状态与时间线','Status & Linimasa Yoga'],
badge:['Active · Past · Future','सक्रिय · भूत · भविष्य','ಸಕ್ರಿಯ · ಹಿಂದಿನ · ಮುಂದಿನ','సక్రియం · గతం · భవిష్యత్తు','செயலில் · கடந்த · எதிர்காலம்','সক্রিয় · অতীত · ভবিষ্যৎ','सक्रिय · भूत · भविष्य','સક્રિય · ભૂત · ભવિષ્ય','സജീവം · കഴിഞ്ഞത് · ഭാവി','ସକ୍ରିୟ · ଅତୀତ · ଭବିଷ୍ୟତ','ਸਰਗਰਮ · ਬੀਤਿਆ · ਭਵਿੱਖ','সক্ৰিয় · অতীত · ভৱিষ্যত','Activo · Pasado · Futuro','Actif · Passé · Futur','Aktiv · Vergangenheit · Zukunft','Ativo · Passado · Futuro','نشط · الماضي · المستقبل','現在 · 過去 · 未来','当前 · 过去 · 未来','Aktif · Lalu · Masa Depan'],
all:['All','सभी','ಎಲ್ಲಾ','అన్నీ','அனைத்தும்','সব','सर्व','બધા','എല്ലാം','ସବୁ','ਸਾਰੇ','সকলো','Todo','Tout','Alle','Todos','الكل','すべて','全部','Semua'],
active:['🟢 Active Now','🟢 अभी सक्रिय','🟢 ಈಗ ಸಕ್ರಿಯ','🟢 ఇప్పుడు సక్రియం','🟢 இப்போது செயலில்','🟢 এখন সক্রিয়','🟢 आता सक्रिय','🟢 હવે સક્રિય','🟢 ഇപ്പോൾ സജീവം','🟢 ଏବେ ସକ୍ରିୟ','🟢 ਹੁਣ ਸਰਗਰਮ','🟢 এতিয়া সক্ৰিয়','🟢 Activo ahora','🟢 Actif maintenant','🟢 Jetzt aktiv','🟢 Ativo agora','🟢 نشط الآن','🟢 現在有効','🟢 当前有效','🟢 Aktif Sekarang'],
upcoming:['🟡 Upcoming','🟡 आगामी','🟡 ಮುಂದಿನ','🟡 రాబోయే','🟡 வரவிருக்கும்','🟡 আসন্ন','🟡 आगामी','🟡 આગામી','🟡 വരാനിരിക്കുന്ന','🟡 ଆସନ୍ତା','🟡 ਆਉਣ ਵਾਲਾ','🟡 আগন্তুক','🟡 Próximo','🟡 À venir','🟡 Bevorstehend','🟡 Próximo','🟡 القادم','🟡 今後','🟡 即将到来','🟡 Mendatang'],
closed:['⚪ Closed','⚪ समाप्त','⚪ ಮುಗಿದಿದೆ','⚪ ముగిసింది','⚪ முடிந்தது','⚪ শেষ','⚪ समाप्त','⚪ પૂર્ણ','⚪ കഴിഞ്ഞു','⚪ ଶେଷ','⚪ ਸਮਾਪਤ','⚪ শেষ','⚪ Cerrado','⚪ Terminé','⚪ Abgeschlossen','⚪ Encerrado','⚪ منتهي','⚪ 終了','⚪ 已结束','⚪ Selesai'],
strong:['Strong','मज़बूत','ಬಲಿಷ್ಠ','బలమైన','வலுவான','শক্তিশালী','मजबूत','મજબૂત','ശക്തം','ଶକ୍ତିଶାଳୀ','ਮਜ਼ਬੂਤ','শক্তিশালী','Fuerte','Fort','Stark','Forte','قوي','強い','强','Kuat'],
moderate:['Moderate','मध्यम','ಮಧ್ಯಮ','మధ్యస్థం','மிதமான','মাঝারি','मध्यम','મધ્યમ','മിതം','ମଧ୍ୟମ','ਮੱਧਮ','মজলীয়া','Moderado','Modéré','Mäßig','Moderado','متوسط','中程度','中等','Sedang'],
mild:['Mild','हल्का','ಸೌಮ್ಯ','తేలికపాటి','லேசான','হালকা','हलका','હળવું','ലഘു','ହାଲୁକା','ਹਲਕਾ','পাতল','Leve','Léger','Mild','Leve','خفيف','穏やか','轻微','Ringan'],
forming:['Forming planets & houses','बनाने वाले ग्रह और भाव','ರಚಿಸುವ ಗ್ರಹಗಳು ಮತ್ತು ಮನೆಗಳು','ఏర్పరిచే గ్రహాలు & భావాలు','உருவாக்கும் கிரகங்கள் & வீடுகள்','গঠনকারী গ্রহ ও ভাব','घडवणारे ग्रह व भाव','બનાવતા ગ્રહો અને ભાવ','രൂപപ്പെടുത്തുന്ന ഗ്രഹങ്ങളും ഭാവങ്ങളും','ଗଠନକାରୀ ଗ୍ରହ ଓ ଭାବ','ਬਣਾਉਣ ਵਾਲੇ ਗ੍ਰਹਿ ਅਤੇ ਭਾਵ','গঠনকাৰী গ্ৰহ আৰু ভাৱ','Planetas y casas formadores','Planètes et maisons formatrices','Bildende Planeten & Häuser','Planetas e casas formadores','الكواكب والبيوت المكوّنة','形成する惑星とハウス','形成行星与宫位','Planet & rumah pembentuk'],
activation:['Exact activation period','सटीक सक्रिय अवधि','ನಿಖರ ಸಕ್ರಿಯ ಅವಧಿ','ఖచ్చితమైన సక్రియ కాలం','சரியான செயல்பாட்டு காலம்','সঠিক সক্রিয় সময়','अचूक सक्रिय कालावधी','ચોક્કસ સક્રિય સમય','കൃത്യമായ സജീവ കാലം','ସଠିକ୍ ସକ୍ରିୟ ଅବଧି','ਸਹੀ ਸਰਗਰਮ ਸਮਾਂ','সঠিক সক্ৰিয় সময়','Período exacto de activación','Période exacte d’activation','Genauer Aktivierungszeitraum','Período exato de ativação','فترة التفعيل الدقيقة','正確な活性期間','确切生效期','Periode aktivasi tepat'],
trigger:['Trigger','प्रेरक','ಪ್ರಚೋದನೆ','ప్రేరకం','தூண்டுதல்','প্রেরক','प्रेरक','પ્રેરક','പ്രേരകം','ପ୍ରେରକ','ਟ੍ਰਿਗਰ','প্ৰেৰক','Activador','Déclencheur','Auslöser','Gatilho','المحفز','きっかけ','触发','Pemicu'],
effects:['Plain-language effects','सरल भाषा में प्रभाव','ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಪರಿಣಾಮಗಳು','సరళ భాషలో ప్రభావాలు','எளிய மொழியில் விளைவுகள்','সহজ ভাষায় প্রভাব','सोप्या भाषेत परिणाम','સરળ ભાષામાં અસરો','ലളിത ഭാഷയിലെ ഫലങ്ങൾ','ସରଳ ଭାଷାରେ ପ୍ରଭାବ','ਸਰਲ ਭਾਸ਼ਾ ਵਿੱਚ ਪ੍ਰਭਾਵ','সহজ ভাষাত প্ৰভাৱ','Efectos en lenguaje sencillo','Effets en langage simple','Wirkungen in einfacher Sprache','Efeitos em linguagem simples','الآثار بلغة بسيطة','わかりやすい影響','通俗影响','Efek bahasa sederhana'],
career:['Career','करियर','ವೃತ್ತಿ','వృత్తి','தொழில்','ক্যারিয়ার','करिअर','કારકિર્દી','കരിയർ','କ୍ୟାରିୟର','ਕਰੀਅਰ','কেৰিয়াৰ','Carrera','Carrière','Karriere','Carreira','المهنة','仕事','事业','Karier'],
wealth:['Wealth','धन','ಸಂಪತ್ತು','సంపద','செல்வம்','সম্পদ','संपत्ती','સંપત્તિ','സമ്പത്ത്','ସମ୍ପଦ','ਧਨ','সম্পদ','Riqueza','Richesse','Wohlstand','Riqueza','الثروة','富','财富','Kekayaan'],
love:['Relationships','संबंध','ಸಂಬಂಧಗಳು','సంబంధాలు','உறவுகள்','সম্পর্ক','नाती','સંબંધો','ബന്ധങ്ങൾ','ସମ୍ପର୍କ','ਰਿਸ਼ਤੇ','সম্পৰ্ক','Relaciones','Relations','Beziehungen','Relacionamentos','العلاقات','人間関係','关系','Hubungan'],
health:['Health','स्वास्थ्य','ಆರೋಗ್ಯ','ఆరోగ్యం','ஆரோக்கியம்','স্বাস্থ্য','आरोग्य','આરોગ્ય','ആരോഗ്യം','ସ୍ୱାସ୍ଥ୍ୟ','ਸਿਹਤ','স্বাস্থ্য','Salud','Santé','Gesundheit','Saúde','الصحة','健康','健康','Kesehatan'],
tip:['Practical tip / remedy','व्यावहारिक सुझाव / उपाय','ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ / ಪರಿಹಾರ','ఆచరణాత్మక చిట్కా / పరిహారం','நடைமுறை குறிப்பு / பரிகாரம்','ব্যবহারিক টিপস / প্রতিকার','व्यावहारिक टीप / उपाय','વ્યવહારુ ટિપ / ઉપાય','പ്രായോഗിക നുറുങ്ങ് / പരിഹാരം','ବ୍ୟବହାରିକ ଟିପ୍ସ / ଉପାୟ','ਵਿਹਾਰਕ ਸੁਝਾਅ / ਉਪਾਅ','ব্যৱহাৰিক টিপছ / প্ৰতিকাৰ','Consejo práctico / remedio','Conseil pratique / remède','Praktischer Tipp / Heilmittel','Dica prática / remédio','نصيحة عملية / علاج','実用的な助言／対策','实用建议／化解','Tips praktis / pengobatan'],
left:['left','शेष','ಉಳಿದಿದೆ','మిగిలింది','மீதம்','বাকি','शिल्लक','બાકી','ബാക്കി','ବାକି','ਬਾਕੀ','বাকী','restante','restant','übrig','restante','متبقي','残り','剩余','tersisa'],
startsIn:['Starts in','शुरू होगा','ಪ್ರಾರಂಭವಾಗುತ್ತದೆ','ప్రారంభమవుతుంది','தொடங்கும்','শুরু হবে','सुरू होईल','શરૂ થશે','തുടങ്ങും','ଆରମ୍ଭ ହେବ','ਸ਼ੁਰੂ ਹੋਵੇਗਾ','আৰম্ভ হ’ব','Comienza en','Commence dans','Beginnt in','Começa em','يبدأ خلال','開始まで','开始于','Mulai dalam'],
none:['No yoga in this group for your exact chart.','आपकी सटीक कुंडली में इस समूह में कोई योग नहीं है।','ನಿಮ್ಮ ನಿಖರ ಜಾತಕದಲ್ಲಿ ಈ ಗುಂಪಿನಲ್ಲಿ ಯಾವುದೇ ಯೋಗವಿಲ್ಲ.','మీ ఖచ్చితమైన జాతకంలో ఈ సమూహంలో యోగం లేదు.','உங்கள் சரியான ஜாதகத்தில் இந்த குழுவில் யோகம் இல்லை.','আপনার সঠিক কুণ্ডলীতে এই দলে কোনো যোগ নেই।','तुमच्या अचूक कुंडलीत या गटात योग नाही.','તમારી ચોક્કસ કુંડળીમાં આ જૂથમાં કોઈ યોગ નથી.','നിങ്ങളുടെ കൃത്യമായ ജാതകത്തിൽ ഈ ഗ്രൂപ്പിൽ യോഗമില്ല.','ଆପଣଙ୍କ ସଠିକ୍ ଜାତକରେ ଏହି ଗୋଷ୍ଠୀରେ ଯୋଗ ନାହିଁ।','ਤੁਹਾਡੀ ਸਹੀ ਕੁੰਡਲੀ ਵਿੱਚ ਇਸ ਸਮੂਹ ਵਿੱਚ ਕੋਈ ਯੋਗ ਨਹੀਂ।','আপোনাৰ সঠিক কুণ্ডলীত এই গোটত কোনো যোগ নাই।','No hay yoga en este grupo para tu carta exacta.','Aucun yoga dans ce groupe pour votre thème exact.','Kein Yoga in dieser Gruppe für Ihr genaues Horoskop.','Nenhum yoga neste grupo para o seu mapa exato.','لا توجد يوغا في هذه المجموعة لخريطتك الدقيقة.','正確なチャートではこのグループにヨーガはありません。','您的确切星盘中此组没有 Yoga。','Tidak ada yoga dalam kelompok ini untuk bagan tepat Anda.'],
profile:['Add your birth profile first.','पहले अपना जन्म प्रोफ़ाइल जोड़ें।','ಮೊದಲು ನಿಮ್ಮ ಜನ್ಮ ಪ್ರೊಫೈಲ್ ಸೇರಿಸಿ.','ముందు మీ జన్మ ప్రొఫైల్ జోడించండి.','முதலில் உங்கள் பிறப்பு சுயவிவரத்தைச் சேர்க்கவும்.','প্রথমে আপনার জন্ম প্রোফাইল যোগ করুন।','आधी तुमची जन्म प्रोफाइल जोडा.','પહેલા તમારી જન્મ પ્રોફાઇલ ઉમેરો.','ആദ്യം നിങ്ങളുടെ ജനന പ്രൊഫൈൽ ചേർക്കുക.','ପ୍ରଥମେ ଆପଣଙ୍କ ଜନ୍ମ ପ୍ରୋଫାଇଲ୍ ଯୋଡନ୍ତୁ।','ਪਹਿਲਾਂ ਆਪਣੀ ਜਨਮ ਪ੍ਰੋਫਾਈਲ ਜੋੜੋ।','প্ৰথমে আপোনাৰ জন্ম প্ৰফাইল যোগ কৰক।','Añade primero tu perfil de nacimiento.','Ajoutez d’abord votre profil de naissance.','Fügen Sie zuerst Ihr Geburtsprofil hinzu.','Adicione primeiro seu perfil de nascimento.','أضف ملف ميلادك أولاً.','まず出生プロフィールを追加してください。','请先添加出生资料。','Tambahkan profil kelahiran Anda terlebih dahulu.'],
transit:['Live transit note','वर्तमान गोचर टिप्पणी','ಪ್ರಸ್ತುತ ಸಂಚಾರ ಟಿಪ್ಪಣಿ','ప్రస్తుత సంచార గమనిక','தற்போதைய கோசார குறிப்பு','বর্তমান গোচর নোট','सध्याची गोचर नोंद','વર્તમાન ગોચર નોંધ','നിലവിലെ ഗോചര കുറിപ്പ്','ବର୍ତ୍ତମାନ ଗୋଚର ଟିପ୍ପଣୀ','ਮੌਜੂਦਾ ਗੋਚਰ ਨੋਟ','বৰ্তমান গোচৰ টোকা','Nota de tránsito actual','Note de transit actuel','Aktuelle Transitnotiz','Nota de trânsito atual','ملاحظة العبور الحالي','現在のトランジット注記','当前行运说明','Catatan transit saat ini'],
windows:['Activation windows','सक्रिय अवधियाँ','ಸಕ್ರಿಯ ಅವಧಿಗಳು','సక్రియ కాలాలు','செயல்பாட்டு காலங்கள்','সক্রিয় সময়সমূহ','सक्रिय कालावधी','સક્રિય સમયગાળા','സജീവ കാലങ്ങൾ','ସକ୍ରିୟ ଅବଧି','ਸਰਗਰਮ ਸਮੇਂ','সক্ৰিয় সময়','Ventanas de activación','Fenêtres d’activation','Aktivierungsfenster','Janelas de ativação','نوافذ التفعيل','活性期間','生效窗口','Jendela aktivasi'],
good:['This supports steady progress when you act with planning and consistency.','योजना और निरंतरता से कार्य करने पर यह स्थिर प्रगति का समर्थन करता है।','ಯೋಜನೆ ಮತ್ತು ಸ್ಥಿರತೆಯಿಂದ ಕಾರ್ಯನಿರ್ವಹಿಸಿದಾಗ ಇದು ಸ್ಥಿರ ಪ್ರಗತಿಯನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.','ప్రణాళిక మరియు స్థిరత్వంతో పనిచేస్తే ఇది స్థిరమైన పురోగతిని సమర్థిస్తుంది.','திட்டமிடல் மற்றும் நிலைத்தன்மையுடன் செயல்பட்டால் இது நிலையான முன்னேற்றத்தை ஆதரிக்கிறது.','পরিকল্পনা ও ধারাবাহিকতায় কাজ করলে এটি স্থির অগ্রগতি সমর্থন করে।','नियोजन व सातत्याने काम केल्यास हे स्थिर प्रगतीला पाठिंबा देते.','આયોજન અને સાતત્યથી કાર્ય કરો ત્યારે આ સ્થિર પ્રગતિને ટેકો આપે છે.','ആസൂത്രണത്തോടെയും സ്ഥിരതയോടെയും പ്രവർത്തിക്കുമ്പോൾ ഇത് സ്ഥിരമായ പുരോഗതിയെ പിന്തുണയ്ക്കുന്നു.','ଯୋଜନା ଓ ସ୍ଥିରତା ସହ କାମ କଲେ ଏହା ସ୍ଥିର ଅଗ୍ରଗତିକୁ ସମର୍ଥନ କରେ।','ਯੋਜਨਾ ਅਤੇ ਨਿਰੰਤਰਤਾ ਨਾਲ ਕੰਮ ਕਰਨ ਤੇ ਇਹ ਸਥਿਰ ਤਰੱਕੀ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।','পৰিকল্পনা আৰু ধাৰাবাহিকতাৰে কাম কৰিলে ই স্থিৰ অগ্ৰগতিক সমৰ্থন কৰে।','Apoya el progreso constante cuando actúas con planificación y constancia.','Soutient un progrès régulier avec planification et constance.','Unterstützt stetigen Fortschritt bei Planung und Beständigkeit.','Apoia progresso constante com planejamento e consistência.','يدعم التقدم الثابت عند العمل بتخطيط واستمرارية.','計画と継続性をもって行動すると着実な進歩を支えます。','当您有计划且持续行动时，它支持稳定进步。','Mendukung kemajuan stabil saat Anda bertindak dengan perencanaan dan konsistensi.'],
careful:['Use patience, avoid rushed commitments, and keep routine and savings steady.','धैर्य रखें, जल्दबाज़ी के वादों से बचें और दिनचर्या व बचत स्थिर रखें।','ತಾಳ್ಮೆ ಇರಲಿ, ಆತುರದ ಬದ್ಧತೆಗಳನ್ನು ತಪ್ಪಿಸಿ, ದಿನಚರಿ ಮತ್ತು ಉಳಿತಾಯ ಸ್ಥಿರವಾಗಿರಲಿ.','ఓపికగా ఉండండి, తొందరపాటు కట్టుబాట్లను నివారించండి, దినచర్య మరియు పొదుపు స్థిరంగా ఉంచండి.','பொறுமையாக இருங்கள், அவசர உறுதிகளைத் தவிர்க்கவும், வழக்கம் மற்றும் சேமிப்பை நிலையாக வைக்கவும்.','ধৈর্য ধরুন, তাড়াহুড়োর প্রতিশ্রুতি এড়ান এবং রুটিন ও সঞ্চয় স্থির রাখুন।','संयम ठेवा, घाईच्या बांधिलकी टाळा आणि दिनचर्या व बचत स्थिर ठेवा.','ધીરજ રાખો, ઉતાવળની પ્રતિબદ્ધતા ટાળો અને દિનચર્યા તથા બચત સ્થિર રાખો.','ക്ഷമ പാലിക്കുക, തിടുക്കത്തിലുള്ള പ്രതിബദ്ധതകൾ ഒഴിവാക്കുക, ദിനചര്യയും സമ്പാദ്യവും സ്ഥിരമാക്കുക.','ଧୈର୍ଯ୍ୟ ରଖନ୍ତୁ, ତରବର ପ୍ରତିଶ୍ରୁତି ଏଡ଼ାନ୍ତୁ ଏବଂ ଦିନଚର୍ଯ୍ୟା ଓ ସଞ୍ଚୟ ସ୍ଥିର ରଖନ୍ତୁ।','ਧੀਰਜ ਰੱਖੋ, ਜਲਦਬਾਜ਼ੀ ਵਾਲੇ ਵਾਅਦਿਆਂ ਤੋਂ ਬਚੋ ਅਤੇ ਰੁਟੀਨ ਤੇ ਬਚਤ ਸਥਿਰ ਰੱਖੋ।','ধৈৰ্য ধৰক, খৰখেদা প্ৰতিশ্ৰুতি এৰাই চলক আৰু ৰুটিন আৰু সঞ্চয় স্থিৰ ৰাখক।','Ten paciencia, evita compromisos apresurados y mantén rutina y ahorro estables.','Soyez patient, évitez les engagements précipités et gardez routine et épargne stables.','Seien Sie geduldig, vermeiden Sie übereilte Verpflichtungen und halten Sie Routine und Sparen stabil.','Tenha paciência, evite compromissos apressados e mantenha rotina e poupança estáveis.','تحل بالصبر وتجنب الالتزامات المتسرعة وحافظ على الروتين والادخار.','忍耐し、急な約束を避け、日常と貯蓄を安定させてください。','保持耐心，避免匆忙承诺，并保持作息和储蓄稳定。','Bersabarlah, hindari komitmen terburu-buru, dan jaga rutinitas serta tabungan tetap stabil.']};
function ytl(k){const a=YTL_L[k];if(!a)return k;const i=YTL_LANGS.indexOf(typeof lang!='undefined'?lang:'en');return digits(i>=0&&a[i]?a[i]:a[0])}
let apYogaFilter='active';
function ytlEsc(s){return typeof esc=='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function ytlDate(d){const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return digits(String(d.getDate()).padStart(2,'0'))+' '+m[d.getMonth()]+' '+digits(d.getFullYear())}
function ytlDur(ms){let days=Math.max(0,Math.round(ms/86400000));const y=Math.floor(days/365.2425);days-=Math.round(y*365.2425);const mo=Math.floor(days/30.436875);const out=[];if(y)out.push(num(y)+' yr');if(mo||!y)out.push(num(mo)+' mos');return out.join(' ')}
function ytlAspect(a,b){const h=jHouse(a,b);const sp={Mars:[4,7,8],Jupiter:[5,7,9],Saturn:[3,7,10]}[a._p]||[7];return sp.includes(h)}
function ytlConnected(a,b,natal){return natal[a].rashi===natal[b].rashi||ytlAspect({valueOf:()=>natal[a].rashi,_p:a},natal[b].rashi)||ytlAspect({valueOf:()=>natal[b].rashi,_p:b},natal[a].rashi)||false}
function ytlDetect(p,c,natal){
 const H=n=>natal[n].houseLagna,S=n=>natal[n].rashi,kendra=[1,4,7,10],out=[];
 const lord=h=>RASHI_LORD[(c.lagnaRashi+h-1)%12];
 const add=(name,planets,detail,cat)=>{const uniq=[...new Set(planets)];let score=0;uniq.forEach(n=>{const d=natal[n].dignity;score+=d=='Exalted'?3:d=='Own Sign'?2:d=='Friendly'?1:d=='Debilitated'?-2:0;if(kendra.includes(H(n))||[5,9].includes(H(n)))score+=1});out.push({name,planets:uniq,detail,cat:cat||'good',score,strength:score>=5?'strong':score>=2?'moderate':'mild'})};
 if(kendra.includes(jHouse(S('Moon'),S('Jupiter'))))add('Gajakesari Yoga',['Moon','Jupiter'],planetName('Jupiter')+' · '+housePhrase(jHouse(S('Moon'),S('Jupiter')))+' ← '+planetName('Moon'));
 if(S('Sun')===S('Mercury'))add('Budhaditya Yoga',['Sun','Mercury'],planetName('Sun')+' + '+planetName('Mercury')+' · '+housePhrase(H('Sun')));
 if(S('Moon')===S('Mars')||kendra.includes(jHouse(S('Moon'),S('Mars'))))add('Chandra-Mangala Yoga',['Moon','Mars'],planetName('Mars')+' · '+housePhrase(jHouse(S('Moon'),S('Mars')))+' ← '+planetName('Moon'));
 const maha={Mars:'Ruchaka',Mercury:'Bhadra',Jupiter:'Hamsa',Venus:'Malavya',Saturn:'Shasha'};
 for(const n in maha)if(kendra.includes(H(n))&&(J_OWN[n].includes(S(n))||J_EXALT[n]===S(n)))add('Pancha Mahapurusha — '+maha[n]+' Yoga',[n],planetName(n)+' · '+rashiName(S(n))+' · '+housePhrase(H(n)));
 const pairs=(houses)=>{const ls=[...new Set(houses.map(lord))],res=[];for(let i=0;i<ls.length;i++)for(let j=i+1;j<ls.length;j++)if(ytlConnected(ls[i],ls[j],natal))res.push([ls[i],ls[j]]);return res};
 pairs([2,5,9,11]).slice(0,3).forEach((pr,i)=>add('Dhana Yoga'+(i?' '+(i+1):''),pr,pr.map(n=>planetName(n)+' · '+housePhrase(H(n))).join(' + ')));
 const kl=[...new Set([1,4,7,10].map(lord))],tl=[...new Set([1,5,9].map(lord))];let raja=[];
 kl.forEach(a=>tl.forEach(b=>{if(a!==b&&ytlConnected(a,b,natal))raja.push([a,b])}));
 [...new Map(raja.map(x=>[x.slice().sort().join('-'),x])).values()].slice(0,3).forEach((pr,i)=>add('Rajayoga'+(i?' '+(i+1):''),pr,pr.map(n=>planetName(n)+' · '+housePhrase(H(n))).join(' + ')));
 [6,8,12].forEach(h=>{const n=lord(h);if([6,8,12].includes(H(n)))add('Viparita Rajayoga — '+housePhrase(h),[n],planetName(n)+' · '+housePhrase(H(n)))});
 if(kendra.includes(H('Jupiter'))&&kendra.includes(H('Venus')))add('Lakshmi Yoga',['Jupiter','Venus'],planetName('Jupiter')+' · '+housePhrase(H('Jupiter'))+' + '+planetName('Venus')+' · '+housePhrase(H('Venus')));
 J_PLANETS.forEach(n=>{if(typeof neechaBhanga=='function'&&neechaBhanga(n,p,c,natal))add('Neechabhanga Rajayoga — '+planetName(n),[n,RASHI_LORD[S(n)]],planetName(n)+' · '+rashiName(S(n))+' · '+housePhrase(H(n)))});
 const ben=['Jupiter','Venus','Mercury'];
 if([6,7,8].every(h=>ben.some(n=>jHouse(c.rashi,S(n))===h)))add('Adhi Yoga',ben.filter(n=>[6,7,8].includes(jHouse(c.rashi,S(n)))),ben.map(n=>planetName(n)+' · '+housePhrase(jHouse(c.rashi,S(n)))+' ← '+planetName('Moon')).join(' + '));
 const neigh=J_PLANETS.filter(n=>!['Moon','Sun','Rahu','Ketu'].includes(n));
 const in2=neigh.filter(n=>jHouse(c.rashi,S(n))===2),in12=neigh.filter(n=>jHouse(c.rashi,S(n))===12);
 if(in2.length&&in12.length)add('Durudhura Yoga',[...in2,...in12],in12.map(planetName).join(', ')+' 12 · '+in2.map(planetName).join(', ')+' 2 ← '+planetName('Moon'));
 else if(in12.length)add('Anapha Yoga',in12,in12.map(planetName).join(', ')+' · 12 ← '+planetName('Moon'));
 else if(in2.length)add('Sunapha Yoga',in2,in2.map(planetName).join(', ')+' · 2 ← '+planetName('Moon'));
 if(!in2.length&&!in12.length&&!neigh.some(n=>kendra.includes(jHouse(c.rashi,S(n)))))add('Kemadruma Yoga',['Moon'],planetName('Moon')+' · '+housePhrase(H('Moon')),'careful');
 const rahu=natal.Rahu.lon;
 if(J_PLANETS.filter(n=>!['Rahu','Ketu'].includes(n)).every(n=>norm360(natal[n].lon-rahu)<=180))add('Kaal Sarp Yoga',['Rahu','Ketu'],planetName('Rahu')+' · '+housePhrase(H('Rahu'))+' + '+planetName('Ketu')+' · '+housePhrase(H('Ketu')),'careful');
 if([6,8,12].includes(jHouse(c.rashi,S('Jupiter'))))add('Shakat Yoga',['Moon','Jupiter'],planetName('Jupiter')+' · '+housePhrase(jHouse(c.rashi,S('Jupiter')))+' ← '+planetName('Moon'),'careful');
 if(S('Jupiter')===S('Rahu'))add('Guru-Chandal Yoga',['Jupiter','Rahu'],planetName('Jupiter')+' + '+planetName('Rahu')+' · '+housePhrase(H('Jupiter')),'careful');
 return out;
}
function ytlWindows(p,c,yoga){
 const v=vimshottari(p,c),birth=birthUtc(p),now=new Date(),wins=[];
 v.periods.forEach(maha=>{dashaAntarList(maha).forEach(antar=>{
   const hitM=yoga.planets.includes(maha.lord),hitA=yoga.planets.includes(antar.lord);
   if(!hitM&&!hitA)return;
   let start=new Date(Math.max(antar.start.getTime(),birth.getTime())),end=antar.end;
   if(end<=birth)return;
   const paryas=dashaParyantaraList(antar).filter(x=>yoga.planets.includes(x.lord));
   wins.push({start,end,maha:maha.lord,antar:antar.lord,parya:paryas.find(x=>now>=x.start&&now<x.end)||paryas[0]||null,peak:hitM&&hitA});
 })});
 // Merge contiguous windows with same maha/antar trigger family
 const merged=[];wins.sort((a,b)=>a.start-b.start).forEach(w=>{const last=merged[merged.length-1];
   if(last&&Math.abs(last.end-w.start)<86400000&&last.maha===w.maha&&last.antar===w.antar)last.end=w.end;else merged.push({...w})});
 merged.forEach(w=>w.status=now>=w.start&&now<=w.end?'active':w.start>now?'upcoming':'closed');
 return merged;
}
function ytlData(p){
 const c=chart(p),natal=jNatal(p,c),now=new Date();
 const yogas=ytlDetect(p,c,natal).map(y=>{
   y.windows=ytlWindows(p,c,y);
   y.current=y.windows.find(w=>w.status=='active')||null;
   y.next=y.windows.find(w=>w.status=='upcoming')||null;
   y.last=[...y.windows].reverse().find(w=>w.status=='closed')||null;
   y.primary=y.current||y.next||y.last;
   y.status=y.current?'active':y.next?'upcoming':'closed';
   // live Jupiter/Saturn transit aspect to yoga planet signs
   const notes=[];
   ['Jupiter','Saturn'].forEach(tn=>{const ts=Math.floor(sidLon(tn,now)/30);y.planets.forEach(n=>{const h=jHouse(ts,natal[n].rashi);const sp=tn=='Jupiter'?[5,7,9]:[3,7,10];if(sp.includes(h)||h==1)notes.push(planetName(tn)+' → '+planetName(n)+' ('+housePhrase(h)+')')})});
   y.transitNote=[...new Set(notes)].join(' · ');
   return y;
 });
 return{c,natal,yogas,now};
}
function ytlWindowText(w){
 if(!w)return '—';
 let s=ytlDate(w.start)+' → '+ytlDate(w.end);
 if(w.status=='active')s+=' · '+ytlDur(w.end-new Date())+' '+ytl('left');
 if(w.status=='upcoming')s+=' · '+ytl('startsIn')+' '+ytlDur(w.start-new Date());
 return s;
}
function ytlCard(y){
 const w=y.primary,status=w?w.status:y.status;
 const pill=status=='active'?ytl('active'):status=='upcoming'?ytl('upcoming'):ytl('closed');
 const eff=y.cat=='careful'?ytl('careful'):ytl('good');
 const wins=y.windows.filter(x=>x.status!='closed').slice(0,4).concat(y.last?[y.last]:[]);
 const winRows=[...new Map(wins.map(x=>[x.start.getTime()+'-'+x.end.getTime(),x])).values()]
   .map(x=>'<li>'+ytlWindowText(x)+' · '+planetName(x.maha)+' / '+planetName(x.antar)+(x.parya?' / '+planetName(x.parya.lord):'')+'</li>').join('');
 return '<details class="ytlCard"><summary><span class="ytlName">'+ytlEsc(y.name)+'</span>'
  +'<span class="ytlPill ytl-'+status+'">'+pill+'</span><span class="ytlPill">'+ytl(y.strength)+'</span>'
  +'<span class="ytlDates">'+ytlWindowText(w)+'</span><span class="ytlArrow">›</span></summary>'
  +'<div class="ytlBody"><p><b>'+ytl('forming')+':</b> '+ytlEsc(y.detail)+'</p>'
  +'<p><b>'+ytl('activation')+':</b> '+(w?ytlDate(w.start)+' → '+ytlDate(w.end):'—')+'</p>'
  +(w?'<p><b>'+ytl('trigger')+':</b> '+planetName(w.maha)+' Mahadasha · '+planetName(w.antar)+' Antardasha'+(w.parya?' · '+planetName(w.parya.lord)+' Pratyantardasha':'')+'</p>':'')
  +(y.transitNote?'<p><b>'+ytl('transit')+':</b> '+ytlEsc(y.transitNote)+'</p>':'')
  +'<h4>'+ytl('effects')+'</h4><ul>'
  +'<li><b>'+ytl('career')+':</b> '+eff+'</li><li><b>'+ytl('wealth')+':</b> '+eff+'</li>'
  +'<li><b>'+ytl('love')+':</b> '+eff+'</li><li><b>'+ytl('health')+':</b> '+eff+'</li></ul>'
  +'<p><b>'+ytl('tip')+':</b> '+(typeof jRemedy=='function'?ytlEsc(jRemedy(y.planets[0])):eff)+'</p>'
  +'<h4>'+ytl('windows')+'</h4><ul>'+winRows+'</ul></div></details>';
}
function ytlListHTML(filter){
 const p=(typeof getActiveBirthProfile=='function'?getActiveBirthProfile():profile());if(!p)return '<p class="muted">'+ytl('profile')+'</p>';
 const d=ytlData(p);
 let list=d.yogas.filter(y=>filter=='all'||y.windows.some(w=>w.status==filter));
 if(filter=='upcoming')list.sort((a,b)=>(a.next?a.next.start:9e15)-(b.next?b.next.start:9e15));
 else if(filter=='closed')list.sort((a,b)=>(b.last?b.last.end:0)-(a.last?a.last.end:0));
 else list.sort((a,b)=>b.score-a.score);
 // For a filtered view, show that group's window as primary date
 list=list.map(y=>{const yy={...y};if(filter!='all'){yy.primary=y.windows.find(w=>w.status==filter)||y.primary}return yy});
 return '<p class="muted">'+digits(list.length)+' / '+digits(d.yogas.length)+'</p>'+(list.length?list.map(ytlCard).join(''):'<p class="muted">0 — '+ytl('none')+'</p>');
}
function setYogaFilter(f){apYogaFilter=f;const el=document.getElementById('ytlList');if(el)el.innerHTML=ytlListHTML(f);
 document.querySelectorAll('.ytlTab').forEach(b=>b.classList.toggle('on',b.dataset.f==f))}
function ytlBannerHTML(){const p=typeof getActiveBirthProfile=='function'?getActiveBirthProfile():(typeof profile=='function'?profile():null);if(!p)return '';
 const place=[p.city,p.state,p.country].filter(Boolean).join(', ');
 return '<p class="gdtBanner"><b>'+ytlEsc(p.name||'')+'</b> · '+digits(p.dob||'')+' · '+p.unknownTime?ytlEsc(typeof gdt=='function'?gdt('unknownNote'):'Birth time unknown'):digits(p.time||'')+' · '+ytlEsc(place)+'</p>'}
function ytlDisclaimerHTML(){const mini=typeof gdc=='function'?gdc('mini'):'Note: AstroPulse has not artificially created or fabricated any Gandantara, Yoga, or prediction. Everything shown is calculated strictly from traditional Vedic scriptures based solely on the birth details you entered, for general awareness only. View';
 const terms=typeof gdt=='function'?gdt('viewTerms'):'* Terms & Conditions';
 return '<p class="gdtMini">'+mini+' <button type="button" class="gdtTermsLink" onclick="openTermsModal()">'+terms+'</button> '+((typeof lang!='undefined'&&lang=='kn')?'(ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ)':'(Bangalore, Karnataka)')+'.</p>'}
function openYogaTimeline(){
 let el=document.getElementById('yogaTimelineModal');
 if(!el){el=document.createElement('div');el.id='yogaTimelineModal';document.body.appendChild(el)}
 if(typeof apModalBeforeOpen=='function')apModalBeforeOpen('yogaTimeline',openYogaTimeline,()=>{el.innerHTML=''});
 const tabs=[['all',ytl('all')],['active',ytl('active')],['upcoming',ytl('upcoming')],['closed',ytl('closed')]];
 el.innerHTML='<div class="modalOverlay ytlOverlay" role="dialog" aria-modal="true" aria-label="'+ytlEsc(ytl('title'))+'" onclick="if(event.target==this)closeYogaTimeline()">'
  +'<div class="modalBox ytlBox">'+(typeof apModalBackHTML=='function'?apModalBackHTML():'')
  +'<button type="button" class="modalClose ghost" aria-label="Close" onclick="closeYogaTimeline()">✕</button>'
  +'<h2>✦ '+ytl('title')+'</h2><p class="muted">'+ytl('badge')+'</p>'+ytlBannerHTML()
  +'<div class="ytlTabs">'+tabs.map(t=>'<button type="button" class="ytlTab'+(apYogaFilter==t[0]?' on':'')+'" data-f="'+t[0]+'" onclick="setYogaFilter(\''+t[0]+'\')">'+t[1]+'</button>').join('')+'</div>'
  +'<div id="ytlList">'+ytlListHTML(apYogaFilter)+'</div>'+ytlDisclaimerHTML()+'</div></div>';
 document.body.classList.add('modalOpen');
}
function closeYogaTimeline(){if(typeof apModalClose=='function')apModalClose('yogaTimeline');else{const el=document.getElementById('yogaTimelineModal');if(el)el.innerHTML='';document.body.classList.remove('modalOpen')}}
