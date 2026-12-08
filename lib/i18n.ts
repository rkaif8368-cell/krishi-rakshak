export type LangCode =
  | 'en'
  | 'hi'
  | 'bn'
  | 'mr'
  | 'ta'
  | 'te'
  | 'gu'
  | 'pa'
  | 'kn'
  | 'or'
  | 'ml'
  | 'as'

export type LanguageMeta = {
  code: LangCode
  native: string
  voice: string
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', native: 'English', voice: 'en-IN' },
  { code: 'hi', native: 'हिन्दी', voice: 'hi-IN' },
  { code: 'bn', native: 'বাংলা', voice: 'bn-IN' },
  { code: 'mr', native: 'मराठी', voice: 'mr-IN' },
  { code: 'ta', native: 'தமிழ்', voice: 'ta-IN' },
  { code: 'te', native: 'తెలుగు', voice: 'te-IN' },
  { code: 'gu', native: 'ગુજરાતી', voice: 'gu-IN' },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', voice: 'pa-IN' },
  { code: 'kn', native: 'ಕನ್ನಡ', voice: 'kn-IN' },
  { code: 'or', native: 'ଓଡ଼ିଆ', voice: 'or-IN' },
  { code: 'ml', native: 'മലയാളം', voice: 'ml-IN' },
  { code: 'as', native: 'অসমীয়া', voice: 'as-IN' },
]

export type TranslationKeys =
  | 'tagline'
  | 'heroTitle'
  | 'heroText'
  | 'navCrops'
  | 'navTracker'
  | 'navCheck'
  | 'navEstimator'
  | 'priorityCrops'
  | 'soil'
  | 'temperature'
  | 'environment'
  | 'needs'
  | 'listen'
  | 'stop'
  | 'tracker'
  | 'symptomCheck'
  | 'estimator'
  | 'demo'
  | 'uploadPhoto'
  | 'addLog'
  | 'calculate'
  | 'day'
  | 'stage'
  | 'water'
  | 'spray'
  | 'disclaimer'
  | 'selectCrop'

export type Dictionary = Record<TranslationKeys, string>

export const T: Record<LangCode, Dictionary> = {
  en: {
    tagline: 'Smart Agriculture Assistant',
    heroTitle: 'Care for every crop, field to harvest',
    heroText: 'Symptom checks, weather-aware care, and daily growth tracking — in your language.',
    navCrops: 'Crops',
    navTracker: 'Growth Tracker',
    navCheck: 'Symptom Check',
    navEstimator: 'Estimator',
    priorityCrops: 'Priority Crops',
    soil: 'Soil',
    temperature: 'Temperature',
    environment: 'Environment',
    needs: 'Growth needs',
    listen: 'Listen',
    stop: 'Stop',
    tracker: 'Plantation Growth Tracker',
    symptomCheck: 'Crop Symptom & Care Check',
    estimator: 'Area-Based Input Estimator',
    demo: 'Demo Video',
    uploadPhoto: 'Upload photo',
    addLog: 'Add day log',
    calculate: 'Calculate',
    day: 'Day',
    stage: 'Stage',
    water: 'Water',
    spray: 'Spray',
    disclaimer:
      'Advisory only. Confirm with your local Krishi Vigyan Kendra or agriculture officer before applying any chemical.',
    selectCrop: 'Select crop or plant',
  },
  hi: {
    tagline: 'स्मार्ट कृषि सहायक',
    heroTitle: 'हर फसल की देखभाल, खेत से कटाई तक',
    heroText: 'लक्षण जाँच, मौसम के अनुसार देखभाल और रोज़ाना वृद्धि ट्रैकिंग — आपकी भाषा में।',
    navCrops: 'फसलें',
    navTracker: 'वृद्धि ट्रैकर',
    navCheck: 'लक्षण जाँच',
    navEstimator: 'अनुमानक',
    priorityCrops: 'प्रमुख फसलें',
    soil: 'मिट्टी',
    temperature: 'तापमान',
    environment: 'वातावरण',
    needs: 'वृद्धि की ज़रूरतें',
    listen: 'सुनें',
    stop: 'रोकें',
    tracker: 'पौधा वृद्धि ट्रैकर',
    symptomCheck: 'फसल लक्षण और देखभाल जाँच',
    estimator: 'क्षेत्र आधारित इनपुट अनुमानक',
    demo: 'डेमो वीडियो',
    uploadPhoto: 'फ़ोटो अपलोड करें',
    addLog: 'दिन का रिकॉर्ड जोड़ें',
    calculate: 'गणना करें',
    day: 'दिन',
    stage: 'अवस्था',
    water: 'पानी',
    spray: 'छिड़काव',
    disclaimer:
      'केवल सलाह। कोई भी रसायन डालने से पहले अपने कृषि विज्ञान केंद्र से पुष्टि करें।',
    selectCrop: 'फसल या पौधा चुनें',
  },
  bn: {
    tagline: 'স্মার্ট কৃষি সহায়ক',
    heroTitle: 'প্রতিটি ফসলের যত্ন, মাঠ থেকে ফসল তোলা পর্যন্ত',
    heroText: 'লক্ষণ পরীক্ষা, আবহাওয়া অনুযায়ী যত্ন এবং দৈনিক বৃদ্ধি ট্র্যাকিং — আপনার ভাষায়।',
    navCrops: 'ফসল',
    navTracker: 'বৃদ্ধি ট্র্যাকার',
    navCheck: 'লক্ষণ পরীক্ষা',
    navEstimator: 'হিসাব',
    priorityCrops: 'প্রধান ফসল',
    soil: 'মাটি',
    temperature: 'তাপমাত্রা',
    environment: 'পরিবেশ',
    needs: 'বৃদ্ধির প্রয়োজন',
    listen: 'শুনুন',
    stop: 'থামুন',
    tracker: 'চারা বৃদ্ধি ট্র্যাকার',
    symptomCheck: 'ফসলের লক্ষণ ও যত্ন পরীক্ষা',
    estimator: 'জমি ভিত্তিক ইনপুট হিসাব',
    demo: 'ডেমো ভিডিও',
    uploadPhoto: 'ছবি আপলোড করুন',
    addLog: 'দিনের লগ যোগ করুন',
    calculate: 'হিসাব করুন',
    day: 'দিন',
    stage: 'পর্যায়',
    water: 'জল',
    spray: 'স্প্রে',
    disclaimer:
      'শুধুমাত্র পরামর্শ। কোনো রাসায়নিক প্রয়োগের আগে স্থানীয় কৃষি বিজ্ঞান কেন্দ্রে নিশ্চিত করুন।',
    selectCrop: 'ফসল বা গাছ বেছে নিন',
  },
  mr: {
    tagline: 'स्मार्ट कृषी सहाय्यक',
    heroTitle: 'प्रत्येक पिकाची काळजी, शेतापासून कापणीपर्यंत',
    heroText: 'लक्षण तपासणी, हवामानानुसार काळजी आणि दैनंदिन वाढ नोंद — तुमच्या भाषेत.',
    navCrops: 'पिके',
    navTracker: 'वाढ ट्रॅकर',
    navCheck: 'लक्षण तपासणी',
    navEstimator: 'अंदाजक',
    priorityCrops: 'प्रमुख पिके',
    soil: 'माती',
    temperature: 'तापमान',
    environment: 'वातावरण',
    needs: 'वाढीच्या गरजा',
    listen: 'ऐका',
    stop: 'थांबा',
    tracker: 'रोप वाढ ट्रॅकर',
    symptomCheck: 'पीक लक्षण व काळजी तपासणी',
    estimator: 'क्षेत्रावर आधारित इनपुट अंदाजक',
    demo: 'डेमो व्हिडिओ',
    uploadPhoto: 'फोटो अपलोड करा',
    addLog: 'दिवसाची नोंद जोडा',
    calculate: 'गणना करा',
    day: 'दिवस',
    stage: 'अवस्था',
    water: 'पाणी',
    spray: 'फवारणी',
    disclaimer:
      'फक्त सल्ला. कोणतेही रसायन वापरण्यापूर्वी स्थानिक कृषी विज्ञान केंद्राकडून खात्री करा.',
    selectCrop: 'पीक किंवा रोप निवडा',
  },
  ta: {
    tagline: 'ஸ்மார்ட் விவசாய உதவியாளர்',
    heroTitle: 'ஒவ்வொரு பயிருக்கும் பராமரிப்பு, வயலிலிருந்து அறுவடை வரை',
    heroText: 'அறிகுறி சோதனை, வானிலை சார்ந்த பராமரிப்பு, தினசரி வளர்ச்சி கண்காணிப்பு — உங்கள் மொழியில்.',
    navCrops: 'பயிர்கள்',
    navTracker: 'வளர்ச்சி கண்காணிப்பு',
    navCheck: 'அறிகுறி சோதனை',
    navEstimator: 'மதிப்பீடு',
    priorityCrops: 'முக்கிய பயிர்கள்',
    soil: 'மண்',
    temperature: 'வெப்பநிலை',
    environment: 'சூழல்',
    needs: 'வளர்ச்சி தேவைகள்',
    listen: 'கேளுங்கள்',
    stop: 'நிறுத்து',
    tracker: 'தாவர வளர்ச்சி கண்காணிப்பு',
    symptomCheck: 'பயிர் அறிகுறி & பராமரிப்பு சோதனை',
    estimator: 'பரப்பளவு அடிப்படை உள்ளீடு மதிப்பீடு',
    demo: 'டெமோ வீடியோ',
    uploadPhoto: 'புகைப்படம் பதிவேற்று',
    addLog: 'நாள் பதிவு சேர்',
    calculate: 'கணக்கிடு',
    day: 'நாள்',
    stage: 'நிலை',
    water: 'நீர்',
    spray: 'தெளிப்பு',
    disclaimer:
      'ஆலோசனை மட்டுமே. எந்த ரசாயனத்தையும் பயன்படுத்தும் முன் உள்ளூர் வேளாண் அறிவியல் மையத்தில் உறுதிப்படுத்தவும்.',
    selectCrop: 'பயிர் அல்லது தாவரத்தைத் தேர்ந்தெடுக்கவும்',
  },
  te: {
    tagline: 'స్మార్ట్ వ్యవసాయ సహాయకుడు',
    heroTitle: 'ప్రతి పంటకు సంరక్షణ, పొలం నుండి కోత వరకు',
    heroText: 'లక్షణ తనిఖీ, వాతావరణ ఆధారిత సంరక్షణ, రోజువారీ పెరుగుదల ట్రాకింగ్ — మీ భాషలో.',
    navCrops: 'పంటలు',
    navTracker: 'పెరుగుదల ట్రాకర్',
    navCheck: 'లక్షణ తనిఖీ',
    navEstimator: 'అంచనా',
    priorityCrops: 'ప్రధాన పంటలు',
    soil: 'నేల',
    temperature: 'ఉష్ణోగ్రత',
    environment: 'వాతావరణం',
    needs: 'పెరుగుదల అవసరాలు',
    listen: 'వినండి',
    stop: 'ఆపండి',
    tracker: 'మొక్క పెరుగుదల ట్రాకర్',
    symptomCheck: 'పంట లక్షణం & సంరక్షణ తనిఖీ',
    estimator: 'విస్తీర్ణ ఆధారిత ఇన్‌పుట్ అంచనా',
    demo: 'డెమో వీడియో',
    uploadPhoto: 'ఫోటో అప్‌లోడ్ చేయండి',
    addLog: 'రోజు లాగ్ జోడించండి',
    calculate: 'లెక్కించండి',
    day: 'రోజు',
    stage: 'దశ',
    water: 'నీరు',
    spray: 'పిచికారీ',
    disclaimer:
      'సలహా మాత్రమే. ఏదైనా రసాయనం వాడే ముందు స్థానిక కృషి విజ్ఞాన కేంద్రంతో నిర్ధారించుకోండి.',
    selectCrop: 'పంట లేదా మొక్కను ఎంచుకోండి',
  },
  gu: {
    tagline: 'સ્માર્ટ કૃષિ સહાયક',
    heroTitle: 'દરેક પાકની સંભાળ, ખેતરથી લણણી સુધી',
    heroText: 'લક્ષણ તપાસ, હવામાન આધારિત સંભાળ અને દૈનિક વૃદ્ધિ ટ્રેકિંગ — તમારી ભાષામાં.',
    navCrops: 'પાક',
    navTracker: 'વૃદ્ધિ ટ્રેકર',
    navCheck: 'લક્ષણ તપાસ',
    navEstimator: 'અંદાજ',
    priorityCrops: 'મુખ્ય પાક',
    soil: 'માટી',
    temperature: 'તાપમાન',
    environment: 'વાતાવરણ',
    needs: 'વૃદ્ધિની જરૂરિયાતો',
    listen: 'સાંભળો',
    stop: 'રોકો',
    tracker: 'છોડ વૃદ્ધિ ટ્રેકર',
    symptomCheck: 'પાક લક્ષણ અને સંભાળ તપાસ',
    estimator: 'વિસ્તાર આધારિત ઇનપુટ અંદાજ',
    demo: 'ડેમો વિડિયો',
    uploadPhoto: 'ફોટો અપલોડ કરો',
    addLog: 'દિવસની નોંધ ઉમેરો',
    calculate: 'ગણતરી કરો',
    day: 'દિવસ',
    stage: 'તબક્કો',
    water: 'પાણી',
    spray: 'છંટકાવ',
    disclaimer:
      'ફક્ત સલાહ. કોઈપણ રસાયણ વાપરતા પહેલાં સ્થાનિક કૃષિ વિજ્ઞાન કેન્દ્રથી ખાતરી કરો.',
    selectCrop: 'પાક અથવા છોડ પસંદ કરો',
  },
  pa: {
    tagline: 'ਸਮਾਰਟ ਖੇਤੀ ਸਹਾਇਕ',
    heroTitle: 'ਹਰ ਫ਼ਸਲ ਦੀ ਦੇਖਭਾਲ, ਖੇਤ ਤੋਂ ਵਾਢੀ ਤੱਕ',
    heroText: 'ਲੱਛਣ ਜਾਂਚ, ਮੌਸਮ ਅਨੁਸਾਰ ਦੇਖਭਾਲ ਅਤੇ ਰੋਜ਼ਾਨਾ ਵਾਧਾ ਟਰੈਕਿੰਗ — ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ।',
    navCrops: 'ਫ਼ਸਲਾਂ',
    navTracker: 'ਵਾਧਾ ਟਰੈਕਰ',
    navCheck: 'ਲੱਛਣ ਜਾਂਚ',
    navEstimator: 'ਅਨੁਮਾਨ',
    priorityCrops: 'ਮੁੱਖ ਫ਼ਸਲਾਂ',
    soil: 'ਮਿੱਟੀ',
    temperature: 'ਤਾਪਮਾਨ',
    environment: 'ਵਾਤਾਵਰਣ',
    needs: 'ਵਾਧੇ ਦੀਆਂ ਲੋੜਾਂ',
    listen: 'ਸੁਣੋ',
    stop: 'ਰੋਕੋ',
    tracker: 'ਪੌਦਾ ਵਾਧਾ ਟਰੈਕਰ',
    symptomCheck: 'ਫ਼ਸਲ ਲੱਛਣ ਅਤੇ ਦੇਖਭਾਲ ਜਾਂਚ',
    estimator: 'ਖੇਤਰ ਅਧਾਰਤ ਇਨਪੁਟ ਅਨੁਮਾਨ',
    demo: 'ਡੈਮੋ ਵੀਡੀਓ',
    uploadPhoto: 'ਫੋਟੋ ਅੱਪਲੋਡ ਕਰੋ',
    addLog: 'ਦਿਨ ਦਾ ਰਿਕਾਰਡ ਜੋੜੋ',
    calculate: 'ਗਿਣਤੀ ਕਰੋ',
    day: 'ਦਿਨ',
    stage: 'ਪੜਾਅ',
    water: 'ਪਾਣੀ',
    spray: 'ਛਿੜਕਾਅ',
    disclaimer:
      'ਸਿਰਫ਼ ਸਲਾਹ। ਕੋਈ ਵੀ ਰਸਾਇਣ ਵਰਤਣ ਤੋਂ ਪਹਿਲਾਂ ਸਥਾਨਕ ਕ੍ਰਿਸ਼ੀ ਵਿਗਿਆਨ ਕੇਂਦਰ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।',
    selectCrop: 'ਫ਼ਸਲ ਜਾਂ ਪੌਦਾ ਚੁਣੋ',
  },
  kn: {
    tagline: 'ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ',
    heroTitle: 'ಪ್ರತಿ ಬೆಳೆಗೆ ಆರೈಕೆ, ಹೊಲದಿಂದ ಕೊಯ್ಲಿನವರೆಗೆ',
    heroText: 'ಲಕ್ಷಣ ಪರಿಶೀಲನೆ, ಹವಾಮಾನ ಆಧಾರಿತ ಆರೈಕೆ ಮತ್ತು ದೈನಂದಿನ ಬೆಳವಣಿಗೆ ಟ್ರ್ಯಾಕಿಂಗ್ — ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ.',
    navCrops: 'ಬೆಳೆಗಳು',
    navTracker: 'ಬೆಳವಣಿಗೆ ಟ್ರ್ಯಾಕರ್',
    navCheck: 'ಲಕ್ಷಣ ಪರಿಶೀಲನೆ',
    navEstimator: 'ಅಂದಾಜು',
    priorityCrops: 'ಪ್ರಮುಖ ಬೆಳೆಗಳು',
    soil: 'ಮಣ್ಣು',
    temperature: 'ತಾಪಮಾನ',
    environment: 'ಪರಿಸರ',
    needs: 'ಬೆಳವಣಿಗೆ ಅಗತ್ಯಗಳು',
    listen: 'ಕೇಳಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    tracker: 'ಸಸ್ಯ ಬೆಳವಣಿಗೆ ಟ್ರ್ಯಾಕರ್',
    symptomCheck: 'ಬೆಳೆ ಲಕ್ಷಣ ಮತ್ತು ಆರೈಕೆ ಪರಿಶೀಲನೆ',
    estimator: 'ವಿಸ್ತೀರ್ಣ ಆಧಾರಿತ ಇನ್‌ಪುಟ್ ಅಂದಾಜು',
    demo: 'ಡೆಮೊ ವೀಡಿಯೊ',
    uploadPhoto: 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    addLog: 'ದಿನದ ದಾಖಲೆ ಸೇರಿಸಿ',
    calculate: 'ಲೆಕ್ಕ ಹಾಕಿ',
    day: 'ದಿನ',
    stage: 'ಹಂತ',
    water: 'ನೀರು',
    spray: 'ಸಿಂಪಡಣೆ',
    disclaimer:
      'ಸಲಹೆ ಮಾತ್ರ. ಯಾವುದೇ ರಾಸಾಯನಿಕ ಬಳಸುವ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರದಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    selectCrop: 'ಬೆಳೆ ಅಥವಾ ಸಸ್ಯ ಆಯ್ಕೆಮಾಡಿ',
  },
  or: {
    tagline: 'ସ୍ମାର୍ଟ କୃଷି ସହାୟକ',
    heroTitle: 'ପ୍ରତ୍ୟେକ ଫସଲର ଯତ୍ନ, କ୍ଷେତରୁ ଅମଳ ପର୍ଯ୍ୟନ୍ତ',
    heroText: 'ଲକ୍ଷଣ ଯାଞ୍ଚ, ପାଣିପାଗ ଅନୁଯାୟୀ ଯତ୍ନ ଏବଂ ଦୈନିକ ବୃଦ୍ଧି ଟ୍ରାକିଂ — ଆପଣଙ୍କ ଭାଷାରେ।',
    navCrops: 'ଫସଲ',
    navTracker: 'ବୃଦ୍ଧି ଟ୍ରାକର',
    navCheck: 'ଲକ୍ଷଣ ଯାଞ୍ଚ',
    navEstimator: 'ଆକଳନ',
    priorityCrops: 'ମୁଖ୍ୟ ଫସଲ',
    soil: 'ମାଟି',
    temperature: 'ତାପମାତ୍ରା',
    environment: 'ପରିବେଶ',
    needs: 'ବୃଦ୍ଧି ଆବଶ୍ୟକତା',
    listen: 'ଶୁଣନ୍ତୁ',
    stop: 'ବନ୍ଦ କରନ୍ତୁ',
    tracker: 'ଚାରା ବୃଦ୍ଧି ଟ୍ରାକର',
    symptomCheck: 'ଫସଲ ଲକ୍ଷଣ ଓ ଯତ୍ନ ଯାଞ୍ଚ',
    estimator: 'ଜମି ଆଧାରିତ ଇନପୁଟ ଆକଳନ',
    demo: 'ଡେମୋ ଭିଡିଓ',
    uploadPhoto: 'ଫଟୋ ଅପଲୋଡ କରନ୍ତୁ',
    addLog: 'ଦିନର ଲଗ ଯୋଡନ୍ତୁ',
    calculate: 'ହିସାବ କରନ୍ତୁ',
    day: 'ଦିନ',
    stage: 'ପର୍ଯ୍ୟାୟ',
    water: 'ପାଣି',
    spray: 'ସ୍ପ୍ରେ',
    disclaimer:
      'କେବଳ ପରାମର୍ଶ। କୌଣସି ରାସାୟନିକ ପ୍ରୟୋଗ ପୂର୍ବରୁ ସ୍ଥାନୀୟ କୃଷି ବିଜ୍ଞାନ କେନ୍ଦ୍ରରେ ନିଶ୍ଚିତ କରନ୍ତୁ।',
    selectCrop: 'ଫସଲ ବା ଗଛ ବାଛନ୍ତୁ',
  },
  ml: {
    tagline: 'സ്മാർട്ട് കൃഷി സഹായി',
    heroTitle: 'ഓരോ വിളയ്ക്കും പരിചരണം, വയലിൽ നിന്ന് വിളവെടുപ്പ് വരെ',
    heroText: 'ലക്ഷണ പരിശോധന, കാലാവസ്ഥ അടിസ്ഥാന പരിചരണം, ദൈനംദിന വളർച്ച ട്രാക്കിംഗ് — നിങ്ങളുടെ ഭാഷയിൽ.',
    navCrops: 'വിളകൾ',
    navTracker: 'വളർച്ച ട്രാക്കർ',
    navCheck: 'ലക്ഷണ പരിശോധന',
    navEstimator: 'കണക്ക്',
    priorityCrops: 'പ്രധാന വിളകൾ',
    soil: 'മണ്ണ്',
    temperature: 'താപനില',
    environment: 'പരിസ്ഥിതി',
    needs: 'വളർച്ച ആവശ്യങ്ങൾ',
    listen: 'കേൾക്കുക',
    stop: 'നിർത്തുക',
    tracker: 'ചെടി വളർച്ച ട്രാക്കർ',
    symptomCheck: 'വിള ലക്ഷണ & പരിചരണ പരിശോധന',
    estimator: 'വിസ്തൃതി അടിസ്ഥാന ഇൻപുട്ട് കണക്ക്',
    demo: 'ഡെമോ വീഡിയോ',
    uploadPhoto: 'ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക',
    addLog: 'ദിവസ രേഖ ചേർക്കുക',
    calculate: 'കണക്കാക്കുക',
    day: 'ദിവസം',
    stage: 'ഘട്ടം',
    water: 'വെള്ളം',
    spray: 'സ്പ്രേ',
    disclaimer:
      'ഉപദേശം മാത്രം. ഏതെങ്കിലും രാസവസ്തു ഉപയോഗിക്കുന്നതിന് മുമ്പ് പ്രാദേശിക കൃഷി വിജ്ഞാൻ കേന്ദ്രവുമായി ഉറപ്പാക്കുക.',
    selectCrop: 'വിളയോ ചെടിയോ തിരഞ്ഞെടുക്കുക',
  },
  as: {
    tagline: 'স্মাৰ্ট কৃষি সহায়ক',
    heroTitle: 'প্ৰতিটো শস্যৰ যত্ন, পথাৰৰ পৰা চপোৱালৈকে',
    heroText: 'লক্ষণ পৰীক্ষা, বতৰ অনুসৰি যত্ন আৰু দৈনিক বৃদ্ধি ট্ৰেকিং — আপোনাৰ ভাষাত।',
    navCrops: 'শস্য',
    navTracker: 'বৃদ্ধি ট্ৰেকাৰ',
    navCheck: 'লক্ষণ পৰীক্ষা',
    navEstimator: 'হিচাপ',
    priorityCrops: 'মুখ্য শস্য',
    soil: 'মাটি',
    temperature: 'উষ্ণতা',
    environment: 'পৰিৱেশ',
    needs: 'বৃদ্ধিৰ প্ৰয়োজন',
    listen: 'শুনক',
    stop: 'ৰখাওক',
    tracker: 'গছ বৃদ্ধি ট্ৰেকাৰ',
    symptomCheck: 'শস্যৰ লক্ষণ আৰু যত্ন পৰীক্ষা',
    estimator: 'মাটি ভিত্তিক ইনপুট হিচাপ',
    demo: 'ডেমো ভিডিঅ\'',
    uploadPhoto: 'ফটো আপলোড কৰক',
    addLog: 'দিনৰ লগ যোগ কৰক',
    calculate: 'হিচাপ কৰক',
    day: 'দিন',
    stage: 'পৰ্যায়',
    water: 'পানী',
    spray: 'স্প্ৰে',
    disclaimer:
      'কেৱল পৰামৰ্শ। কোনো ৰাসায়নিক প্ৰয়োগৰ আগতে স্থানীয় কৃষি বিজ্ঞান কেন্দ্ৰত নিশ্চিত কৰক।',
    selectCrop: 'শস্য বা গছ বাছক',
  },
}

export function getLanguageMeta(lang?: string): LanguageMeta {
  return LANGUAGES.find((item) => item.code === lang) ?? LANGUAGES[0]
}

export function getTranslations(lang?: string): Dictionary {
  const meta = getLanguageMeta(lang)
  return T[meta.code] ?? T.en
}