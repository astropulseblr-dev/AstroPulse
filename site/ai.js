// AstroPulse AI Astrologer: single latest Q&A focus + history modal.
// Loaded after the main inline script; reassigns aiPage/askAI/localAIAnswer.
(function(){
const AI_L={
en:{history:'History',clear:'Clear History',empty:'No past questions yet.',latest:'Latest answer',you:'You',thinking:'Reading your chart…',askAnything:'Ask anything about your life…',confirmClear:'Clear all past AI questions?',specialist:'AI Specialist',listen:'Speak question',stop:'Stop',readAloud:'Read replies aloud',micNote:'Mic needs Chrome/Android speech service; typing still works.',personas:['Vedic Pandit','Love & Marriage Guide','Career & Wealth Strategist','Western & Tarot Guide','Prashna (Instant Horary)'],direct:'For this {topic} question, {planet} in {sign} ({house} from your Janma Rashi) is a key transit. Your {dasha}–{antar}–{parya} period and today’s {tara} Tara Bala favour a step-by-step decision: verify the facts, use {fav} for an important start, and avoid beginning during Rahu Kalam ({rahu}).',caution:'Use this as traditional timing guidance, not as a substitute for qualified professional advice.'},
hi:{history:'इतिहास',clear:'इतिहास साफ़ करें',empty:'अभी कोई पुराना प्रश्न नहीं है।',latest:'नवीनतम उत्तर',you:'आप',thinking:'आपकी कुंडली देखी जा रही है…',askAnything:'अपने जीवन के बारे में कुछ भी पूछें…',confirmClear:'सभी पुराने AI प्रश्न साफ़ करें?',specialist:'AI विशेषज्ञ',listen:'प्रश्न बोलें',stop:'रोकें',readAloud:'उत्तर बोलकर सुनाएँ',micNote:'माइक के लिए Chrome/Android स्पीच सेवा चाहिए; टाइप करना काम करेगा।',personas:['वैदिक पंडित','प्रेम व विवाह मार्गदर्शक','करियर व धन रणनीतिकार','पश्चिमी व टैरो मार्गदर्शक','प्रश्न (तुरंत होरारी)'],direct:'इस {topic} प्रश्न के लिए {sign} में {planet} (आपकी जन्म राशि से {house}) मुख्य गोचर है। आपका {dasha}–{antar}–{parya} काल और आज का {tara} तारा बल चरण-दर-चरण निर्णय के पक्ष में है: तथ्य जाँचें, महत्वपूर्ण शुरुआत के लिए {fav} चुनें और राहु काल ({rahu}) में शुरुआत न करें।',caution:'इसे पारंपरिक समय मार्गदर्शन मानें, योग्य पेशेवर सलाह का विकल्प नहीं।'},
kn:{history:'ಇತಿಹಾಸ',clear:'ಇತಿಹಾಸ ಅಳಿಸಿ',empty:'ಇನ್ನೂ ಹಳೆಯ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ.',latest:'ಇತ್ತೀಚಿನ ಉತ್ತರ',you:'ನೀವು',thinking:'ನಿಮ್ಮ ಜಾತಕವನ್ನು ಓದಲಾಗುತ್ತಿದೆ…',askAnything:'ನಿಮ್ಮ ಜೀವನದ ಬಗ್ಗೆ ಏನನ್ನಾದರೂ ಕೇಳಿ…',confirmClear:'ಎಲ್ಲಾ ಹಳೆಯ AI ಪ್ರಶ್ನೆಗಳನ್ನು ಅಳಿಸಬೇಕೇ?',specialist:'AI ತಜ್ಞ',listen:'ಪ್ರಶ್ನೆ ಹೇಳಿ',stop:'ನಿಲ್ಲಿಸಿ',readAloud:'ಉತ್ತರಗಳನ್ನು ಓದಿ ಹೇಳಿ',micNote:'ಮೈಕ್‌ಗೆ Chrome/Android ಮಾತು ಸೇವೆ ಬೇಕು; ಟೈಪ್ ಮಾಡುವುದು ಕೆಲಸ ಮಾಡುತ್ತದೆ.',personas:['ವೈದಿಕ ಪಂಡಿತ','ಪ್ರೀತಿ ಮತ್ತು ವಿವಾಹ ಮಾರ್ಗದರ್ಶಿ','ವೃತ್ತಿ ಮತ್ತು ಸಂಪತ್ತು ತಂತ್ರಜ್ಞ','ಪಾಶ್ಚಾತ್ಯ ಮತ್ತು ಟ್ಯಾರೋ ಮಾರ್ಗದರ್ಶಿ','ಪ್ರಶ್ನ (ತಕ್ಷಣ ಹೋರರಿ)'],direct:'ಈ {topic} ಪ್ರಶ್ನೆಗೆ {sign}ದಲ್ಲಿರುವ {planet} (ನಿಮ್ಮ ಜನ್ಮ ರಾಶಿಯಿಂದ {house}) ಪ್ರಮುಖ ಸಂಚಾರ. ನಿಮ್ಮ {dasha}–{antar}–{parya} ಅವಧಿ ಮತ್ತು ಇಂದಿನ {tara} ತಾರಾ ಬಲ ಹಂತಹಂತದ ನಿರ್ಧಾರಕ್ಕೆ ಅನುಕೂಲ: ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ, ಮುಖ್ಯ ಆರಂಭಕ್ಕೆ {fav} ಬಳಸಿ ಮತ್ತು ರಾಹು ಕಾಲದಲ್ಲಿ ({rahu}) ಆರಂಭಿಸಬೇಡಿ.',caution:'ಇದನ್ನು ಸಾಂಪ್ರದಾಯಿಕ ಸಮಯ ಮಾರ್ಗದರ್ಶನವಾಗಿ ಬಳಸಿ, ಅರ್ಹ ವೃತ್ತಿಪರ ಸಲಹೆಯ ಬದಲಿಯಾಗಿ ಅಲ್ಲ.'},
te:{history:'చరిత్ర',clear:'చరిత్రను తుడిచివేయి',empty:'ఇంకా గత ప్రశ్నలు లేవు.',latest:'తాజా సమాధానం',you:'మీరు',thinking:'మీ జాతకాన్ని చదువుతోంది…',askAnything:'మీ జీవితం గురించి ఏదైనా అడగండి…',confirmClear:'గత AI ప్రశ్నలన్నింటినీ తుడిచివేయాలా?',specialist:'AI నిపుణుడు',listen:'ప్రశ్న చెప్పండి',stop:'ఆపండి',readAloud:'సమాధానాలు చదివి వినిపించు',micNote:'మైక్‌కు Chrome/Android వాయిస్ సేవ అవసరం; టైప్ చేయడం పనిచేస్తుంది.',personas:['వేద పండితుడు','ప్రేమ & వివాహ మార్గదర్శి','వృత్తి & సంపద వ్యూహకర్త','పాశ్చాత్య & టారో మార్గదర్శి','ప్రశ్న (తక్షణ హోరరీ)'],direct:'ఈ {topic} ప్రశ్నకు {sign}లోని {planet} (మీ జన్మ రాశి నుండి {house}) ముఖ్య గోచారం. మీ {dasha}–{antar}–{parya} కాలం మరియు నేటి {tara} తారా బలం దశలవారీ నిర్ణయానికి అనుకూలం: వివరాలు ధృవీకరించండి, ముఖ్య ప్రారంభానికి {fav} వాడండి, రాహు కాలంలో ({rahu}) ప్రారంభించవద్దు.',caution:'దీనిని సాంప్రదాయ సమయ మార్గదర్శనంగా వాడండి, అర్హ నిపుణుల సలహాకు ప్రత్యామ్నాయంగా కాదు.'},
ta:{history:'வரலாறு',clear:'வரலாற்றை அழி',empty:'இன்னும் பழைய கேள்விகள் இல்லை.',latest:'சமீபத்திய பதில்',you:'நீங்கள்',thinking:'உங்கள் ஜாதகத்தைப் படிக்கிறது…',askAnything:'உங்கள் வாழ்க்கை பற்றி எதையும் கேளுங்கள்…',confirmClear:'பழைய AI கேள்விகள் அனைத்தையும் அழிக்கவா?',specialist:'AI நிபுணர்',listen:'கேள்வியைச் சொல்லுங்கள்',stop:'நிறுத்து',readAloud:'பதில்களைப் படித்துக் காட்டு',micNote:'மைக்கிற்கு Chrome/Android குரல் சேவை தேவை; தட்டச்சு வேலை செய்யும்.',personas:['வேத பண்டிதர்','காதல் & திருமண வழிகாட்டி','தொழில் & செல்வ வியூகவாதி','மேற்கத்திய & டாரோ வழிகாட்டி','பிரஷ்னா (உடனடி ஹோரரி)'],direct:'இந்த {topic} கேள்விக்கு {sign} இல் உள்ள {planet} (உங்கள் ஜன்ம ராசியிலிருந்து {house}) முக்கிய பெயர்ச்சி. உங்கள் {dasha}–{antar}–{parya} காலமும் இன்றைய {tara} தாரா பலமும் படிப்படியான முடிவுக்கு சாதகம்: விவரங்களைச் சரிபார்த்து, முக்கிய தொடக்கத்திற்கு {fav} பயன்படுத்துங்கள்; ராகு காலத்தில் ({rahu}) தொடங்காதீர்கள்.',caution:'இதை பாரம்பரிய நேர வழிகாட்டுதலாகப் பயன்படுத்துங்கள், தகுதியான நிபுணர் ஆலோசனைக்கு மாற்றாக அல்ல.'},
bn:{history:'ইতিহাস',clear:'ইতিহাস মুছুন',empty:'এখনও পুরনো প্রশ্ন নেই।',latest:'সর্বশেষ উত্তর',you:'আপনি',thinking:'আপনার কুণ্ডলী পড়া হচ্ছে…',askAnything:'আপনার জীবন সম্পর্কে যেকোনো প্রশ্ন করুন…',confirmClear:'সব পুরনো AI প্রশ্ন মুছবেন?',specialist:'AI বিশেষজ্ঞ',listen:'প্রশ্ন বলুন',stop:'থামুন',readAloud:'উত্তর পড়ে শোনান',micNote:'মাইকের জন্য Chrome/Android ভয়েস সেবা দরকার; টাইপ করা চলবে।',personas:['বৈদিক পণ্ডিত','প্রেম ও বিবাহ নির্দেশক','কর্ম ও সম্পদ কৌশলী','পাশ্চাত্য ও ট্যারো নির্দেশক','প্রশ্ন (তাৎক্ষণিক হোরারি)'],direct:'এই {topic} প্রশ্নে {sign}-এ {planet} (আপনার জন্ম রাশি থেকে {house}) গুরুত্বপূর্ণ গোচর। আপনার {dasha}–{antar}–{parya} কাল ও আজকের {tara} তারা বল ধাপে ধাপে সিদ্ধান্তের পক্ষে: তথ্য যাচাই করুন, গুরুত্বপূর্ণ শুরুর জন্য {fav} ব্যবহার করুন এবং রাহু কালে ({rahu}) শুরু করবেন না।',caution:'এটিকে প্রচলিত সময় নির্দেশনা হিসেবে ব্যবহার করুন, যোগ্য পেশাদার পরামর্শের বিকল্প হিসেবে নয়।'},
mr:{history:'इतिहास',clear:'इतिहास पुसा',empty:'अजून जुने प्रश्न नाहीत.',latest:'नवीनतम उत्तर',you:'तुम्ही',thinking:'तुमची कुंडली वाचली जात आहे…',askAnything:'तुमच्या आयुष्याबद्दल काहीही विचारा…',confirmClear:'सर्व जुने AI प्रश्न पुसायचे?',specialist:'AI तज्ञ',listen:'प्रश्न बोला',stop:'थांबा',readAloud:'उत्तरे वाचून दाखवा',micNote:'माइकसाठी Chrome/Android आवाज सेवा हवी; टाइप करणे चालेल.',personas:['वैदिक पंडित','प्रेम व विवाह मार्गदर्शक','करिअर व संपत्ती रणनीतिकार','पाश्चिमात्य व टॅरो मार्गदर्शक','प्रश्न (झटपट होरारी)'],direct:'या {topic} प्रश्नासाठी {sign} मधील {planet} (तुमच्या जन्म राशीपासून {house}) महत्त्वाचे गोचर आहे. तुमचा {dasha}–{antar}–{parya} काळ आणि आजचे {tara} तारा बळ टप्प्याटप्प्याने निर्णयाला अनुकूल आहे: माहिती तपासा, महत्त्वाच्या सुरुवातीसाठी {fav} वापरा आणि राहू काळात ({rahu}) सुरुवात करू नका.',caution:'हे पारंपरिक वेळ मार्गदर्शन म्हणून वापरा, पात्र व्यावसायिक सल्ल्याचा पर्याय म्हणून नाही.'},
gu:{history:'ઇતિહાસ',clear:'ઇતિહાસ સાફ કરો',empty:'હજી જૂના પ્રશ્નો નથી.',latest:'તાજેતરનો જવાબ',you:'તમે',thinking:'તમારી કુંડળી વંચાઈ રહી છે…',askAnything:'તમારા જીવન વિશે કંઈપણ પૂછો…',confirmClear:'બધા જૂના AI પ્રશ્નો સાફ કરવા?',specialist:'AI નિષ્ણાત',listen:'પ્રશ્ન બોલો',stop:'રોકો',readAloud:'જવાબો વાંચી સંભળાવો',micNote:'માઇક માટે Chrome/Android અવાજ સેવા જોઈએ; ટાઇપ કરવું ચાલશે.',personas:['વૈદિક પંડિત','પ્રેમ અને લગ્ન માર્ગદર્શક','કારકિર્દી અને સંપત્તિ વ્યૂહરચનાકાર','પશ્ચિમી અને ટેરો માર્ગદર્શક','પ્રશ્ન (તાત્કાલિક હોરરી)'],direct:'આ {topic} પ્રશ્ન માટે {sign}માં {planet} (તમારી જન્મ રાશિથી {house}) મુખ્ય ગોચર છે. તમારો {dasha}–{antar}–{parya} કાળ અને આજનું {tara} તારા બળ તબક્કાવાર નિર્ણયને અનુકૂળ છે: માહિતી ચકાસો, મહત્વની શરૂઆત માટે {fav} વાપરો અને રાહુ કાળમાં ({rahu}) શરૂઆત ન કરો.',caution:'આને પરંપરાગત સમય માર્ગદર્શન તરીકે વાપરો, લાયક વ્યાવસાયિક સલાહના વિકલ્પ તરીકે નહીં.'},
ml:{history:'ചരിത്രം',clear:'ചരിത്രം മായ്ക്കുക',empty:'ഇതുവരെ പഴയ ചോദ്യങ്ങളില്ല.',latest:'ഏറ്റവും പുതിയ ഉത്തരം',you:'നിങ്ങൾ',thinking:'നിങ്ങളുടെ ജാതകം വായിക്കുന്നു…',askAnything:'നിങ്ങളുടെ ജീവിതത്തെക്കുറിച്ച് എന്തും ചോദിക്കൂ…',confirmClear:'എല്ലാ പഴയ AI ചോദ്യങ്ങളും മായ്ക്കണോ?',specialist:'AI വിദഗ്ധൻ',listen:'ചോദ്യം പറയൂ',stop:'നിർത്തുക',readAloud:'ഉത്തരങ്ങൾ വായിച്ചു കേൾപ്പിക്കുക',micNote:'മൈക്കിന് Chrome/Android ശബ്ദ സേവനം വേണം; ടൈപ്പ് ചെയ്യുന്നത് പ്രവർത്തിക്കും.',personas:['വേദ പണ്ഡിതൻ','പ്രണയ & വിവാഹ വഴികാട്ടി','കരിയർ & സമ്പത്ത് തന്ത്രജ്ഞൻ','പാശ്ചാത്യ & ടാരോ വഴികാട്ടി','പ്രശ്നം (ഉടൻ ഹോററി)'],direct:'ഈ {topic} ചോദ്യത്തിന് {sign}ലെ {planet} (നിങ്ങളുടെ ജന്മ രാശിയിൽ നിന്ന് {house}) പ്രധാന ഗോചരമാണ്. നിങ്ങളുടെ {dasha}–{antar}–{parya} കാലവും ഇന്നത്തെ {tara} താരാ ബലവും ഘട്ടംഘട്ടമായ തീരുമാനത്തിന് അനുകൂലമാണ്: വിവരങ്ങൾ പരിശോധിക്കുക, പ്രധാന തുടക്കത്തിന് {fav} ഉപയോഗിക്കുക, രാഹു കാലത്തിൽ ({rahu}) തുടങ്ങരുത്.',caution:'ഇത് പരമ്പരാഗത സമയ മാർഗ്ഗനിർദ്ദേശമായി ഉപയോഗിക്കുക, യോഗ്യനായ വിദഗ്ധ ഉപദേശത്തിന് പകരമല്ല.'},
or:{history:'ଇତିହାସ',clear:'ଇତିହାସ ସଫା କରନ୍ତୁ',empty:'ଏପର୍ଯ୍ୟନ୍ତ ପୁରୁଣା ପ୍ରଶ୍ନ ନାହିଁ।',latest:'ସର୍ବଶେଷ ଉତ୍ତର',you:'ଆପଣ',thinking:'ଆପଣଙ୍କ ଜାତକ ପଢ଼ାଯାଉଛି…',askAnything:'ଆପଣଙ୍କ ଜୀବନ ବିଷୟରେ ଯେକୌଣସି ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ…',confirmClear:'ସମସ୍ତ ପୁରୁଣା AI ପ୍ରଶ୍ନ ସଫା କରିବେ?',specialist:'AI ବିଶେଷଜ୍ଞ',listen:'ପ୍ରଶ୍ନ କୁହନ୍ତୁ',stop:'ଅଟକନ୍ତୁ',readAloud:'ଉତ୍ତର ପଢ଼ି ଶୁଣାନ୍ତୁ',micNote:'ମାଇକ୍ ପାଇଁ Chrome/Android ସ୍ୱର ସେବା ଦରକାର; ଟାଇପ୍ କରିବା ଚାଲିବ।',personas:['ବୈଦିକ ପଣ୍ଡିତ','ପ୍ରେମ ଓ ବିବାହ ମାର୍ଗଦର୍ଶକ','କ୍ୟାରିୟର ଓ ସମ୍ପଦ ରଣନୀତିକାର','ପାଶ୍ଚାତ୍ୟ ଓ ଟାରୋ ମାର୍ଗଦର୍ଶକ','ପ୍ରଶ୍ନ (ତୁରନ୍ତ ହୋରାରୀ)'],direct:'ଏହି {topic} ପ୍ରଶ୍ନ ପାଇଁ {sign}ରେ {planet} (ଆପଣଙ୍କ ଜନ୍ମ ରାଶିରୁ {house}) ମୁଖ୍ୟ ଗୋଚର। ଆପଣଙ୍କ {dasha}–{antar}–{parya} କାଳ ଏବଂ ଆଜିର {tara} ତାରା ବଳ ପର୍ଯ୍ୟାୟକ୍ରମେ ନିଷ୍ପତ୍ତି ପାଇଁ ଅନୁକୂଳ: ତଥ୍ୟ ଯାଞ୍ଚ କରନ୍ତୁ, ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଆରମ୍ଭ ପାଇଁ {fav} ବ୍ୟବହାର କରନ୍ତୁ ଏବଂ ରାହୁ କାଳରେ ({rahu}) ଆରମ୍ଭ କରନ୍ତୁ ନାହିଁ।',caution:'ଏହାକୁ ପାରମ୍ପରିକ ସମୟ ମାର୍ଗଦର୍ଶନ ଭାବେ ବ୍ୟବହାର କରନ୍ତୁ, ଯୋଗ୍ୟ ବୃତ୍ତିଗତ ପରାମର୍ଶର ବିକଳ୍ପ ଭାବେ ନୁହେଁ।'},
pa:{history:'ਇਤਿਹਾਸ',clear:'ਇਤਿਹਾਸ ਸਾਫ਼ ਕਰੋ',empty:'ਅਜੇ ਪੁਰਾਣੇ ਸਵਾਲ ਨਹੀਂ ਹਨ।',latest:'ਤਾਜ਼ਾ ਜਵਾਬ',you:'ਤੁਸੀਂ',thinking:'ਤੁਹਾਡੀ ਕੁੰਡਲੀ ਪੜ੍ਹੀ ਜਾ ਰਹੀ ਹੈ…',askAnything:'ਆਪਣੀ ਜ਼ਿੰਦਗੀ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ…',confirmClear:'ਸਾਰੇ ਪੁਰਾਣੇ AI ਸਵਾਲ ਸਾਫ਼ ਕਰਨੇ ਹਨ?',specialist:'AI ਮਾਹਰ',listen:'ਸਵਾਲ ਬੋਲੋ',stop:'ਰੋਕੋ',readAloud:'ਜਵਾਬ ਪੜ੍ਹ ਕੇ ਸੁਣਾਓ',micNote:'ਮਾਈਕ ਲਈ Chrome/Android ਆਵਾਜ਼ ਸੇਵਾ ਚਾਹੀਦੀ ਹੈ; ਟਾਈਪ ਕਰਨਾ ਚੱਲੇਗਾ।',personas:['ਵੈਦਿਕ ਪੰਡਿਤ','ਪ੍ਰੇਮ ਅਤੇ ਵਿਆਹ ਮਾਰਗਦਰਸ਼ਕ','ਕਰੀਅਰ ਅਤੇ ਦੌਲਤ ਰਣਨੀਤੀਕਾਰ','ਪੱਛਮੀ ਅਤੇ ਟੈਰੋ ਮਾਰਗਦਰਸ਼ਕ','ਪ੍ਰਸ਼ਨ (ਤੁਰੰਤ ਹੋਰਾਰੀ)'],direct:'ਇਸ {topic} ਸਵਾਲ ਲਈ {sign} ਵਿੱਚ {planet} (ਤੁਹਾਡੀ ਜਨਮ ਰਾਸ਼ੀ ਤੋਂ {house}) ਮੁੱਖ ਗੋਚਰ ਹੈ। ਤੁਹਾਡਾ {dasha}–{antar}–{parya} ਕਾਲ ਅਤੇ ਅੱਜ ਦਾ {tara} ਤਾਰਾ ਬਲ ਕਦਮ-ਦਰ-ਕਦਮ ਫੈਸਲੇ ਲਈ ਅਨੁਕੂਲ ਹੈ: ਤੱਥ ਜਾਂਚੋ, ਮਹੱਤਵਪੂਰਨ ਸ਼ੁਰੂਆਤ ਲਈ {fav} ਵਰਤੋ ਅਤੇ ਰਾਹੂ ਕਾਲ ({rahu}) ਵਿੱਚ ਸ਼ੁਰੂ ਨਾ ਕਰੋ।',caution:'ਇਸਨੂੰ ਰਵਾਇਤੀ ਸਮਾਂ ਮਾਰਗਦਰਸ਼ਨ ਵਜੋਂ ਵਰਤੋ, ਯੋਗ ਪੇਸ਼ੇਵਰ ਸਲਾਹ ਦੇ ਬਦਲ ਵਜੋਂ ਨਹੀਂ।'},
as:{history:'ইতিহাস',clear:'ইতিহাস মচক',empty:'এতিয়াও পুৰণি প্ৰশ্ন নাই।',latest:'শেহতীয়া উত্তৰ',you:'আপুনি',thinking:'আপোনাৰ জন্মকুণ্ডলী পঢ়া হৈছে…',askAnything:'আপোনাৰ জীৱনৰ বিষয়ে যিকোনো প্ৰশ্ন সোধক…',confirmClear:'সকলো পুৰণি AI প্ৰশ্ন মচিবনে?',specialist:'AI বিশেষজ্ঞ',listen:'প্ৰশ্ন কওক',stop:'ৰখাওক',readAloud:'উত্তৰ পঢ়ি শুনাওক',micNote:'মাইকৰ বাবে Chrome/Android কণ্ঠ সেৱা লাগে; টাইপ কৰা চলিব।',personas:['বৈদিক পণ্ডিত','প্ৰেম আৰু বিবাহ পথপ্ৰদৰ্শক','কেৰিয়াৰ আৰু সম্পদ কৌশলী','পাশ্চাত্য আৰু টেৰো পথপ্ৰদৰ্শক','প্ৰশ্ন (তৎক্ষণাত হোৰাৰী)'],direct:'এই {topic} প্ৰশ্নৰ বাবে {sign}ত {planet} (আপোনাৰ জন্ম ৰাশিৰ পৰা {house}) মুখ্য গোচৰ। আপোনাৰ {dasha}–{antar}–{parya} কাল আৰু আজিৰ {tara} তাৰা বল পৰ্যায়ক্ৰমে সিদ্ধান্তৰ বাবে অনুকূল: তথ্য পৰীক্ষা কৰক, গুৰুত্বপূৰ্ণ আৰম্ভণিৰ বাবে {fav} ব্যৱহাৰ কৰক আৰু ৰাহু কালত ({rahu}) আৰম্ভ নকৰিব।',caution:'ইয়াক পৰম্পৰাগত সময় নিৰ্দেশনা হিচাপে ব্যৱহাৰ কৰক, যোগ্য পেছাদাৰী পৰামৰ্শৰ বিকল্প হিচাপে নহয়।'},
es:{history:'Historial',clear:'Borrar historial',empty:'Aún no hay preguntas anteriores.',latest:'Última respuesta',you:'Tú',thinking:'Leyendo tu carta…',askAnything:'Pregunta cualquier cosa sobre tu vida…',confirmClear:'¿Borrar todas las preguntas anteriores?',specialist:'Especialista de IA',listen:'Hablar pregunta',stop:'Detener',readAloud:'Leer respuestas',micNote:'El micrófono necesita el servicio de voz de Chrome/Android; escribir sí funciona.',personas:['Pandit védico','Guía de amor y matrimonio','Estratega de carrera y riqueza','Guía occidental y de tarot','Prashna (horaria instantánea)'],direct:'Para esta pregunta sobre {topic}, {planet} en {sign} ({house} desde tu Rashi natal) es un tránsito clave. Tu periodo {dasha}–{antar}–{parya} y el Tara Bala {tara} de hoy favorecen decidir paso a paso: verifica los datos, usa {fav} para un inicio importante y evita empezar durante Rahu Kalam ({rahu}).',caution:'Úsalo como orientación tradicional de tiempos, no como sustituto de asesoramiento profesional cualificado.'},
fr:{history:'Historique',clear:'Effacer l’historique',empty:'Aucune question précédente pour le moment.',latest:'Dernière réponse',you:'Vous',thinking:'Lecture de votre thème…',askAnything:'Posez toute question sur votre vie…',confirmClear:'Effacer toutes les anciennes questions ?',specialist:'Spécialiste IA',listen:'Dire la question',stop:'Arrêter',readAloud:'Lire les réponses',micNote:'Le micro nécessite le service vocal Chrome/Android ; la saisie fonctionne.',personas:['Pandit védique','Guide amour et mariage','Stratège carrière et richesse','Guide occidental et tarot','Prashna (horaire instantané)'],direct:'Pour cette question sur {topic}, {planet} en {sign} ({house} depuis votre Rashi natal) est un transit clé. Votre période {dasha}–{antar}–{parya} et le Tara Bala {tara} du jour favorisent une décision étape par étape : vérifiez les faits, utilisez {fav} pour un début important et évitez de commencer pendant Rahu Kalam ({rahu}).',caution:'Utilisez ceci comme repère traditionnel de timing, pas comme remplacement d’un avis professionnel qualifié.'},
de:{history:'Verlauf',clear:'Verlauf löschen',empty:'Noch keine früheren Fragen.',latest:'Neueste Antwort',you:'Sie',thinking:'Ihr Horoskop wird gelesen…',askAnything:'Fragen Sie alles über Ihr Leben…',confirmClear:'Alle früheren KI-Fragen löschen?',specialist:'KI-Spezialist',listen:'Frage sprechen',stop:'Stopp',readAloud:'Antworten vorlesen',micNote:'Das Mikrofon braucht den Chrome/Android-Sprachdienst; Tippen funktioniert.',personas:['Vedischer Pandit','Liebe- und Eheberater','Karriere- und Vermögensstratege','Westlicher und Tarot-Berater','Prashna (sofortige Stundenastrologie)'],direct:'Für diese Frage zu {topic} ist {planet} in {sign} ({house} ab Ihrem Janma Rashi) ein wichtiger Transit. Ihre {dasha}–{antar}–{parya}-Periode und das heutige {tara} Tara Bala begünstigen eine schrittweise Entscheidung: Prüfen Sie die Fakten, nutzen Sie {fav} für einen wichtigen Start und beginnen Sie nicht während Rahu Kalam ({rahu}).',caution:'Nutzen Sie dies als traditionelle Zeit-Orientierung, nicht als Ersatz für qualifizierte Fachberatung.'},
pt:{history:'Histórico',clear:'Limpar histórico',empty:'Ainda não há perguntas anteriores.',latest:'Resposta mais recente',you:'Você',thinking:'Lendo seu mapa…',askAnything:'Pergunte qualquer coisa sobre sua vida…',confirmClear:'Limpar todas as perguntas anteriores?',specialist:'Especialista de IA',listen:'Falar pergunta',stop:'Parar',readAloud:'Ler respostas',micNote:'O microfone precisa do serviço de voz Chrome/Android; digitar funciona.',personas:['Pandit védico','Guia de amor e casamento','Estrategista de carreira e riqueza','Guia ocidental e de tarô','Prashna (horária instantânea)'],direct:'Para esta pergunta sobre {topic}, {planet} em {sign} ({house} do seu Rashi natal) é um trânsito-chave. Seu período {dasha}–{antar}–{parya} e o Tara Bala {tara} de hoje favorecem decidir passo a passo: verifique os fatos, use {fav} para um início importante e evite começar durante Rahu Kalam ({rahu}).',caution:'Use como orientação tradicional de tempo, não como substituto de aconselhamento profissional qualificado.'},
ar:{history:'السجل',clear:'مسح السجل',empty:'لا توجد أسئلة سابقة بعد.',latest:'أحدث إجابة',you:'أنت',thinking:'جارٍ قراءة خريطتك…',askAnything:'اسأل أي شيء عن حياتك…',confirmClear:'هل تريد مسح كل الأسئلة السابقة؟',specialist:'أخصائي الذكاء الاصطناعي',listen:'انطق السؤال',stop:'إيقاف',readAloud:'قراءة الإجابات بصوت عالٍ',micNote:'يحتاج الميكروفون إلى خدمة صوت Chrome/Android؛ الكتابة تعمل.',personas:['حكيم فيدي','مرشد الحب والزواج','استراتيجي المهنة والثروة','مرشد غربي وتاروت','براشنا (سؤال فوري)'],direct:'لهذا السؤال عن {topic}، يُعد {planet} في {sign} ({house} من راشي ميلادك) عبورًا رئيسيًا. تدعم فترة {dasha}–{antar}–{parya} وتارا بالا {tara} اليوم قرارًا خطوة بخطوة: تحقق من الحقائق، واستخدم {fav} لبداية مهمة، وتجنب البدء أثناء راهو كالام ({rahu}).',caution:'استخدم هذا كإرشاد تقليدي للتوقيت، وليس بديلًا عن مشورة مهنية مؤهلة.'},
ja:{history:'履歴',clear:'履歴を消去',empty:'過去の質問はまだありません。',latest:'最新の回答',you:'あなた',thinking:'チャートを読んでいます…',askAnything:'人生について何でも聞いてください…',confirmClear:'過去のAI質問をすべて消去しますか？',specialist:'AI専門家',listen:'質問を話す',stop:'停止',readAloud:'回答を読み上げる',micNote:'マイクにはChrome/Android音声サービスが必要です。入力は使えます。',personas:['ヴェーダ占星術師','恋愛・結婚ガイド','仕事・財運ストラテジスト','西洋・タロットガイド','プラシュナ（即時ホラリー）'],direct:'この{topic}の質問では、{sign}の{planet}（出生ラーシから{house}）が重要なトランジットです。{dasha}–{antar}–{parya}期と今日の{tara}タラ・バラは段階的な判断を支持します。事実を確認し、重要な開始には{fav}を使い、ラーフ・カラム（{rahu}）の開始は避けてください。',caution:'これは伝統的な時期の目安として使い、資格ある専門家の助言の代わりにしないでください。'},
zh:{history:'历史',clear:'清除历史',empty:'尚无以往问题。',latest:'最新回答',you:'你',thinking:'正在解读你的星盘…',askAnything:'询问有关你生活的任何问题…',confirmClear:'清除所有以往的AI问题吗？',specialist:'AI专家',listen:'说出问题',stop:'停止',readAloud:'朗读回答',micNote:'麦克风需要Chrome/Android语音服务；打字仍可使用。',personas:['吠陀占星师','爱情与婚姻向导','事业与财富策略师','西方与塔罗向导','Prashna（即时卜卦）'],direct:'对于这个{topic}问题，位于{sign}的{planet}（距你的出生月亮星座{house}）是关键行运。你的{dasha}–{antar}–{parya}时期和今天的{tara} Tara Bala 支持逐步决策：核实事实，重要开始使用{fav}，避免在 Rahu Kalam（{rahu}）开始。',caution:'请将其作为传统时机指引，而不是合格专业建议的替代品。'},
id:{history:'Riwayat',clear:'Hapus riwayat',empty:'Belum ada pertanyaan sebelumnya.',latest:'Jawaban terbaru',you:'Anda',thinking:'Membaca bagan Anda…',askAnything:'Tanyakan apa pun tentang hidup Anda…',confirmClear:'Hapus semua pertanyaan AI sebelumnya?',specialist:'Spesialis AI',listen:'Ucapkan pertanyaan',stop:'Berhenti',readAloud:'Bacakan jawaban',micNote:'Mikrofon memerlukan layanan suara Chrome/Android; mengetik tetap berfungsi.',personas:['Pandit Weda','Panduan cinta & pernikahan','Ahli strategi karier & kekayaan','Panduan Barat & tarot','Prashna (horari instan)'],direct:'Untuk pertanyaan {topic} ini, {planet} di {sign} ({house} dari Rashi kelahiran Anda) adalah transit kunci. Periode {dasha}–{antar}–{parya} dan Tara Bala {tara} hari ini mendukung keputusan bertahap: periksa fakta, gunakan {fav} untuk awal penting, dan hindari memulai saat Rahu Kalam ({rahu}).',caution:'Gunakan ini sebagai panduan waktu tradisional, bukan pengganti saran profesional yang berkualifikasi.'}
};
const TOPIC_LABELS={
en:{career:'career',business:'business',money:'money',property:'property',marriage:'marriage',love:'love and family',health:'health',education:'education',travel:'travel',legal:'legal timing',children:'children',remedy:'remedy',daily:'daily decision',general:'life'},
hi:{career:'करियर',business:'व्यवसाय',money:'धन',property:'संपत्ति',marriage:'विवाह',love:'प्रेम और परिवार',health:'स्वास्थ्य',education:'शिक्षा',travel:'यात्रा',legal:'कानूनी समय',children:'संतान',remedy:'उपाय',daily:'दैनिक निर्णय',general:'जीवन'},
kn:{career:'ವೃತ್ತಿ',business:'ವ್ಯಾಪಾರ',money:'ಹಣ',property:'ಆಸ್ತಿ',marriage:'ವಿವಾಹ',love:'ಪ್ರೀತಿ ಮತ್ತು ಕುಟುಂಬ',health:'ಆರೋಗ್ಯ',education:'ಶಿಕ್ಷಣ',travel:'ಪ್ರಯಾಣ',legal:'ಕಾನೂನು ಸಮಯ',children:'ಮಕ್ಕಳು',remedy:'ಪರಿಹಾರ',daily:'ದೈನಂದಿನ ನಿರ್ಧಾರ',general:'ಜೀವನ'},
te:{career:'వృత్తి',business:'వ్యాపారం',money:'డబ్బు',property:'ఆస్తి',marriage:'వివాహం',love:'ప్రేమ మరియు కుటుంబం',health:'ఆరోగ్యం',education:'విద్య',travel:'ప్రయాణం',legal:'చట్ట సమయం',children:'పిల్లలు',remedy:'పరిహారం',daily:'రోజువారీ నిర్ణయం',general:'జీవితం'},
ta:{career:'தொழில்',business:'வணிகம்',money:'பணம்',property:'சொத்து',marriage:'திருமணம்',love:'காதல் மற்றும் குடும்பம்',health:'ஆரோக்கியம்',education:'கல்வி',travel:'பயணம்',legal:'சட்ட நேரம்',children:'குழந்தைகள்',remedy:'பரிகாரம்',daily:'தினசரி முடிவு',general:'வாழ்க்கை'}};
function aiTxt(k){return (AI_L[lang]||AI_L.en)[k]||AI_L.en[k]||k}
function aiFill(s,o){return String(s).replace(/\{(\w+)\}/g,(_,k)=>o[k]??'')}
function englishDigits(s){return String(s??'').replace(/[\u0660-\u0669\u06F0-\u06F9\u0966-\u096F\u09E6-\u09EF\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0BE6-\u0BEF\u0C66-\u0C6F\u0CE6-\u0CEF\u0D66-\u0D6F\uFF10-\uFF19]/g,ch=>{const c=ch.charCodeAt(0);for(const b of [0x660,0x6F0,0x966,0x9E6,0xA66,0xAE6,0xB66,0xBE6,0xC66,0xCE6,0xD66,0xFF10])if(c>=b&&c<=b+9)return String(c-b);return ch})}
digits=englishDigits;
function cleanAnswer(answer,question){
 let a=englishDigits(answer).trim();
 a=a.replace(/^(?:✦\s*)?AstroPulse(?:\s+AI(?:\s+Astrologer)?)?\s*[:：-]\s*/i,'').trim();
 const q=String(question||'').trim();
 if(q){
  const variants=[q,'Q: '+q,'Question: '+q,'Question - '+q];
  for(const v of variants){if(a.toLowerCase().startsWith(v.toLowerCase())){a=a.slice(v.length).replace(/^[\s:：\-–—]+/,'').trim();break}}
 }
 return a;
}
function aiAccountId(){return session?session.email:'guest'}
function parseLegacyChat(){
 const old=store('ap_chat_'+acctKey(),[]);if(!Array.isArray(old)||!old.length)return null;
 const pairs=[];let pendingQ='';
 for(const raw of old){
  const m=String(raw||'');
  if(/^(?:AstroPulse|✦)/i.test(m)){if(pendingQ){pairs.push({q:pendingQ,a:cleanAnswer(m.replace(/^[^:：]{1,50}[:：]\s*/,''),pendingQ),at:null,persona:'vedic',lang:'en'});pendingQ=''}continue}
  const q=m.replace(/^[^:：]{1,40}[:：]\s*/,'').trim();
  if(pendingQ)pairs.push({q:pendingQ,a:'',at:null,persona:'vedic',lang:'en'});
  pendingQ=q;
 }
 if(pendingQ)pairs.push({q:pendingQ,a:'',at:null,persona:'vedic',lang:'en'});
 const valid=pairs.filter(x=>x.q&&x.a);
 if(!valid.length)return null;
 return{latest:valid[valid.length-1],history:valid.slice(0,-1).reverse().slice(0,100)};
}
function aiState(){
 let root=store('ap_ai_history',null);
 if(Array.isArray(root))root={accounts:{[aiAccountId()]:{latest:null,history:root}}};
 if(!root||typeof root!=='object')root={accounts:{}};
 if(!root.accounts||typeof root.accounts!=='object')root.accounts={};
 const id=aiAccountId();
 if(!root.accounts[id]){
  root.accounts[id]=parseLegacyChat()||{latest:null,history:[]};
  save('ap_ai_history',root);
 }
 const st=root.accounts[id];
 if(!Array.isArray(st.history))st.history=[];
 st.history=st.history.filter(x=>x&&x.q&&x.a).slice(0,100);
 if(st.latest&&(!st.latest.q||(!st.latest.a&&!st.latest.pending)))st.latest=null;
 return{root,st};
}
function saveAIState(root){save('ap_ai_history',root)}
function aiHistoryCount(){return aiState().st.history.length}
function detectQuestionLanguage(q){
 const s=String(q||'');
 if(/[\u0C80-\u0CFF]/.test(s))return'kn';
 if(/[\u0C00-\u0C7F]/.test(s))return'te';
 if(/[\u0B80-\u0BFF]/.test(s))return'ta';
 if(/[\u0D00-\u0D7F]/.test(s))return'ml';
 if(/[\u0A80-\u0AFF]/.test(s))return'gu';
 if(/[\u0B00-\u0B7F]/.test(s))return'or';
 if(/[\u0A00-\u0A7F]/.test(s))return'pa';
 if(/[\u0980-\u09FF]/.test(s))return lang=='as'?'as':'bn';
 if(/[\u0900-\u097F]/.test(s))return lang=='mr'?'mr':'hi';
 if(/[\u0600-\u06FF]/.test(s))return'ar';
 if(/[\u3040-\u30FF]/.test(s))return'ja';
 if(/[\u4E00-\u9FFF]/.test(s))return lang=='ja'?'ja':'zh';
 const low=' '+s.toLowerCase()+' ';
 const hits={
  es:[' cuándo ',' cuando ',' matrimonio ',' trabajo ',' dinero ',' salud ',' quiero ',' puedo ',' mi ',' qué ',' que '],
  fr:[' quand ',' mariage ',' travail ',' argent ',' santé ',' je ',' mon ',' ma ',' puis-je '],
  de:[' wann ',' heirat ',' arbeit ',' geld ',' gesundheit ',' ich ',' mein ',' meine ',' kann ich '],
  pt:[' quando ',' casamento ',' trabalho ',' dinheiro ',' saúde ',' eu ',' meu ',' minha ',' posso '],
  id:[' kapan ',' pernikahan ',' pekerjaan ',' uang ',' kesehatan ',' saya ',' apakah ',' bagaimana ']
 };
 let best='',score=0;
 for(const code in hits){const n=hits[code].filter(w=>low.includes(w)).length;if(n>score){score=n;best=code}}
 if(best&&score>=2)return best;
 if(['es','fr','de','pt','id'].includes(lang))return lang;
 return lang||'en';
}
function topicOf(q){
 const s=String(q||'').toLowerCase();
 const has=(...ws)=>ws.some(w=>s.includes(w));
 if(has('court','legal','case','lawyer','dispute','ಕೋರ್ಟ್','ಕಾನೂನು','न्यायालय','कानूनी','కోర్టు','చట్టం','நீதிமன்றம்','சட்டம்'))return'legal';
 if(has('property','house','land','flat','home buy','ಆಸ್ತಿ','ಮನೆ','संपत्ति','घर','ఆస్తి','ఇల్లు','சொத்து','வீடு'))return'property';
 if(has('business','startup','shop','trade','ವ್ಯಾಪಾರ','व्यवसाय','వ్యాపారం','வணிகம்'))return'business';
 if(has('career','job','promotion','office','work','ವೃತ್ತಿ','ಕೆಲಸ','करियर','नौकरी','వృత్తి','ఉద్యోగం','தொழில்','வேலை'))return'career';
 if(has('money','wealth','income','salary','investment','loan','debt','ಹಣ','धन','पैसा','డబ్బు','పణం','பணம்'))return'money';
 if(has('marriage','spouse','husband','wife','ವಿವಾಹ','विवाह','వివాహం','திருமணம்'))return'marriage';
 if(has('love','partner','relationship','ಪ್ರೀತಿ','प्रेम','ప్రేమ','காதல்'))return'love';
 if(has('health','disease','illness','ಆರೋಗ್ಯ','स्वास्थ्य','ఆరోగ్యం','ஆரோக்கியம்'))return'health';
 if(has('education','study','exam','school','college','ಶಿಕ್ಷಣ','शिक्षा','విద్య','கல்வி'))return'education';
 if(has('travel','abroad','foreign','visa','ಪ್ರಯಾಣ','विदेश','यात्रा','ప్రయాణం','வெளிநாடு','பயணம்'))return'travel';
 if(has('child','children','baby','pregnancy','ಮಕ್ಕಳು','संतान','పిల్లలు','குழந்தை'))return'children';
 if(has('remedy','mantra','dosha','ಪರಿಹಾರ','उपाय','పరిహారం','பரிகாரம்'))return'remedy';
 if(has('today','tomorrow','daily','decision','ಇಂದು','आज','నేడు','இன்று'))return'daily';
 return'general';
}
function taraInfo(c,tr){
 const names=['Janma','Sampat','Vipat','Kshema','Pratyak','Sadhana','Naidhana','Mitra','Parama Mitra'];
 const idx=((tr.Moon.nak-c.nak)%27+27)%27%9;
 return{name:names[idx],strength:idx+1};
}
function currentParyantara(p,c){
 try{const now=Date.now();return allDashaPeriods(p,c).paryas.find(x=>now>=x.start.getTime()&&now<x.end.getTime())||null}catch(e){return null}
}
function chartContext(p,h){
 const c=h.c,tr=h.transits,v=vimshottari(p,c),parya=currentParyantara(p,c),tara=taraInfo(c,tr);
 const deg=x=>Math.floor(x%30)+'°'+String(Math.floor(((x%30)%1)*60)).padStart(2,'0')+'′';
 const planetLine=n=>n+' in '+RASHI[tr[n].rashi]+' '+deg(tr[n].lon)+', house '+tr[n].house+' from Janma Rashi, house '+(((tr[n].rashi-c.lagnaRashi+12)%12)+1)+' from Lagna'+(tr[n].retro?', retrograde':'');
 return [
  personaInstruction(),
  'Lagna: '+RASHI[c.lagnaRashi]+' '+deg(c.lagnaLon),
  'Janma Rashi: '+RASHI[c.rashi]+' '+deg(c.sid),
  'Birth Nakshatra: '+NAK[c.nak]+' Pada '+c.pada,
  'Mahadasha: '+v.current.lord+' until '+istDateKey(v.current.end),
  'Antardasha: '+v.currentAntar.lord+' until '+istDateKey(v.currentAntar.end),
  'Paryantara: '+(parya?parya.lord+' until '+istDateKey(parya.end):'not available'),
  'Today Moon: '+RASHI[tr.Moon.rashi]+' '+deg(tr.Moon.lon)+', '+NAK[tr.Moon.nak]+' Pada '+tr.Moon.pada+', house '+tr.Moon.house+' from Janma Rashi',
  'Tara Bala: '+tara.name+' '+tara.strength+'/9',
  'Chandra Bala: '+(tr.Moon.house==8?'Chandrashtama caution':[1,3,6,7,10,11].includes(tr.Moon.house)?'Strong':'Moderate'),
  'Jupiter transit: '+planetLine('Jupiter'),
  'Saturn transit: '+planetLine('Saturn'),
  'Rahu transit: '+planetLine('Rahu'),
  'Ketu transit: '+planetLine('Ketu'),
  'All transits: '+['Sun','Moon','Mars','Mercury','Venus'].map(planetLine).join('; '),
  aiPersona()=='prashna'?prashnaSummary():''
 ].filter(Boolean).join('; ').slice(0,1800);
}
function localAnswerInLanguage(qRaw,p,answerLang){
 const oldLang=lang;
 try{
  if(T[answerLang])lang=answerLang;
  const h=horo('daily'),c=h.c,tr=h.transits,v=vimshottari(p,c),parya=currentParyantara(p,c),tara=taraInfo(c,tr);
  const topic=topicOf(qRaw);
  const relevantHouse={career:10,business:7,money:2,property:4,marriage:7,love:5,health:6,education:5,travel:9,legal:6,children:5,remedy:9,daily:1,general:1}[topic];
  const relevantSign=(c.lagnaRashi+relevantHouse-1)%12;
  const lord=(typeof RASHI_LORD!=='undefined')?RASHI_LORD[relevantSign]:'Jupiter';
  const topicLabel=(TOPIC_LABELS[lang]||TOPIC_LABELS.en)[topic]||TOPIC_LABELS.en[topic];
  let ans=fmt('aiStart',{name:p.name,rashi:rashiName(c.rashi),nak:nakName(c.nak),pada:padaPhrase(c.pada),date:digits(fmtISTDate(new Date())),sign:rashiName(tr.Moon.rashi),mnak:nakName(tr.Moon.nak),house:housePhrase(tr.Moon.house)})+' ';
  ans+=aiFill(aiTxt('direct'),{topic:topicLabel,planet:planetName(lord),sign:rashiName(tr[lord].rashi),house:housePhrase(tr[lord].house),dasha:planetName(v.current.lord),antar:planetName(v.currentAntar.lord),parya:planetName(parya?parya.lord:v.currentAntar.lord),tara:tara.name+' '+num(tara.strength)+'/9',fav:h.panchanga.favourable,rahu:h.panchanga.rahu})+' ';
  const section={career:h.sections.career,business:h.sections.career,money:h.sections.money,property:h.sections.money,marriage:h.sections.love+' '+t('aiMarriageExtra'),love:h.sections.love,health:h.sections.health,education:h.sections.overall,travel:h.sections.overall+' '+h.sections.timing,legal:h.sections.overall+' '+h.sections.timing,children:h.sections.love,remedy:h.sections.remedy,daily:h.sections.overall+' '+h.sections.timing,general:h.sections.overall+' '+h.sections.timing}[topic];
  ans+=section+' '+fmt('aiEnd',{remedy:h.sections.remedy});
  if(['legal','health','money','property','business'].includes(topic))ans+=' '+aiTxt('caution');
  return cleanAnswer(ans,qRaw);
 }finally{lang=oldLang}
}
localAIAnswer=function(qRaw,p,h){return localAnswerInLanguage(qRaw,p,detectQuestionLanguage(qRaw))};
personaPills=function(){
 const cur=aiPersona(),labels=aiTxt('personas');
 return `<p class="muted">${aiTxt('specialist')}</p><div class="chips aiPersonaChips">${AI_PERSONAS.map((x,i)=>`<button type="button" class="${cur==x[0]?'':'ghost'}" onclick="setPersona('${x[0]}')">${esc(labels[i]||x[1])}</button>`).join('')}</div>`;
};
function bubbleHTML(item,isLatest){
 if(!item)return'';
 const answer=item.pending?aiTxt('thinking'):(item.a||'');
 return `<div class="chat aiFocusChat" aria-live="polite">
 <div class="bubble userBubble"><span class="aiBubbleLabel">${aiTxt('you')}</span>${esc(englishDigits(item.q))}</div>
 <div class="bubble aiBubble"><b>✦ AstroPulse ${t('ai')}${isLatest?' · '+aiTxt('latest'):''}</b><br>${esc(englishDigits(answer))}</div>
 </div>`;
}
aiPage=function(){
 const a=acct(),{st}=aiState(),latest=st.latest;
 const chips=!latest?`<div class="chips aiSuggestionChips">${Object.values(apChips()).map(c=>`<button type="button" class="ghost" data-q="${esc(c)}" onclick="apChip(this)">${esc(c.split(':')[0])}</button>`).join('')}</div>`:'';
 const auto=localStorage.getItem('ap_voice_read')=='1';
 return `<div class="card aiCard"><div class="aiHead"><div><h1>✦ ${t('ai')}</h1><p class="muted">${fmt('aiIntro',{n:num(5)})}</p></div>
 <div class="aiHeadActions"><button type="button" class="ghost aiHistoryBtn" onclick="openAIHistory()">${aiTxt('history')} (${num(st.history.length)}) 🕒</button><span class="pill goldPill">${t('wallet')}: ${num(a.credits)} ${t('credits')}</span></div></div>
 ${personaPills()}
 ${latest?bubbleHTML(latest,true):''}
 ${chips}
 <div class="row noPrint aiVoiceRow"><label style="display:flex;gap:6px;align-items:center;margin:0"><input type="checkbox" style="width:auto" ${auto?'checked':''} onchange="localStorage.setItem('ap_voice_read',this.checked?'1':'0')"> ${aiTxt('readAloud')}</label>
 <button type="button" class="ghost" onclick="speakLatestAI()" aria-label="${aiTxt('readAloud')}">🔊</button>
 ${voiceSupported()?'':'<span class="muted">'+aiTxt('micNote')+'</span>'}</div>
 <div class="askRow aiAskBar"><button type="button" class="ghost aiMicBtn" id="micBtn" onclick="toggleVoiceInput()" aria-label="${aiTxt('listen')}">🎙</button>
 <textarea id="q" rows="2" maxlength="800" placeholder="${aiTxt('askAnything')}" onkeydown="if(event.key=='Enter'&&!event.shiftKey){event.preventDefault();askAI()}"></textarea>
 <button id="askBtn" onclick="askAI()">${t('ask')}</button></div></div>`;
};
function ensureHistoryModal(){
 let el=document.getElementById('aiHistoryModal');
 if(!el){el=document.createElement('div');el.id='aiHistoryModal';document.body.appendChild(el)}
 return el;
}
window.openAIHistory=function(){
 const {st}=aiState(),el=ensureHistoryModal();apModalBeforeOpen('aiHistory',()=>openAIHistory());
 const items=st.history.length?st.history.map(item=>`<section class="aiHistoryItem">${bubbleHTML(item,false)}${item.at?`<p class="muted aiHistoryDate">${esc(englishDigits(String(item.at).slice(0,16).replace('T',' ')))}</p>`:''}</section>`).join(''):`<p class="muted">${aiTxt('empty')}</p>`;
 el.innerHTML=`<div class="modalOverlay aiHistoryOverlay" role="dialog" aria-modal="true" aria-label="${aiTxt('history')}" onclick="if(event.target==this)closeAIHistory()"><div class="modalBox aiHistoryBox">
 ${apModalBackHTML()}<button type="button" class="modalClose ghost" aria-label="Close" onclick="closeAIHistory()">✕</button>
 <div class="aiHistoryHead"><h2>🕒 ${aiTxt('history')} (${num(st.history.length)})</h2>${st.history.length?`<button type="button" class="ghost" onclick="clearAIHistory()">${aiTxt('clear')}</button>`:''}</div>
 <div class="aiHistoryList">${items}</div></div></div>`;
 document.body.classList.add('modalOpen');
};
window.closeAIHistory=function(){apModalClose('aiHistory')};
window.clearAIHistory=function(){
 if(Date.now()-(window._apClearArmed||0)>4000){window._apClearArmed=Date.now();showToast(aiTxt('confirmClear')+' Tap again to confirm.','error');return}window._apClearArmed=0;
 const {root,st}=aiState();st.history=[];saveAIState(root);openAIHistory();render();
};
function setLatestAnswer(answer,answerLang){
 const {root,st}=aiState();
 if(st.latest){st.latest.a=cleanAnswer(answer,st.latest.q);st.latest.lang=answerLang||st.latest.lang;st.latest.pending=false;saveAIState(root)}
}
maybeSpeakAI=function(text,answerLang){
 if(localStorage.getItem('ap_voice_read')!='1')return;
 const old=lang;if(answerLang&&AI_L[answerLang])lang=answerLang;
 try{speakText(englishDigits(text))}finally{lang=old}
};
speakLatestAI=function(){
 const {st}=aiState(),item=st.latest;
 if(!item||!item.a){showToast(aiTxt('empty'));return}
 const old=lang;if(item.lang&&AI_L[item.lang])lang=item.lang;
 let ok=false;try{ok=speakText(englishDigits(item.a))}finally{lang=old}
 if(!ok)showToast(aiTxt('micNote'));
};
askAI=async function(){
 const qEl=document.getElementById('q'),qRaw=(qEl?qEl.value:'').trim();
 if(!qRaw){if(qEl)qEl.focus();return}
 const p=profile();if(!p){go('profile');return}
 if(acct().aiFreeUsed&&!requirePaidPlan('trial','ai'))return;
 const answerLang=detectQuestionLanguage(qRaw);
 if(AP_LAZY.includes(answerLang)&&!T[answerLang]){try{await apLoadPack(answerLang)}catch(e){}}
 const h=horo('daily');
 const chartSummary=chartContext(p,h);
 // Move the previous completed Q&A to history immediately; main screen
 // now contains only this new question and its pending/latest answer.
 const state=aiState();
 if(state.st.latest&&state.st.latest.q&&state.st.latest.a){
  state.st.history.unshift(state.st.latest);
  state.st.history=state.st.history.slice(0,100);
 }
 state.st.latest={q:qRaw.slice(0,800),a:'',pending:true,at:new Date().toISOString(),persona:aiPersona(),lang:answerLang};
 saveAIState(state.root);
 if(qEl)qEl.value='';
 render();
 try{
  const j=await api('askAI',{question:qRaw.slice(0,800),language:answerLang,persona:aiPersona(),chartSummary});
  applyServerUser(j.user,null);
  const answer=cleanAnswer(j.answer,qRaw);
  setLatestAnswer(answer,answerLang);render();maybeSpeakAI(answer,answerLang);
 }catch(e){
  if(e.code=='blocked'){setLatestAnswer(t('blocked'),lang);render();showToast(t('blocked'));signOut();return}
  if(e.code=='auth'){setLatestAnswer(t('pleaseAuth'),lang);render();showToast(t('pleaseAuth'));return}
  if(e.code=='insufficient_credits'){setLatestAnswer(t('notEnoughCredits'),lang);render();showToast(t('notEnoughCredits'));return}
  // Gemini key absent / AI error / rate limit / network: chart-specific
  // local answer in the detected language, no credit deduction.
  const localAns='[Offline chart guidance — AI unavailable] '+localAnswerInLanguage(qRaw,p,answerLang);
  if(!acct().aiFreeUsed){
   try{const fj=await api('markFreeAI',{});applyServerUser(fj.user,null)}
   catch(_e){const aa=acct();aa.aiFreeUsed=true;setAcct(aa)}
  }
  setLatestAnswer(localAns,answerLang);render();maybeSpeakAI(localAns,answerLang);
 }
};
if(typeof page!=='undefined'&&page=='ai')render();
})();
