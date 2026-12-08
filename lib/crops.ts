export type CauseType = 'weather' | 'humidity' | 'water' | 'pests' | 'nutrients' | 'pathogen'

export type LocalizedString = {
  en: string
  hi: string
}

export const CAUSE_LABELS: Record<CauseType, LocalizedString> = {
  weather: { en: 'Weather', hi: 'मौसम' },
  humidity: { en: 'Humidity', hi: 'नमी' },
  water: { en: 'Overwatering', hi: 'अधिक सिंचाई' },
  pests: { en: 'Pests', hi: 'कीट' },
  nutrients: { en: 'Nutrients', hi: 'पोषक तत्व' },
  pathogen: { en: 'Pathogen', hi: 'रोगजनक' },
}

export type CropDisease = {
  name: LocalizedString
  causeTypes: CauseType[]
  cause: LocalizedString
  symptoms: LocalizedString
  care: {
    en: string[]
    hi: string[]
  }
}

export type Crop = {
  id: string
  name: string
  hindi: string
  priority?: boolean
  image?: string
  soil: LocalizedString
  temperature: LocalizedString
  environment: LocalizedString
  cycle: LocalizedString
  needs: LocalizedString
  waterMmPerDay: number
  durationDays: number
  diseases: CropDisease[]
}

export type ResolvedCropDisease = {
  name: string
  causeTypes: CauseType[]
  cause: string
  symptoms: string
  care: string[]
}

export type ResolvedCrop = {
  id: string
  name: string
  hindi: string
  priority?: boolean
  image?: string
  soil: string
  temperature: string
  environment: string
  cycle: string
  needs: string
  waterMmPerDay: number
  durationDays: number
  diseases: ResolvedCropDisease[]
}

export const CROPS: Crop[] = [
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    hindi: 'फूलगोभी',
    priority: true,
    image: '/crops/cauliflower.png',
    soil: {
      en: 'Well-drained loamy or sandy loam, pH 6.0–7.0, rich in organic matter',
      hi: 'अच्छी जल-निकासी वाली दोमट या बलुई दोमट मिट्टी, pH 6.0–7.0, जैविक पदार्थ से भरपूर',
    },
    temperature: {
      en: '15–22 °C (cool season)',
      hi: '15–22 °C (ठंडा मौसम)',
    },
    environment: {
      en: 'Cool, moist climate; full sun 6+ hours; avoid heat during curd formation',
      hi: 'ठंडी और नम जलवायु; 6+ घंटे पूरी धूप; फूल (कर्ड) बनते समय तेज़ गर्मी से बचाएं',
    },
    cycle: {
      en: '90–120 days · nursery 4–5 wks → transplant → curd at 60–90 days',
      hi: '90–120 दिन · नर्सरी 4–5 हफ्ते → रोपाई → 60–90 दिन में फूल बनना',
    },
    needs: {
      en: 'Regular light irrigation, nitrogen in split doses, boron and molybdenum micronutrients',
      hi: 'नियमित हल्की सिंचाई, नाइट्रोजन की किस्तों में खुराक, बोरॉन और मोलिब्डेनम सूक्ष्म पोषक तत्व',
    },
    waterMmPerDay: 4,
    durationDays: 100,
    diseases: [
      {
        name: { en: 'Black rot', hi: 'ब्लैक रॉट (काला सड़न रोग)' },
        causeTypes: ['pathogen', 'humidity', 'weather'],
        cause: {
          en: 'Xanthomonas bacteria spread through infected seed, rain splash, and warm humid weather (25–30 °C).',
          hi: 'ज़ैंथोमोनस बैक्टीरिया संक्रमित बीज, बारिश की छींटों और गर्म-नम मौसम (25–30 °C) में फैलता है।',
        },
        symptoms: {
          en: 'V-shaped yellow lesions from leaf edges with blackened veins.',
          hi: 'पत्ती के किनारों से V-आकार के पीले धब्बे और नसों का काला पड़ना।',
        },
        care: {
          en: [
            'Use certified or hot-water treated seed',
            'Remove infected leaves, rotate with non-cabbage crops for 2–3 years',
            'Avoid overhead irrigation',
          ],
          hi: [
            'प्रमाणित या गर्म पानी से उपचारित बीज का उपयोग करें',
            'संक्रमित पत्तियां हटाएं और 2–3 साल तक गोभी परिवार की फसल न उगाएं',
            'ऊपर से छिड़काव वाली सिंचाई से बचें',
          ],
        },
      },
      {
        name: { en: 'Whiptail / Browning', hi: 'व्हिपटेल / ब्राउनिंग (पत्ती सिकुड़न / भूरापन)' },
        causeTypes: ['nutrients'],
        cause: {
          en: 'Molybdenum (whiptail) or boron (browning) deficiency, worse in acidic soil.',
          hi: 'मोलिब्डेनम (व्हिपटेल) या बोरॉन (ब्राउनिंग) की कमी, जो अम्लीय मिट्टी में अधिक बढ़ती है।',
        },
        symptoms: {
          en: 'Narrow strap-like leaves; brown, water-soaked curd patches.',
          hi: 'पत्तियां संकरी और पट्टी जैसी होना; फूल पर भूरे, पानी भरे धब्बे पड़ना।',
        },
        care: {
          en: [
            'Lime acidic soil to pH 6.5',
            'Apply borax or sodium molybdate as advised by KVK',
          ],
          hi: [
            'अम्लीय मिट्टी में चूना डालकर pH 6.5 के आसपास लाएं',
            'KVK की सलाह के अनुसार बोरेक्स या सोडियम मोलिब्डेट डालें',
          ],
        },
      },
      {
        name: { en: 'Diamondback moth', hi: 'डायमंडबैक मॉथ (हीरक पीठ सुंडी)' },
        causeTypes: ['pests', 'weather'],
        cause: {
          en: 'Moth larvae multiply rapidly in dry, warm spells.',
          hi: 'सूखे और गर्म मौसम में सुंडियां तेजी से बढ़ती हैं।',
        },
        symptoms: {
          en: 'Small holes and window-pane feeding on leaves.',
          hi: 'पत्तियों में छोटे छेद और पतली पारदर्शी झिल्ली दिखना।',
        },
        care: {
          en: [
            'Install pheromone traps',
            'Spray neem oil (5 ml/L) in the evening',
            'Grow mustard as a trap crop',
          ],
          hi: [
            'फेरोमोन ट्रैप लगाएं',
            'शाम के समय नीम तेल (5 मिली/लीटर) का छिड़काव करें',
            'आकर्षक फसल (ट्रैप क्रॉप) के रूप में सरसों लगाएं',
          ],
        },
      },
    ],
  },
  {
    id: 'potato',
    name: 'Potato',
    hindi: 'आलू',
    priority: true,
    image: '/crops/potato.png',
    soil: {
      en: 'Loose, friable sandy loam, pH 5.2–6.5, deep and well-drained',
      hi: 'भुरभुरी बलुई दोमट मिट्टी, pH 5.2–6.5, गहरी और अच्छी जल-निकासी वाली',
    },
    temperature: {
      en: '15–20 °C for tuber formation',
      hi: 'कंद (आलू) बनने के लिए 15–20 °C',
    },
    environment: {
      en: 'Cool nights, short winter days; protect from frost and waterlogging',
      hi: 'ठंडी रातें, छोटे सर्दियों के दिन; पाले और जलभराव से बचाएं',
    },
    cycle: {
      en: '90–120 days · sprouting → stolon (30 d) → tuber bulking (50–80 d) → maturity',
      hi: '90–120 दिन · अंकुरण → स्टोलन (30 दिन) → कंद बढ़ना (50–80 दिन) → पकना',
    },
    needs: {
      en: 'Earthing-up at 25–30 days, potassium-rich feeding, irrigation at critical stolon stage',
      hi: '25–30 दिन पर मिट्टी चढ़ाना, पोटाशयुक्त खाद, स्टोलन अवस्था में समय पर सिंचाई',
    },
    waterMmPerDay: 4.5,
    durationDays: 110,
    diseases: [
      {
        name: { en: 'Late blight', hi: 'लेट ब्लाइट (पछेती झुलसा)' },
        causeTypes: ['pathogen', 'humidity', 'weather'],
        cause: {
          en: 'Phytophthora infestans thrives in cool (10–20 °C), foggy, humid weather with leaf wetness over 10 hours.',
          hi: 'फाइटोफ्थोरा इन्फेस्टन्स ठंडे (10–20 °C), कोहरे और अधिक नमी वाले मौसम में 10 घंटे से ज्यादा पत्ती गीली रहने पर पनपता है।',
        },
        symptoms: {
          en: 'Dark water-soaked patches, white fungal growth under leaves, rotting tubers.',
          hi: 'गहरे पानी भरे धब्बे, पत्तियों के नीचे सफेद फफूंद, और कंदों का सड़ना।',
        },
        care: {
          en: [
            'Remove and bury infected plants',
            'Avoid evening irrigation',
            'Use a preventive fungicide as advised before foggy spells',
          ],
          hi: [
            'संक्रमित पौधे निकालकर गहरा दबा दें',
            'शाम के समय सिंचाई न करें',
            'कोहरे से पहले सलाह अनुसार बचाव फफूंदनाशी का प्रयोग करें',
          ],
        },
      },
      {
        name: { en: 'Early blight', hi: 'अर्ली ब्लाइट (अगेती झुलसा)' },
        causeTypes: ['pathogen', 'nutrients'],
        cause: {
          en: 'Alternaria fungus, worse on nutrient-stressed older leaves in warm days.',
          hi: 'अल्टरनेरिया फफूंद, गर्म दिनों में पोषक तत्वों की कमी वाली पुरानी पत्तियों पर अधिक होता है।',
        },
        symptoms: {
          en: 'Brown spots with concentric rings (target spots) on lower leaves.',
          hi: 'निचली पत्तियों पर छल्लेदार (टारगेट जैसे) भूरे धब्बे।',
        },
        care: {
          en: [
            'Balanced NPK feeding',
            'Remove lower infected leaves',
            'Crop rotation',
          ],
          hi: [
            'संतुलित NPK खाद दें',
            'संक्रमित निचली पत्तियां हटाएं',
            'फसल चक्र अपनाएं',
          ],
        },
      },
      {
        name: { en: 'Tuber rot', hi: 'कंद सड़न (ट्यूबर रॉट)' },
        causeTypes: ['water', 'pathogen'],
        cause: {
          en: 'Waterlogging and poor drainage let soft-rot bacteria enter tubers.',
          hi: 'जलभराव और खराब जल-निकासी से सड़न वाले बैक्टीरिया कंदों में प्रवेश करते हैं।',
        },
        symptoms: {
          en: 'Wilting plants, soft foul-smelling tubers.',
          hi: 'पौधों का मुरझाना, कंदों का नरम होकर बदबू देना।',
        },
        care: {
          en: [
            'Make raised ridges',
            'Stop irrigation 10 days before harvest',
          ],
          hi: [
            'ऊंची मेड़/नाली बनाएं',
            'खुदाई से 10 दिन पहले सिंचाई बंद कर दें',
          ],
        },
      },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    hindi: 'धान',
    priority: true,
    image: '/crops/rice.png',
    soil: {
      en: 'Clay or clay loam that holds water, pH 5.5–7.0',
      hi: 'चिकनी या मटियार दोमट मिट्टी जो पानी रोक सके, pH 5.5–7.0',
    },
    temperature: {
      en: '20–35 °C, warm and humid',
      hi: '20–35 °C, गर्म और नम',
    },
    environment: {
      en: 'High humidity, standing water 2–5 cm during tillering, 100+ cm rainfall',
      hi: 'अधिक नमी, कल्ले निकलते समय 2–5 सेमी खड़ा पानी, 100+ सेमी वर्षा',
    },
    cycle: {
      en: '110–150 days · nursery 25 d → tillering → panicle initiation → grain filling',
      hi: '110–150 दिन · नर्सरी 25 दिन → कल्ले निकलना → बाली बनना → दाना भरना',
    },
    needs: {
      en: 'Puddled field, nitrogen at transplant/tillering/panicle stages, weed control early',
      hi: 'कद्दू किया खेत, रोपाई/कल्ले/बाली अवस्था में नाइट्रोजन, शुरुआती समय में खरपतवार नियंत्रण',
    },
    waterMmPerDay: 8,
    durationDays: 120,
    diseases: [
      {
        name: { en: 'Rice blast', hi: 'धान का ब्लास्ट (झोंका रोग)' },
        causeTypes: ['pathogen', 'humidity', 'nutrients'],
        cause: {
          en: 'Magnaporthe fungus favoured by high humidity, night dew, and excess nitrogen.',
          hi: 'मैग्नापोर्थ फफूंद अधिक नमी, रात की ओस और अधिक नाइट्रोजन में तेजी से फैलता है।',
        },
        symptoms: {
          en: 'Spindle / diamond-shaped grey spots with brown edges; neck rot of panicles.',
          hi: 'भूरे किनारों वाले धूसर/हीरे जैसे धब्बे; बाली की गर्दन सड़ना।',
        },
        care: {
          en: [
            'Split nitrogen doses, avoid excess urea',
            'Use resistant varieties',
            'Consult KVK for approved fungicide',
          ],
          hi: [
            'नाइट्रोजन किस्तों में दें, अधिक यूरिया से बचें',
            'रोगरोधी किस्में लगाएं',
            'अनुमोदित फफूंदनाशी के लिए KVK से संपर्क करें',
          ],
        },
      },
      {
        name: { en: 'Bacterial leaf blight', hi: 'जीवाणु झुलसा (बैक्टीरियल लीफ ब्लाइट)' },
        causeTypes: ['pathogen', 'weather', 'water'],
        cause: {
          en: 'Xanthomonas bacteria spread by storms, flood water, and wounded leaves.',
          hi: 'ज़ैंथोमोनस बैक्टीरिया आंधी, बाढ़ के पानी और कटी-फटी पत्तियों से फैलता है।',
        },
        symptoms: {
          en: 'Yellow-to-white drying from leaf tips and margins.',
          hi: 'पत्ती की नोक और किनारों से पीला होकर सफेद सूखना।',
        },
        care: {
          en: [
            'Drain field briefly',
            'Avoid excess nitrogen',
            'Remove weeds that host bacteria',
          ],
          hi: [
            'खेत से कुछ समय के लिए अतिरिक्त पानी निकाल दें',
            'अधिक नाइट्रोजन न डालें',
            'मेड़ और खेत के खरपतवार हटाएं',
          ],
        },
      },
      {
        name: { en: 'Brown planthopper', hi: 'भूरा फुदका (ब्राउन प्लांटहॉपर / BPH)' },
        causeTypes: ['pests', 'humidity'],
        cause: {
          en: 'Insects multiply in dense, humid, high-nitrogen fields.',
          hi: 'घने, नम और अधिक नाइट्रोजन वाले खेतों में कीट तेजी से पनपते हैं।',
        },
        symptoms: {
          en: 'Circular yellow-dried patches ("hopper burn").',
          hi: 'गोल पीले-सूखे चकत्ते ("हॉपर बर्न")।',
        },
        care: {
          en: [
            'Leave alleyways every 2 m',
            'Alternate wetting and drying',
            'Avoid unnecessary pesticide sprays that kill natural enemies',
          ],
          hi: [
            'हर 2 मीटर पर खाली रास्ता/गली छोड़ें',
            'खेत को बारी-बारी से गीला और सूखा रखें',
            'मित्र कीटों को नुकसान पहुंचाने वाले अनावश्यक कीटनाशक छिड़काव से बचें',
          ],
        },
      },
    ],
  },
  {
    id: 'wheat',
    name: 'Wheat',
    hindi: 'गेहूं',
    priority: true,
    image: '/crops/wheat.png',
    soil: {
      en: 'Well-drained loam or clay loam, pH 6.0–7.5',
      hi: 'अच्छी जल-निकासी वाली दोमट या मटियार दोमट मिट्टी, pH 6.0–7.5',
    },
    temperature: {
      en: '10–25 °C; cool at sowing, warm and dry at ripening',
      hi: '10–25 °C; बुवाई में ठंडा, पकते समय गर्म और सूखा',
    },
    environment: {
      en: 'Rabi season, moderate sunlight, low humidity at grain filling',
      hi: 'रबी मौसम, मध्यम धूप, दाना भरते समय कम नमी',
    },
    cycle: {
      en: '110–130 days · CRI (21 d) → tillering → jointing → heading → grain filling',
      hi: '110–130 दिन · CRI (21 दिन) → कल्ले निकलना → गांठ बनना → बाली आना → दाना भरना',
    },
    needs: {
      en: 'Irrigation at crown-root initiation (~21 days), tillering, flowering, and grain filling',
      hi: 'ताज जड़ (CRI ~21 दिन), कल्ले निकलने, फूल आने और दाना भरने पर सिंचाई',
    },
    waterMmPerDay: 4,
    durationDays: 120,
    diseases: [
      {
        name: { en: 'Yellow (stripe) rust', hi: 'पीला रतुआ (स्ट्राइप रस्ट)' },
        causeTypes: ['pathogen', 'weather', 'humidity'],
        cause: {
          en: 'Puccinia fungus spread by wind in cool (10–15 °C), humid weather with dew.',
          hi: 'पक्सिनिया फफूंद ठंडे (10–15 °C), नमी और ओस वाले मौसम में हवा से फैलता है।',
        },
        symptoms: {
          en: 'Yellow powdery stripes along leaf veins.',
          hi: 'पत्तियों की नसों के साथ पीली पाउडर जैसी धारियां।',
        },
        care: {
          en: [
            'Grow resistant varieties',
            'Report early patches to KVK',
            'Approved fungicide at first sign',
          ],
          hi: [
            'रोगरोधी किस्में उगाएं',
            'शुरुआती लक्षण दिखने पर KVK को सूचना दें',
            'शुरुआत में ही अनुमोदित फफूंदनाशी का उपयोग करें',
          ],
        },
      },
      {
        name: { en: 'Loose smut', hi: 'अनावृत कंडुआ (लूज स्मट)' },
        causeTypes: ['pathogen'],
        cause: {
          en: 'Fungus carried inside infected seed.',
          hi: 'संक्रमित बीज के अंदर मौजूद फफूंद से होता है।',
        },
        symptoms: {
          en: 'Black powdery ears in place of grain.',
          hi: 'दाने की जगह काली पाउडर जैसी बालियां।',
        },
        care: {
          en: [
            'Treat seed before sowing',
            'Pull out smutted ears in a bag before spores spread',
          ],
          hi: [
            'बुवाई से पहले बीज उपचार करें',
            'बीजाणु फैलने से पहले रोगग्रस्त बालियों को थैली में डालकर काटें',
          ],
        },
      },
      {
        name: { en: 'Aphids', hi: 'माहू / चेपा (एफिड्स)' },
        causeTypes: ['pests', 'weather'],
        cause: {
          en: 'Populations rise in cloudy, mild late-winter weather.',
          hi: 'बादल छाए और हल्के ठंडे मौसम में इनकी संख्या बढ़ती है।',
        },
        symptoms: {
          en: 'Sticky honeydew, curled leaves, small green insects on ears.',
          hi: 'चिपचिपा पदार्थ, मुड़ी पत्तियां, बालियों पर छोटे हरे कीट।',
        },
        care: {
          en: [
            'Encourage ladybird beetles',
            'Neem oil spray if threshold crossed',
          ],
          hi: [
            'लेडीबर्ड बीटल जैसे मित्र कीटों को बढ़ावा दें',
            'प्रकोप बढ़ने पर नीम तेल का छिड़काव करें',
          ],
        },
      },
    ],
  },
  {
    id: 'tomato',
    name: 'Tomato',
    hindi: 'टमाटर',
    soil: {
      en: 'Well-drained sandy loam, pH 6.0–7.0',
      hi: 'अच्छी जल-निकासी वाली बलुई दोमट मिट्टी, pH 6.0–7.0',
    },
    temperature: {
      en: '20–27 °C',
      hi: '20–27 °C',
    },
    environment: {
      en: 'Warm, sunny, moderate humidity; staking recommended',
      hi: 'गर्म, धूप वाला, मध्यम नमी; सहारा (स्टेकिंग) देना लाभदायक',
    },
    cycle: {
      en: '90–120 days · nursery 4 wks → flowering (45 d) → fruiting',
      hi: '90–120 दिन · नर्सरी 4 हफ्ते → फूल आना (45 दिन) → फल बनना',
    },
    needs: {
      en: 'Consistent watering, calcium to avoid blossom-end rot, pruning of suckers',
      hi: 'नियमित सिंचाई, ब्लॉसम-एंड रॉट से बचाव के लिए कैल्शियम, अनावश्यक शाखाओं की छंटाई',
    },
    waterMmPerDay: 5,
    durationDays: 90,
    diseases: [
      {
        name: { en: 'Leaf curl virus', hi: 'पत्ती मरोड़ विषाणु (लीफ कर्ल वायरस)' },
        causeTypes: ['pests', 'pathogen'],
        cause: {
          en: 'Virus transmitted by whiteflies in warm, dry weather.',
          hi: 'गर्म और सूखे मौसम में सफेद मक्खी द्वारा फैलने वाला वायरस।',
        },
        symptoms: {
          en: 'Upward curling, small puckered leaves, stunted plants.',
          hi: 'पत्तियों का ऊपर की ओर मुड़ना, सिकुड़ना, पौधे का बौना रहना।',
        },
        care: {
          en: [
            'Yellow sticky traps',
            'Remove infected plants early',
            'Use net-covered nursery',
          ],
          hi: [
            'पीले चिपचिपे ट्रैप (येलो स्टिकी ट्रैप) लगाएं',
            'संक्रमित पौधे शुरुआत में ही उखाड़ दें',
            'जालीदार (नेट) नर्सरी का उपयोग करें',
          ],
        },
      },
      {
        name: { en: 'Blossom-end rot', hi: 'ब्लॉसम-एंड रॉट (फल का निचला सड़न)' },
        causeTypes: ['nutrients', 'water'],
        cause: {
          en: 'Calcium shortage in fruit caused by irregular watering.',
          hi: 'अनियमित सिंचाई के कारण फल में कैल्शियम की कमी।',
        },
        symptoms: {
          en: 'Dark sunken patch at the bottom of fruits.',
          hi: 'फल के निचले सिरे पर गहरा धंसा हुआ काला-भूरा धब्बा।',
        },
        care: {
          en: [
            'Water evenly',
            'Mulch the soil',
            'Add lime or gypsum if soil is low in calcium',
          ],
          hi: [
            'समान अंतराल पर सिंचाई करें',
            'मिट्टी की पलवार (मल्चिंग) करें',
            'मिट्टी में कैल्शियम कम हो तो चूना या जिप्सम मिलाएं',
          ],
        },
      },
    ],
  },
  {
    id: 'maize',
    name: 'Maize',
    hindi: 'मक्का',
    soil: {
      en: 'Deep, fertile loam, pH 5.8–7.0',
      hi: 'गहरी, उपजाऊ दोमट मिट्टी, pH 5.8–7.0',
    },
    temperature: {
      en: '21–30 °C',
      hi: '21–30 °C',
    },
    environment: {
      en: 'Warm season, full sun, good drainage',
      hi: 'गर्म मौसम, पूरी धूप, अच्छी जल-निकासी',
    },
    cycle: {
      en: '90–110 days · knee-high (30 d) → tasseling (55 d) → silking → grain fill',
      hi: '90–110 दिन · घुटने तक ऊंचाई (30 दिन) → टेसलिंग (55 दिन) → सिल्किंग → दाना भरना',
    },
    needs: {
      en: 'Nitrogen at knee-high stage, irrigation at tasseling and silking',
      hi: 'घुटने की ऊंचाई पर नाइट्रोजन, टेसलिंग और सिल्किंग अवस्था में सिंचाई',
    },
    waterMmPerDay: 5.5,
    durationDays: 100,
    diseases: [
      {
        name: { en: 'Fall armyworm', hi: 'फॉल आर्मीवर्म (फौजी कीट / सुंडी)' },
        causeTypes: ['pests', 'weather'],
        cause: {
          en: 'Moth larvae spread fast in warm humid monsoon conditions.',
          hi: 'गर्म और नम मानसून की स्थिति में सुंडियां तेजी से फैलती हैं।',
        },
        symptoms: {
          en: 'Ragged holes, sawdust-like frass in the whorl.',
          hi: 'कटे-फटे छेद, पत्तियों के चोंगे/गर्भ में बुरादे जैसा मल।',
        },
        care: {
          en: [
            'Put sand + lime in whorls',
            'Pheromone traps',
            'Neem-based spray early',
          ],
          hi: [
            'चोंगे में रेत + चूना डालें',
            'फेरोमोन ट्रैप लगाएं',
            'शुरुआत में नीम आधारित स्प्रे करें',
          ],
        },
      },
    ],
  },
  {
    id: 'onion',
    name: 'Onion',
    hindi: 'प्याज',
    soil: {
      en: 'Friable sandy loam, pH 6.0–7.0',
      hi: 'भुरभुरी बलुई दोमट मिट्टी, pH 6.0–7.0',
    },
    temperature: {
      en: '13–24 °C (bulbing needs warmer, longer days)',
      hi: '13–24 °C (गांठ/कंद बनने के लिए थोड़े गर्म और लंबे दिन)',
    },
    environment: {
      en: 'Mild climate without extreme cold or heavy rain',
      hi: 'सौम्य जलवायु; अत्यधिक ठंड या भारी बारिश से बचाव',
    },
    cycle: {
      en: '120–150 days · nursery 6–7 wks → leaf growth → bulbing → neck fall',
      hi: '120–150 दिन · नर्सरी 6–7 हफ्ते → पत्ती बढ़ना → कंद बनना → गर्दन गिरना',
    },
    needs: {
      en: 'Shallow, frequent irrigation; stop watering 10–15 days before harvest',
      hi: 'हल्की और नियमित सिंचाई; खुदाई से 10–15 दिन पहले पानी बंद करें',
    },
    waterMmPerDay: 3.5,
    durationDays: 120,
    diseases: [
      {
        name: { en: 'Purple blotch', hi: 'पर्पल ब्लॉच (बैंगनी धब्बा रोग)' },
        causeTypes: ['pathogen', 'humidity'],
        cause: {
          en: 'Alternaria fungus in humid weather with long leaf wetness.',
          hi: 'अधिक नमी और लंबे समय तक पत्तियां गीली रहने पर अल्टरनेरिया फफूंद से होता है।',
        },
        symptoms: {
          en: 'Purple spots with yellow halo on leaves.',
          hi: 'पत्तियों पर पीले घेरे वाले बैंगनी धब्बे।',
        },
        care: {
          en: [
            'Wider spacing',
            'Avoid overhead irrigation',
            'Approved fungicide via KVK',
          ],
          hi: [
            'पौधों के बीच उचित दूरी रखें',
            'ऊपर से सिंचाई न करें',
            'KVK के माध्यम से अनुमोदित फफूंदनाशी का प्रयोग करें',
          ],
        },
      },
    ],
  },
  {
    id: 'mustard',
    name: 'Mustard',
    hindi: 'सरसों',
    soil: {
      en: 'Sandy loam to loam, pH 6.0–7.5',
      hi: 'बलुई दोमट से दोमट मिट्टी, pH 6.0–7.5',
    },
    temperature: {
      en: '10–25 °C',
      hi: '10–25 °C',
    },
    environment: {
      en: 'Cool, dry Rabi season; tolerates low rainfall',
      hi: 'ठंडा और सूखा रबी मौसम; कम वर्षा भी सहन कर लेती है',
    },
    cycle: {
      en: '110–140 days · rosette → flowering (45 d) → pod filling',
      hi: '110–140 दिन · रोसेट अवस्था → फूल आना (45 दिन) → फली/दाना भरना',
    },
    needs: {
      en: 'Sulphur application, 1–2 irrigations at flowering and pod filling',
      hi: 'गंधक (सल्फर) का प्रयोग, फूल और फली भरते समय 1–2 सिंचाई',
    },
    waterMmPerDay: 3,
    durationDays: 110,
    diseases: [
      {
        name: { en: 'Mustard aphid', hi: 'सरसों का माहू / चेपा' },
        causeTypes: ['pests', 'weather'],
        cause: {
          en: 'Aphids surge in cloudy, cool weather around flowering.',
          hi: 'फूल आते समय बादल और ठंडे मौसम में माहू तेजी से बढ़ते हैं।',
        },
        symptoms: {
          en: 'Colonies on flower stalks, curled leaves, poor pods.',
          hi: 'फूलों की डंडियों पर झुंड, मुड़ी पत्तियां, फलियां कमजोर बनना।',
        },
        care: {
          en: [
            'Timely sowing (October)',
            'Neem spray',
            'Remove heavily infested twigs',
          ],
          hi: [
            'समय पर बुवाई (अक्टूबर)',
            'नीम का छिड़काव',
            'अधिक ग्रस्त टहनियां हटा दें',
          ],
        },
      },
    ],
  },
]

export const CUSTOM_CROP_ID = 'custom'

export const GENERIC_CROP: Omit<Crop, 'id' | 'name' | 'hindi'> = {
  soil: {
    en: 'Well-drained soil with good organic matter, pH 6.0–7.0 suits most plants',
    hi: 'अच्छी जल-निकासी और जैविक पदार्थ वाली मिट्टी, pH 6.0–7.0 अधिकांश पौधों के लिए उपयुक्त',
  },
  temperature: {
    en: '18–30 °C for most vegetables and field crops',
    hi: 'अधिकांश सब्जियों और फसलों के लिए 18–30 °C',
  },
  environment: {
    en: 'Adequate sunlight (4–8 hours), airflow, and drainage',
    hi: 'पर्याप्त धूप (4–8 घंटे), हवा का संचार और जल-निकासी',
  },
  cycle: {
    en: 'Typically 60–150 days · establishment → vegetative → flowering → harvest',
    hi: 'आमतौर पर 60–150 दिन · जमाव/स्थापना → वानस्पतिक बढ़वार → फूल → कटाई',
  },
  needs: {
    en: 'Water when topsoil is dry, compost or balanced NPK, remove weeds regularly',
    hi: 'ऊपरी मिट्टी सूखने पर पानी दें, कंपोस्ट या संतुलित NPK डालें, नियमित खरपतवार निकालें',
  },
  waterMmPerDay: 4.5,
  durationDays: 100,
  diseases: [
    {
      name: { en: 'Root rot / damping off', hi: 'जड़ सड़न / डैम्पिंग ऑफ' },
      causeTypes: ['water', 'pathogen'],
      cause: {
        en: 'Overwatering and poor drainage allow soil fungi (Pythium, Rhizoctonia) to attack roots.',
        hi: 'अधिक सिंचाई और खराब जल-निकासी से मिट्टी की फफूंद (पायथियम, राइजोक्टोनिया) जड़ों को नुकसान पहुंचाती है।',
      },
      symptoms: {
        en: 'Seedlings collapse at soil line; older plants wilt despite wet soil.',
        hi: 'नन्हे पौधे जमीन के पास से गिरना; मिट्टी गीली होने पर भी बड़े पौधों का मुरझाना।',
      },
      care: {
        en: [
          'Improve drainage',
          'Water only when topsoil is dry',
          'Treat seed / soil with Trichoderma',
        ],
        hi: [
          'जल-निकासी सुधारें',
          'ऊपरी मिट्टी सूखने पर ही पानी दें',
          'बीज / मिट्टी का ट्राइकोडर्मा से उपचार करें',
        ],
      },
    },
    {
      name: { en: 'Powdery mildew', hi: 'चूर्णिल आसिता (पाउडरी मिल्ड्यू)' },
      causeTypes: ['humidity', 'pathogen', 'weather'],
      cause: {
        en: 'Fungus spreads in warm days with humid nights and crowded plants.',
        hi: 'गर्म दिन, नम रातें और घने पौधों में फफूंद तेजी से फैलती है।',
      },
      symptoms: {
        en: 'White powder on leaves and stems.',
        hi: 'पत्तियों और तनों पर सफेद पाउडर जैसा जमाव।',
      },
      care: {
        en: [
          'Improve airflow',
          'Remove infected leaves',
          'Sulphur-based spray as per label',
        ],
        hi: [
          'हवा का संचार बढ़ाएं',
          'संक्रमित पत्तियां हटाएं',
          'लेबल के अनुसार सल्फर आधारित स्प्रे करें',
        ],
      },
    },
  ],
}

export function resolveCrop(id: string, customName: string, lang: 'en' | 'hi' = 'en'): ResolvedCrop {
  const activeLang = lang === 'hi' ? 'hi' : 'en'
  const found = CROPS.find((c) => c.id === id)
  const source = found
    ? found
    : {
        id: CUSTOM_CROP_ID,
        name: customName.trim() || (activeLang === 'hi' ? 'अन्य फसल' : 'Custom plant'),
        hindi: '',
        ...GENERIC_CROP,
      }

  return {
    id: source.id,
    name: source.name,
    hindi: source.hindi,
    priority: source.priority,
    image: source.image,
    soil: source.soil[activeLang],
    temperature: source.temperature[activeLang],
    environment: source.environment[activeLang],
    cycle: source.cycle[activeLang],
    needs: source.needs[activeLang],
    waterMmPerDay: source.waterMmPerDay,
    durationDays: source.durationDays,
    diseases: source.diseases.map((d) => ({
      name: d.name[activeLang],
      causeTypes: d.causeTypes,
      cause: d.cause[activeLang],
      symptoms: d.symptoms[activeLang],
      care: d.care[activeLang],
    })),
  }
}

export type GrowthStage = { name: string; care: string }

export function growthStage(day: number, duration: number, lang: 'en' | 'hi' = 'en'): GrowthStage {
  const activeLang = lang === 'hi' ? 'hi' : 'en'
  const p = day / duration

  if (p < 0.1) {
    return activeLang === 'hi'
      ? {
          name: 'अंकुरण / स्थापना',
          care: 'मिट्टी में हल्की नमी बनाए रखें, पक्षियों और सीधी तेज़ धूप से पौधों को बचाएं, अधिक पानी न दें।',
        }
      : {
          name: 'Germination / Establishment',
          care: 'Keep soil evenly moist, protect seedlings from birds and direct heat, avoid heavy watering.',
        }
  }
  if (p < 0.35) {
    return activeLang === 'hi'
      ? {
          name: 'वानस्पतिक बढ़वार',
          care: 'नाइट्रोजन की पहली खुराक दें, खरपतवार निकालें और हफ्ते में दो बार पत्ता खाने वाले कीट देखें।',
        }
      : {
          name: 'Vegetative growth',
          care: 'Apply first nitrogen dose, remove weeds, scout for leaf-eating insects twice a week.',
        }
  }
  if (p < 0.6) {
    return activeLang === 'hi'
      ? {
          name: 'सक्रिय बढ़वार / कल्ले निकलना',
          care: 'सिंचाई का क्रम बनाए रखें, अगली खाद दें और कमी के लक्षणों के लिए पत्तियों का रंग जांचें।',
        }
      : {
          name: 'Active growth / Tillering',
          care: 'Maintain irrigation schedule, second fertilizer split, check leaf colour for deficiencies.',
        }
  }
  if (p < 0.8) {
    return activeLang === 'hi'
      ? {
          name: 'फूल आना / बाली बनना',
          care: 'यह पानी की नाजुक अवस्था है — मिट्टी सूखने न दें। तेज धूप/फूल खिलने के समय छिड़काव से बचें।',
        }
      : {
          name: 'Flowering / Head formation',
          care: 'Critical water stage — do not let soil dry out. Avoid spraying during peak flowering hours.',
        }
  }
  if (p < 1) {
    return activeLang === 'hi'
      ? {
          name: 'पकने की अवस्था / दाना या फल भरना',
          care: 'सिंचाई धीरे-धीरे कम करें, फल/दाने पर कीटों पर नजर रखें और कटाई की तैयारी करें।',
        }
      : {
          name: 'Maturity / Grain or fruit filling',
          care: 'Reduce irrigation gradually, watch for pests on fruits/grains, plan harvest logistics.',
        }
  }
  return activeLang === 'hi'
    ? {
        name: 'कटाई के लिए तैयार',
        care: 'उचित नमी पर फसल काटें, उपज को सही से सुखाएं और अगली फसल के लिए अवशेष साफ करें।',
      }
    : {
        name: 'Harvest ready',
        care: 'Harvest at the right moisture, dry produce properly, and clear residue for the next season.',
      }
}

export type SymptomCause = { type: CauseType; text: LocalizedString }

export type Symptom = {
  id: string
  label: LocalizedString
  causes: SymptomCause[]
  care: {
    en: string[]
    hi: string[]
  }
}

export const SYMPTOMS: Symptom[] = [
  {
    id: 'yellowing',
    label: { en: 'Yellowing leaves', hi: 'पत्तियों का पीला पड़ना' },
    causes: [
      {
        type: 'nutrients',
        text: {
          en: 'Nitrogen deficiency — older lower leaves turn yellow first',
          hi: 'नाइट्रोजन की कमी — पुरानी निचली पत्तियां पहले पीली पड़ती हैं',
        },
      },
      {
        type: 'water',
        text: {
          en: 'Overwatering / poor drainage starves roots of oxygen',
          hi: 'अधिक सिंचाई / खराब जल-निकासी से जड़ों को ऑक्सीजन नहीं मिल पाती',
        },
      },
      {
        type: 'pathogen',
        text: {
          en: 'Early viral infection, often with mottled patterns',
          hi: 'शुरुआती वायरल संक्रमण, अक्सर धब्बेदार पैटर्न के साथ',
        },
      },
    ],
    care: {
      en: [
        'Check soil moisture; let it dry slightly between irrigations',
        'Apply well-rotted compost or a split nitrogen dose as advised locally',
        'Remove heavily affected leaves and observe new growth',
      ],
      hi: [
        'मिट्टी की नमी जांचें; सिंचाई के बीच थोड़ा सूखने दें',
        'स्थानीय सलाह अनुसार सड़ी गोबर की खाद या नाइट्रोजन की किस्त दें',
        'अधिक प्रभावित पत्तियां हटाएं और नई बढ़वार देखें',
      ],
    },
  },
  {
    id: 'spots',
    label: { en: 'Brown / black spots (Leaf Spot)', hi: 'भूरे / काले धब्बे (लीफ स्पॉट)' },
    causes: [
      {
        type: 'pathogen',
        text: {
          en: 'Fungal leaf spot or blight (Alternaria, Cercospora, Phytophthora)',
          hi: 'फफूंद जनित पत्ती धब्बा या झुलसा (अल्टरनेरिया, सर्कोस्पोरा, फाइटोफ्थोरा)',
        },
      },
      {
        type: 'humidity',
        text: {
          en: 'Long leaf wetness from dew, fog, or high humidity spreads spores',
          hi: 'ओस, कोहरे या अधिक नमी से पत्तियों के लंबे समय तक गीले रहने पर बीजाणु फैलते हैं',
        },
      },
      {
        type: 'weather',
        text: {
          en: 'Rain splash carries bacteria between plants',
          hi: 'बारिश की छींटों से बैक्टीरिया एक पौधे से दूसरे पौधे में जाते हैं',
        },
      },
    ],
    care: {
      en: [
        'Remove and destroy infected leaves — do not compost them',
        'Avoid overhead watering; water at the base in the morning',
        'Spray only on calm, dry days; consult KVK for an approved fungicide',
      ],
      hi: [
        'संक्रमित पत्तियां हटाकर नष्ट करें — खाद में न डालें',
        'ऊपर से पानी देने से बचें; सुबह जड़ के पास पानी दें',
        'शांत और सूखे दिन में ही छिड़काव करें; अनुमोदित फफूंदनाशी के लिए KVK से पूछें',
      ],
    },
  },
  {
    id: 'wilting',
    label: { en: 'Wilting / drooping', hi: 'मुरझाना / लटकना' },
    causes: [
      {
        type: 'weather',
        text: {
          en: 'Heat stress or hot dry winds',
          hi: 'तेज गर्मी का तनाव या गर्म-सूखी हवाएं',
        },
      },
      {
        type: 'water',
        text: {
          en: 'Waterlogging causing root rot — or simply too little water',
          hi: 'जलभराव से जड़ सड़न — या पानी की कमी',
        },
      },
      {
        type: 'pathogen',
        text: {
          en: 'Fusarium / bacterial wilt blocking water vessels',
          hi: 'फ्यूजेरियम / बैक्टीरियल विल्ट जो पानी की नलियों को रोकता है',
        },
      },
    ],
    care: {
      en: [
        'Check if soil is dry or waterlogged and correct irrigation',
        'Provide temporary shade during extreme heat',
        'Uproot one plant to inspect roots for rot or discolouration',
      ],
      hi: [
        'देखें कि मिट्टी सूखी है या जलभराव है और सिंचाई ठीक करें',
        'तेज गर्मी में अस्थायी छाया दें',
        'जड़ सड़न या रंग बदलने की जांच के लिए एक पौधा उखाड़कर देखें',
      ],
    },
  },
  {
    id: 'holes',
    label: { en: 'Holes / chewed leaves', hi: 'छेद / कटी-कुतरी पत्तियां' },
    causes: [
      {
        type: 'pests',
        text: {
          en: 'Caterpillars, armyworm, or diamondback larvae',
          hi: 'सुंडियां (कैटरपिलर), आर्मीवर्म या डायमंडबैक लार्वा',
        },
      },
      {
        type: 'pests',
        text: {
          en: 'Beetles, snails, and slugs (mostly at night)',
          hi: 'भृंग (बीटल), घोंघे और स्लग (अधिकतर रात में)',
        },
      },
      {
        type: 'weather',
        text: {
          en: 'Warm dry spells speed up insect breeding',
          hi: 'गर्म और सूखा मौसम कीटों के प्रजनन को तेज करता है',
        },
      },
    ],
    care: {
      en: [
        'Hand-pick visible larvae in the early morning',
        'Spray neem oil (5 ml per litre water with a drop of soap)',
        'Install pheromone or yellow sticky traps',
      ],
      hi: [
        'सुबह जल्दी दिखने वाली सुंडियों को हाथ से चुनकर हटाएं',
        'नीम तेल (5 मिली प्रति लीटर पानी में एक बूंद साबुन मिलाकर) का छिड़काव करें',
        'फेरोमोन या पीले चिपचिपे ट्रैप लगाएं',
      ],
    },
  },
  {
    id: 'powder',
    label: { en: 'White powder coating', hi: 'सफेद पाउडर जैसी परत' },
    causes: [
      {
        type: 'pathogen',
        text: {
          en: 'Powdery or downy mildew fungus',
          hi: 'पाउडरी या डाउनी मिल्ड्यू फफूंद',
        },
      },
      {
        type: 'humidity',
        text: {
          en: 'Humid nights followed by warm days, crowded planting',
          hi: 'नम रातों के बाद गर्म दिन, घनी बुवाई',
        },
      },
      {
        type: 'nutrients',
        text: {
          en: 'Excess nitrogen produces soft, susceptible growth',
          hi: 'अधिक नाइट्रोजन से नरम और रोग-संवेदनशील बढ़वार होती है',
        },
      },
    ],
    care: {
      en: [
        'Remove infected leaves and improve air circulation',
        'Avoid excess nitrogen fertilizer',
        'Sulphur-based or approved fungicide — follow label dose',
      ],
      hi: [
        'संक्रमित पत्तियां हटाएं और हवा का संचार बढ़ाएं',
        'अधिक नाइट्रोजन खाद से बचें',
        'सल्फर आधारित या अनुमोदित फफूंदनाशी — लेबल की मात्रा अनुसार प्रयोग करें',
      ],
    },
  },
  {
    id: 'curling',
    label: { en: 'Curling leaves', hi: 'पत्तियों का मुड़ना' },
    causes: [
      {
        type: 'pests',
        text: {
          en: 'Aphids, whiteflies, or thrips sucking sap',
          hi: 'रस चूसने वाले माहू, सफेद मक्खी या थ्रिप्स',
        },
      },
      {
        type: 'pathogen',
        text: {
          en: 'Leaf curl virus spread by whiteflies',
          hi: 'सफेद मक्खी से फैलने वाला लीफ कर्ल वायरस',
        },
      },
      {
        type: 'weather',
        text: {
          en: 'Heat or water stress makes leaves roll inward',
          hi: 'गर्मी या पानी की कमी से पत्तियां अंदर की ओर मुड़ती हैं',
        },
      },
    ],
    care: {
      en: [
        'Inspect leaf undersides for small insects',
        'Spray neem oil or soapy water; use yellow sticky traps',
        'Remove virus-affected plants early to stop spread',
      ],
      hi: [
        'पत्तियों के नीचे की तरफ छोटे कीट जांचें',
        'नीम तेल या साबुन के पानी का छिड़काव करें; पीले चिपचिपे ट्रैप लगाएं',
        'फैलाव रोकने के लिए वायरस ग्रस्त पौधे जल्दी हटा दें',
      ],
    },
  },
]

export const AREA_UNITS = {
  kattha: { label: { en: 'Kattha', hi: 'कट्ठा' }, sqm: 126.44 },
  bigha: { label: { en: 'Bigha', hi: 'बीघा' }, sqm: 2529 },
  sqm: { label: { en: 'Sq. Meter', hi: 'वर्ग मीटर' }, sqm: 1 },
} as const

export type AreaUnit = keyof typeof AREA_UNITS