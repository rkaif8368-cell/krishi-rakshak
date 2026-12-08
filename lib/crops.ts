export type CauseType = 'weather' | 'humidity' | 'water' | 'pests' | 'nutrients' | 'pathogen'

export const CAUSE_LABELS: Record<CauseType, string> = {
  weather: 'Weather',
  humidity: 'Humidity',
  water: 'Overwatering',
  pests: 'Pests',
  nutrients: 'Nutrients',
  pathogen: 'Pathogen',
}

export type CropDisease = {
  name: string
  causeTypes: CauseType[]
  cause: string
  symptoms: string
  care: string[]
}

export type Crop = {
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
  diseases: CropDisease[]
}

export const CROPS: Crop[] = [
  {
    id: 'cauliflower',
    name: 'Cauliflower',
    hindi: 'फूलगोभी',
    priority: true,
    image: '/crops/cauliflower.png',
    soil: 'Well-drained loamy or sandy loam, pH 6.0–7.0, rich in organic matter',
    temperature: '15–22 °C (cool season)',
    environment: 'Cool, moist climate; full sun 6+ hours; avoid heat during curd formation',
    cycle: '90–120 days · nursery 4–5 wks → transplant → curd at 60–90 days',
    needs: 'Regular light irrigation, nitrogen in split doses, boron and molybdenum micronutrients',
    waterMmPerDay: 4,
    durationDays: 100,
    diseases: [
      {
        name: 'Black rot',
        causeTypes: ['pathogen', 'humidity', 'weather'],
        cause: 'Xanthomonas bacteria spread through infected seed, rain splash, and warm humid weather (25–30 °C).',
        symptoms: 'V-shaped yellow lesions from leaf edges with blackened veins.',
        care: ['Use certified or hot-water treated seed', 'Remove infected leaves, rotate with non-cabbage crops for 2–3 years', 'Avoid overhead irrigation'],
      },
      {
        name: 'Whiptail / Browning',
        causeTypes: ['nutrients'],
        cause: 'Molybdenum (whiptail) or boron (browning) deficiency, worse in acidic soil.',
        symptoms: 'Narrow strap-like leaves; brown, water-soaked curd patches.',
        care: ['Lime acidic soil to pH 6.5', 'Apply borax or sodium molybdate as advised by KVK'],
      },
      {
        name: 'Diamondback moth',
        causeTypes: ['pests', 'weather'],
        cause: 'Moth larvae multiply rapidly in dry, warm spells.',
        symptoms: 'Small holes and window-pane feeding on leaves.',
        care: ['Install pheromone traps', 'Spray neem oil (5 ml/L) in the evening', 'Grow mustard as a trap crop'],
      },
    ],
  },
  {
    id: 'potato',
    name: 'Potato',
    hindi: 'आलू',
    priority: true,
    image: '/crops/potato.png',
    soil: 'Loose, friable sandy loam, pH 5.2–6.5, deep and well-drained',
    temperature: '15–20 °C for tuber formation',
    environment: 'Cool nights, short winter days; protect from frost and waterlogging',
    cycle: '90–120 days · sprouting → stolon (30 d) → tuber bulking (50–80 d) → maturity',
    needs: 'Earthing-up at 25–30 days, potassium-rich feeding, irrigation at critical stolon stage',
    waterMmPerDay: 4.5,
    durationDays: 110,
    diseases: [
      {
        name: 'Late blight',
        causeTypes: ['pathogen', 'humidity', 'weather'],
        cause: 'Phytophthora infestans thrives in cool (10–20 °C), foggy, humid weather with leaf wetness over 10 hours.',
        symptoms: 'Dark water-soaked patches, white fungal growth under leaves, rotting tubers.',
        care: ['Remove and bury infected plants', 'Avoid evening irrigation', 'Use a preventive fungicide as advised before foggy spells'],
      },
      {
        name: 'Early blight',
        causeTypes: ['pathogen', 'nutrients'],
        cause: 'Alternaria fungus, worse on nutrient-stressed older leaves in warm days.',
        symptoms: 'Brown spots with concentric rings (target spots) on lower leaves.',
        care: ['Balanced NPK feeding', 'Remove lower infected leaves', 'Crop rotation'],
      },
      {
        name: 'Tuber rot',
        causeTypes: ['water', 'pathogen'],
        cause: 'Waterlogging and poor drainage let soft-rot bacteria enter tubers.',
        symptoms: 'Wilting plants, soft foul-smelling tubers.',
        care: ['Make raised ridges', 'Stop irrigation 10 days before harvest'],
      },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    hindi: 'धान',
    priority: true,
    image: '/crops/rice.png',
    soil: 'Clay or clay loam that holds water, pH 5.5–7.0',
    temperature: '20–35 °C, warm and humid',
    environment: 'High humidity, standing water 2–5 cm during tillering, 100+ cm rainfall',
    cycle: '110–150 days · nursery 25 d → tillering → panicle initiation → grain filling',
    needs: 'Puddled field, nitrogen at transplant/tillering/panicle stages, weed control early',
    waterMmPerDay: 8,
    durationDays: 120,
    diseases: [
      {
        name: 'Rice blast',
        causeTypes: ['pathogen', 'humidity', 'nutrients'],
        cause: 'Magnaporthe fungus favoured by high humidity, night dew, and excess nitrogen.',
        symptoms: 'Spindle / diamond-shaped grey spots with brown edges; neck rot of panicles.',
        care: ['Split nitrogen doses, avoid excess urea', 'Use resistant varieties', 'Consult KVK for approved fungicide'],
      },
      {
        name: 'Bacterial leaf blight',
        causeTypes: ['pathogen', 'weather', 'water'],
        cause: 'Xanthomonas bacteria spread by storms, flood water, and wounded leaves.',
        symptoms: 'Yellow-to-white drying from leaf tips and margins.',
        care: ['Drain field briefly', 'Avoid excess nitrogen', 'Remove weeds that host bacteria'],
      },
      {
        name: 'Brown planthopper',
        causeTypes: ['pests', 'humidity'],
        cause: 'Insects multiply in dense, humid, high-nitrogen fields.',
        symptoms: 'Circular yellow-dried patches ("hopper burn").',
        care: ['Leave alleyways every 2 m', 'Alternate wetting and drying', 'Avoid unnecessary pesticide sprays that kill natural enemies'],
      },
    ],
  },
  {
    id: 'wheat',
    name: 'Wheat',
    hindi: 'गेहूं',
    priority: true,
    image: '/crops/wheat.png',
    soil: 'Well-drained loam or clay loam, pH 6.0–7.5',
    temperature: '10–25 °C; cool at sowing, warm and dry at ripening',
    environment: 'Rabi season, moderate sunlight, low humidity at grain filling',
    cycle: '110–130 days · CRI (21 d) → tillering → jointing → heading → grain filling',
    needs: 'Irrigation at crown-root initiation (~21 days), tillering, flowering, and grain filling',
    waterMmPerDay: 4,
    durationDays: 120,
    diseases: [
      {
        name: 'Yellow (stripe) rust',
        causeTypes: ['pathogen', 'weather', 'humidity'],
        cause: 'Puccinia fungus spread by wind in cool (10–15 °C), humid weather with dew.',
        symptoms: 'Yellow powdery stripes along leaf veins.',
        care: ['Grow resistant varieties', 'Report early patches to KVK', 'Approved fungicide at first sign'],
      },
      {
        name: 'Loose smut',
        causeTypes: ['pathogen'],
        cause: 'Fungus carried inside infected seed.',
        symptoms: 'Black powdery ears in place of grain.',
        care: ['Treat seed before sowing', 'Pull out smutted ears in a bag before spores spread'],
      },
      {
        name: 'Aphids',
        causeTypes: ['pests', 'weather'],
        cause: 'Populations rise in cloudy, mild late-winter weather.',
        symptoms: 'Sticky honeydew, curled leaves, small green insects on ears.',
        care: ['Encourage ladybird beetles', 'Neem oil spray if threshold crossed'],
      },
    ],
  },
  {
    id: 'tomato',
    name: 'Tomato',
    hindi: 'टमाटर',
    soil: 'Well-drained sandy loam, pH 6.0–7.0',
    temperature: '20–27 °C',
    environment: 'Warm, sunny, moderate humidity; staking recommended',
    cycle: '90–120 days · nursery 4 wks → flowering (45 d) → fruiting',
    needs: 'Consistent watering, calcium to avoid blossom-end rot, pruning of suckers',
    waterMmPerDay: 5,
    durationDays: 90,
    diseases: [
      {
        name: 'Leaf curl virus',
        causeTypes: ['pests', 'pathogen'],
        cause: 'Virus transmitted by whiteflies in warm, dry weather.',
        symptoms: 'Upward curling, small puckered leaves, stunted plants.',
        care: ['Yellow sticky traps', 'Remove infected plants early', 'Use net-covered nursery'],
      },
      {
        name: 'Blossom-end rot',
        causeTypes: ['nutrients', 'water'],
        cause: 'Calcium shortage in fruit caused by irregular watering.',
        symptoms: 'Dark sunken patch at the bottom of fruits.',
        care: ['Water evenly', 'Mulch the soil', 'Add lime or gypsum if soil is low in calcium'],
      },
    ],
  },
  {
    id: 'maize',
    name: 'Maize',
    hindi: 'मक्का',
    soil: 'Deep, fertile loam, pH 5.8–7.0',
    temperature: '21–30 °C',
    environment: 'Warm season, full sun, good drainage',
    cycle: '90–110 days · knee-high (30 d) → tasseling (55 d) → silking → grain fill',
    needs: 'Nitrogen at knee-high stage, irrigation at tasseling and silking',
    waterMmPerDay: 5.5,
    durationDays: 100,
    diseases: [
      {
        name: 'Fall armyworm',
        causeTypes: ['pests', 'weather'],
        cause: 'Moth larvae spread fast in warm humid monsoon conditions.',
        symptoms: 'Ragged holes, sawdust-like frass in the whorl.',
        care: ['Put sand + lime in whorls', 'Pheromone traps', 'Neem-based spray early'],
      },
    ],
  },
  {
    id: 'onion',
    name: 'Onion',
    hindi: 'प्याज',
    soil: 'Friable sandy loam, pH 6.0–7.0',
    temperature: '13–24 °C (bulbing needs warmer, longer days)',
    environment: 'Mild climate without extreme cold or heavy rain',
    cycle: '120–150 days · nursery 6–7 wks → leaf growth → bulbing → neck fall',
    needs: 'Shallow, frequent irrigation; stop watering 10–15 days before harvest',
    waterMmPerDay: 3.5,
    durationDays: 120,
    diseases: [
      {
        name: 'Purple blotch',
        causeTypes: ['pathogen', 'humidity'],
        cause: 'Alternaria fungus in humid weather with long leaf wetness.',
        symptoms: 'Purple spots with yellow halo on leaves.',
        care: ['Wider spacing', 'Avoid overhead irrigation', 'Approved fungicide via KVK'],
      },
    ],
  },
  {
    id: 'mustard',
    name: 'Mustard',
    hindi: 'सरसों',
    soil: 'Sandy loam to loam, pH 6.0–7.5',
    temperature: '10–25 °C',
    environment: 'Cool, dry Rabi season; tolerates low rainfall',
    cycle: '110–140 days · rosette → flowering (45 d) → pod filling',
    needs: 'Sulphur application, 1–2 irrigations at flowering and pod filling',
    waterMmPerDay: 3,
    durationDays: 110,
    diseases: [
      {
        name: 'Mustard aphid',
        causeTypes: ['pests', 'weather'],
        cause: 'Aphids surge in cloudy, cool weather around flowering.',
        symptoms: 'Colonies on flower stalks, curled leaves, poor pods.',
        care: ['Timely sowing (October)', 'Neem spray', 'Remove heavily infested twigs'],
      },
    ],
  },
]

export const CUSTOM_CROP_ID = 'custom'

export const GENERIC_CROP: Omit<Crop, 'id' | 'name' | 'hindi'> = {
  soil: 'Well-drained soil with good organic matter, pH 6.0–7.0 suits most plants',
  temperature: '18–30 °C for most vegetables and field crops',
  environment: 'Adequate sunlight (4–8 hours), airflow, and drainage',
  cycle: 'Typically 60–150 days · establishment → vegetative → flowering → harvest',
  needs: 'Water when topsoil is dry, compost or balanced NPK, remove weeds regularly',
  waterMmPerDay: 4.5,
  durationDays: 100,
  diseases: [
    {
      name: 'Root rot / damping off',
      causeTypes: ['water', 'pathogen'],
      cause: 'Overwatering and poor drainage allow soil fungi (Pythium, Rhizoctonia) to attack roots.',
      symptoms: 'Seedlings collapse at soil line; older plants wilt despite wet soil.',
      care: ['Improve drainage', 'Water only when topsoil is dry', 'Treat seed / soil with Trichoderma'],
    },
    {
      name: 'Powdery mildew',
      causeTypes: ['humidity', 'pathogen', 'weather'],
      cause: 'Fungus spreads in warm days with humid nights and crowded plants.',
      symptoms: 'White powder on leaves and stems.',
      care: ['Improve airflow', 'Remove infected leaves', 'Sulphur-based spray as per label'],
    },
  ],
}

export function resolveCrop(id: string, customName: string) {
  const found = CROPS.find((c) => c.id === id)
  if (found) return found
  return {
    id: CUSTOM_CROP_ID,
    name: customName.trim() || 'Custom plant',
    hindi: '',
    ...GENERIC_CROP,
  } satisfies Crop
}

export type GrowthStage = { name: string; care: string }

export function growthStage(day: number, duration: number): GrowthStage {
  const p = day / duration
  if (p < 0.1)
    return {
      name: 'Germination / Establishment',
      care: 'Keep soil evenly moist, protect seedlings from birds and direct heat, avoid heavy watering.',
    }
  if (p < 0.35)
    return {
      name: 'Vegetative growth',
      care: 'Apply first nitrogen dose, remove weeds, scout for leaf-eating insects twice a week.',
    }
  if (p < 0.6)
    return {
      name: 'Active growth / Tillering',
      care: 'Maintain irrigation schedule, second fertilizer split, check leaf colour for deficiencies.',
    }
  if (p < 0.8)
    return {
      name: 'Flowering / Head formation',
      care: 'Critical water stage — do not let soil dry out. Avoid spraying during peak flowering hours.',
    }
  if (p < 1)
    return {
      name: 'Maturity / Grain or fruit filling',
      care: 'Reduce irrigation gradually, watch for pests on fruits/grains, plan harvest logistics.',
    }
  return {
    name: 'Harvest ready',
    care: 'Harvest at the right moisture, dry produce properly, and clear residue for the next season.',
  }
}

export type SymptomCause = { type: CauseType; text: string }

export type Symptom = {
  id: string
  label: string
  causes: SymptomCause[]
  care: string[]
}

export const SYMPTOMS: Symptom[] = [
  {
    id: 'yellowing',
    label: 'Yellowing leaves',
    causes: [
      { type: 'nutrients', text: 'Nitrogen deficiency — older lower leaves turn yellow first' },
      { type: 'water', text: 'Overwatering / poor drainage starves roots of oxygen' },
      { type: 'pathogen', text: 'Early viral infection, often with mottled patterns' },
    ],
    care: [
      'Check soil moisture; let it dry slightly between irrigations',
      'Apply well-rotted compost or a split nitrogen dose as advised locally',
      'Remove heavily affected leaves and observe new growth',
    ],
  },
  {
    id: 'spots',
    label: 'Brown / black spots (Leaf Spot)',
    causes: [
      { type: 'pathogen', text: 'Fungal leaf spot or blight (Alternaria, Cercospora, Phytophthora)' },
      { type: 'humidity', text: 'Long leaf wetness from dew, fog, or high humidity spreads spores' },
      { type: 'weather', text: 'Rain splash carries bacteria between plants' },
    ],
    care: [
      'Remove and destroy infected leaves — do not compost them',
      'Avoid overhead watering; water at the base in the morning',
      'Spray only on calm, dry days; consult KVK for an approved fungicide',
    ],
  },
  {
    id: 'wilting',
    label: 'Wilting / drooping',
    causes: [
      { type: 'weather', text: 'Heat stress or hot dry winds' },
      { type: 'water', text: 'Waterlogging causing root rot — or simply too little water' },
      { type: 'pathogen', text: 'Fusarium / bacterial wilt blocking water vessels' },
    ],
    care: [
      'Check if soil is dry or waterlogged and correct irrigation',
      'Provide temporary shade during extreme heat',
      'Uproot one plant to inspect roots for rot or discolouration',
    ],
  },
  {
    id: 'holes',
    label: 'Holes / chewed leaves',
    causes: [
      { type: 'pests', text: 'Caterpillars, armyworm, or diamondback larvae' },
      { type: 'pests', text: 'Beetles, snails, and slugs (mostly at night)' },
      { type: 'weather', text: 'Warm dry spells speed up insect breeding' },
    ],
    care: [
      'Hand-pick visible larvae in the early morning',
      'Spray neem oil (5 ml per litre water with a drop of soap)',
      'Install pheromone or yellow sticky traps',
    ],
  },
  {
    id: 'powder',
    label: 'White powder coating',
    causes: [
      { type: 'pathogen', text: 'Powdery or downy mildew fungus' },
      { type: 'humidity', text: 'Humid nights followed by warm days, crowded planting' },
      { type: 'nutrients', text: 'Excess nitrogen produces soft, susceptible growth' },
    ],
    care: [
      'Remove infected leaves and improve air circulation',
      'Avoid excess nitrogen fertilizer',
      'Sulphur-based or approved fungicide — follow label dose',
    ],
  },
  {
    id: 'curling',
    label: 'Curling leaves',
    causes: [
      { type: 'pests', text: 'Aphids, whiteflies, or thrips sucking sap' },
      { type: 'pathogen', text: 'Leaf curl virus spread by whiteflies' },
      { type: 'weather', text: 'Heat or water stress makes leaves roll inward' },
    ],
    care: [
      'Inspect leaf undersides for small insects',
      'Spray neem oil or soapy water; use yellow sticky traps',
      'Remove virus-affected plants early to stop spread',
    ],
  },
]

export const AREA_UNITS = {
  kattha: { label: 'Kattha', sqm: 126.44 },
  bigha: { label: 'Bigha', sqm: 2529 },
  sqm: { label: 'Sq. Meter', sqm: 1 },
} as const

export type AreaUnit = keyof typeof AREA_UNITS
