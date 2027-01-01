// AstroPulse strict login-only gate labels (20 languages, English digits).
const AP_AUTH_L={
en:{create:'Create Account',contact:'Email or Mobile Number',contactPh:'Email or 10-digit mobile number',created:'Account created successfully. Welcome to AstroPulse.',valid:'Enter a valid email or 10-digit mobile number.',note:'Login to continue. New user? Create your account.'},
hi:{create:'खाता बनाएँ',contact:'ईमेल या मोबाइल नंबर',contactPh:'ईमेल या 10-अंकों का मोबाइल नंबर',created:'खाता सफलतापूर्वक बन गया। AstroPulse में स्वागत है।',valid:'मान्य ईमेल या 10-अंकों का मोबाइल नंबर दर्ज करें।',note:'जारी रखने के लिए लॉगिन करें। नए उपयोगकर्ता? अपना खाता बनाएँ।'},
kn:{create:'ಖಾತೆ ರಚಿಸಿ',contact:'ಇಮೇಲ್ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',contactPh:'ಇಮೇಲ್ ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',created:'ಖಾತೆ ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ. AstroPulse ಗೆ ಸ್ವಾಗತ.',valid:'ಮಾನ್ಯ ಇಮೇಲ್ ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',note:'ಮುಂದುವರಿಯಲು ಲಾಗಿನ್ ಮಾಡಿ. ಹೊಸ ಬಳಕೆದಾರರೇ? ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ.'},
te:{create:'ఖాతా సృష్టించండి',contact:'ఇమెయిల్ లేదా మొబైల్ నంబర్',contactPh:'ఇమెయిల్ లేదా 10-అంకెల మొబైల్ నంబర్',created:'ఖాతా విజయవంతంగా సృష్టించబడింది. AstroPulse కు స్వాగతం.',valid:'చెల్లుబాటు అయ్యే ఇమెయిల్ లేదా 10-అంకెల మొబైల్ నంబర్ నమోదు చేయండి.',note:'కొనసాగడానికి లాగిన్ చేయండి. కొత్త వినియోగదారు? మీ ఖాతా సృష్టించండి.'},
ta:{create:'கணக்கை உருவாக்கு',contact:'மின்னஞ்சல் அல்லது மொபைல் எண்',contactPh:'மின்னஞ்சல் அல்லது 10-இலக்க மொபைல் எண்',created:'கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டது. AstroPulse-க்கு வரவேற்கிறோம்.',valid:'சரியான மின்னஞ்சல் அல்லது 10-இலக்க மொபைல் எண்ணை உள்ளிடவும்.',note:'தொடர உள்நுழையவும். புதிய பயனரா? உங்கள் கணக்கை உருவாக்கவும்.'},
bn:{create:'অ্যাকাউন্ট তৈরি করুন',contact:'ইমেল বা মোবাইল নম্বর',contactPh:'ইমেল বা 10-সংখ্যার মোবাইল নম্বর',created:'অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে। AstroPulse-এ স্বাগতম।',valid:'বৈধ ইমেল বা 10-সংখ্যার মোবাইল নম্বর দিন।',note:'চালিয়ে যেতে লগইন করুন। নতুন ব্যবহারকারী? আপনার অ্যাকাউন্ট তৈরি করুন।'},
mr:{create:'खाते तयार करा',contact:'ईमेल किंवा मोबाईल नंबर',contactPh:'ईमेल किंवा 10-अंकी मोबाईल नंबर',created:'खाते यशस्वीरित्या तयार झाले. AstroPulse मध्ये स्वागत आहे.',valid:'वैध ईमेल किंवा 10-अंकी मोबाईल नंबर टाका.',note:'पुढे जाण्यासाठी लॉगिन करा. नवीन वापरकर्ता? तुमचे खाते तयार करा.'},
gu:{create:'એકાઉન્ટ બનાવો',contact:'ઇમેઇલ અથવા મોબાઇલ નંબર',contactPh:'ઇમેઇલ અથવા 10-અંકનો મોબાઇલ નંબર',created:'એકાઉન્ટ સફળતાપૂર્વક બન્યું. AstroPulse માં સ્વાગત છે.',valid:'માન્ય ઇમેઇલ અથવા 10-અંકનો મોબાઇલ નંબર દાખલ કરો.',note:'ચાલુ રાખવા લોગિન કરો. નવા વપરાશકર્તા? તમારું એકાઉન્ટ બનાવો.'},
ml:{create:'അക്കൗണ്ട് സൃഷ്ടിക്കുക',contact:'ഇമെയിൽ അല്ലെങ്കിൽ മൊബൈൽ നമ്പർ',contactPh:'ഇമെയിൽ അല്ലെങ്കിൽ 10-അക്ക മൊബൈൽ നമ്പർ',created:'അക്കൗണ്ട് വിജയകരമായി സൃഷ്ടിച്ചു. AstroPulse-ലേക്ക് സ്വാഗതം.',valid:'സാധുവായ ഇമെയിൽ അല്ലെങ്കിൽ 10-അക്ക മൊബൈൽ നമ്പർ നൽകുക.',note:'തുടരാൻ ലോഗിൻ ചെയ്യുക. പുതിയ ഉപയോക്താവാണോ? നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിക്കുക.'},
or:{create:'ଆକାଉଣ୍ଟ ତିଆରି କରନ୍ତୁ',contact:'ଇମେଲ୍ କିମ୍ବା ମୋବାଇଲ୍ ନମ୍ବର',contactPh:'ଇମେଲ୍ କିମ୍ବା 10-ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର',created:'ଆକାଉଣ୍ଟ ସଫଳତାର ସହ ତିଆରି ହେଲା। AstroPulse କୁ ସ୍ୱାଗତ।',valid:'ବୈଧ ଇମେଲ୍ କିମ୍ବା 10-ଅଙ୍କ ମୋବାଇଲ୍ ନମ୍ବର ଦିଅନ୍ତୁ।',note:'ଜାରି ରଖିବାକୁ ଲଗଇନ୍ କରନ୍ତୁ। ନୂଆ ଉପଯୋଗକର୍ତ୍ତା? ଆପଣଙ୍କ ଆକାଉଣ୍ଟ ତିଆରି କରନ୍ତୁ।'},
pa:{create:'ਖਾਤਾ ਬਣਾਓ',contact:'ਈਮੇਲ ਜਾਂ ਮੋਬਾਈਲ ਨੰਬਰ',contactPh:'ਈਮੇਲ ਜਾਂ 10-ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ',created:'ਖਾਤਾ ਸਫਲਤਾਪੂਰਵਕ ਬਣ ਗਿਆ। AstroPulse ਵਿੱਚ ਸੁਆਗਤ ਹੈ।',valid:'ਵੈਧ ਈਮੇਲ ਜਾਂ 10-ਅੰਕਾਂ ਦਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ।',note:'ਜਾਰੀ ਰੱਖਣ ਲਈ ਲੌਗਿਨ ਕਰੋ। ਨਵੇਂ ਵਰਤੋਂਕਾਰ? ਆਪਣਾ ਖਾਤਾ ਬਣਾਓ।'},
as:{create:'একাউণ্ট সৃষ্টি কৰক',contact:'ইমেইল বা ম’বাইল নম্বৰ',contactPh:'ইমেইল বা 10-অংকৰ ম’বাইল নম্বৰ',created:'একাউণ্ট সফলভাৱে সৃষ্টি হ’ল। AstroPulse-লৈ স্বাগতম।',valid:'বৈধ ইমেইল বা 10-অংকৰ ম’বাইল নম্বৰ দিয়ক।',note:'আগবাঢ়িবলৈ লগইন কৰক। নতুন ব্যৱহাৰকাৰী? আপোনাৰ একাউণ্ট সৃষ্টি কৰক।'},
es:{create:'Crear cuenta',contact:'Correo electrónico o número de móvil',contactPh:'Correo o móvil de 10 dígitos',created:'Cuenta creada correctamente. Bienvenido a AstroPulse.',valid:'Introduce un correo válido o un móvil de 10 dígitos.',note:'Inicia sesión para continuar. ¿Nuevo usuario? Crea tu cuenta.'},
fr:{create:'Créer un compte',contact:'E-mail ou numéro de mobile',contactPh:'E-mail ou mobile à 10 chiffres',created:'Compte créé avec succès. Bienvenue sur AstroPulse.',valid:'Saisissez un e-mail valide ou un mobile à 10 chiffres.',note:'Connectez-vous pour continuer. Nouvel utilisateur ? Créez votre compte.'},
de:{create:'Konto erstellen',contact:'E-Mail oder Mobilnummer',contactPh:'E-Mail oder 10-stellige Mobilnummer',created:'Konto erfolgreich erstellt. Willkommen bei AstroPulse.',valid:'Geben Sie eine gültige E-Mail oder 10-stellige Mobilnummer ein.',note:'Melden Sie sich an, um fortzufahren. Neuer Nutzer? Erstellen Sie Ihr Konto.'},
pt:{create:'Criar conta',contact:'E-mail ou número de telemóvel',contactPh:'E-mail ou telemóvel de 10 dígitos',created:'Conta criada com sucesso. Bem-vindo ao AstroPulse.',valid:'Introduza um e-mail válido ou telemóvel de 10 dígitos.',note:'Inicie sessão para continuar. Novo utilizador? Crie a sua conta.'},
ar:{create:'إنشاء حساب',contact:'البريد الإلكتروني أو رقم الجوال',contactPh:'البريد الإلكتروني أو رقم جوال من 10 أرقام',created:'تم إنشاء الحساب بنجاح. مرحبًا بك في AstroPulse.',valid:'أدخل بريدًا إلكترونيًا صالحًا أو رقم جوال من 10 أرقام.',note:'سجّل الدخول للمتابعة. مستخدم جديد؟ أنشئ حسابك.'},
ja:{create:'アカウントを作成',contact:'メールアドレスまたは携帯番号',contactPh:'メールアドレスまたは10桁の携帯番号',created:'アカウントを作成しました。AstroPulseへようこそ。',valid:'有効なメールアドレスまたは10桁の携帯番号を入力してください。',note:'続けるにはログインしてください。新規ユーザーはアカウントを作成してください。'},
zh:{create:'创建账户',contact:'电子邮箱或手机号码',contactPh:'电子邮箱或10位手机号码',created:'账户创建成功。欢迎使用 AstroPulse。',valid:'请输入有效的电子邮箱或10位手机号码。',note:'请登录以继续。新用户？创建您的账户。'},
id:{create:'Buat Akun',contact:'Email atau Nomor Ponsel',contactPh:'Email atau nomor ponsel 10 digit',created:'Akun berhasil dibuat. Selamat datang di AstroPulse.',valid:'Masukkan email yang valid atau nomor ponsel 10 digit.',note:'Masuk untuk melanjutkan. Pengguna baru? Buat akun Anda.'}};
function authTxt(k){const m=AP_AUTH_L[typeof lang!='undefined'?lang:'en']||AP_AUTH_L.en;return digits(m[k]||AP_AUTH_L.en[k]||k)}
// Email stays the account key for existing/family/Owner accounts. A mobile
// number maps deterministically to an internal account key so the same
// number + password always logs into the same account; the number itself
// is never shown to other users.
function apNormalizeIdentifier(v){
 const raw=String(v||'').trim().toLowerCase();
 if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(raw))return{key:raw,display:raw,type:'email'};
 let d=raw.replace(/\D/g,'');
 if(d.length==12&&d.startsWith('91'))d=d.slice(2);
 else if(d.length==11&&d.startsWith('0'))d=d.slice(1);
 if(/^[6-9]\d{9}$/.test(d))return{key:'mobile91'+d+'@astropulse.in',display:d,type:'mobile'};
 return null;
}
window.authTxt=authTxt;window.apNormalizeIdentifier=apNormalizeIdentifier;
