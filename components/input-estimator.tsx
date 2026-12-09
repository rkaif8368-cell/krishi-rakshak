'use client'

import { useMemo, useState } from 'react'
import { Droplets, SprayCan } from 'lucide-react'
import { AREA_UNITS, resolveCrop, type AreaUnit } from '@/lib/crops'
import { CropPicker, fieldClass } from './crop-picker'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

const SPRAY_L_PER_SQM = 0.05
const NEEM_ML_PER_L = 5
const DEFAULT_WATER_MM_PER_DAY = 4
const MAX_PLOT_AREA = 1_000_000

const EST_LABELS = {
  en: {
    subtitle: 'Enter your plot size to estimate daily water and one round of spray solution.',
    plotArea: 'Plot area',
    unit: 'Unit',
    unitNotePrefix: 'Using 1 Kattha ≈ 126.4 m² and 1 Bigha ≈ 2,529 m² (Bihar standard). Local units vary by state.',
    perDay: '/ day',
    perRound: '/ round',
    waterNotePrefix: 'Based on ~',
    waterNoteMiddle: 'mm/day for',
    waterNoteSuffix: 'Reduce after rain.',
    neemPrefix: 'Mix',
    neemMiddle: 'ml neem oil (5 ml/L) with a few drops of soap.',
    safetyNote: 'Estimates only. Spray in the early morning or evening, avoid windy days, and wear gloves and a mask.',
    speechPrefix: 'for',
    speechWater: 'about',
    speechLitresPerDay: 'litres per day.',
    speechSprayPrefix: 'about',
    speechSprayMiddle: 'litres of spray solution with',
    speechNeemSuffix: 'millilitres of neem oil.',
  },
  hi: {
    subtitle: 'दैनिक पानी और एक बार के छिड़काव के घोल का अनुमान लगाने के लिए अपने खेत का क्षेत्रफल दर्ज करें।',
    plotArea: 'खेत का क्षेत्रफल',
    unit: 'इकाई',
    unitNotePrefix: '1 कट्ठा ≈ 126.4 वर्ग मीटर और 1 बीघा ≈ 2,529 वर्ग मीटर (बिहार मानक) के आधार पर। स्थानीय इकाइयाँ राज्य अनुसार बदल सकती हैं।',
    perDay: '/ दिन',
    perRound: '/ राउंड',
    waterNotePrefix: '',
    waterNoteMiddle: 'मिमी/दिन के हिसाब से',
    waterNoteSuffix: 'बारिश के बाद पानी कम दें।',
    neemPrefix: '',
    neemMiddle: 'मिली नीम का तेल (5 मिली/लीटर) और कुछ बूँद साबुन मिलाएँ।',
    safetyNote: 'केवल अनुमान। सुबह या शाम को छिड़काव करें, तेज़ हवा में न करें और दस्ताने व मास्क पहनें।',
    speechPrefix: 'के लिए',
    speechWater: 'लगभग',
    speechLitresPerDay: 'लीटर प्रति दिन।',
    speechSprayPrefix: 'लगभग',
    speechSprayMiddle: 'लीटर घोल में',
    speechNeemSuffix: 'मिलीलीटर नीम का तेल।',
  },
} as const

function pickLocalized(value: unknown, lang: string, fallback: string): string {
  if (typeof value === 'string' && value.trim()) return value.trim()
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>
    const direct = rec[lang]
    if (typeof direct === 'string' && direct.trim()) return direct.trim()
    if (typeof rec.en === 'string' && rec.en.trim()) return rec.en.trim()
    if (typeof rec.hi === 'string' && rec.hi.trim()) return rec.hi.trim()
  }
  return fallback
}

function fmt(n: number) {
  const safe = Number.isFinite(n) ? n : 0
  return safe.toLocaleString('en-IN', { maximumFractionDigits: safe < 10 ? 1 : 0 })
}

export function InputEstimator() {
  const { t, lang } = useLanguage() as { t: Record<string, string>; lang?: string }
  const activeLang = lang && lang.trim().length > 0 ? lang.trim() : 'en'
  const isHindi = activeLang === 'hi'
  const ui = isHindi ? EST_LABELS.hi : EST_LABELS.en

  const unitKeys = useMemo(() => Object.keys(AREA_UNITS) as AreaUnit[], [])
  const defaultUnit: AreaUnit = unitKeys.includes('kattha' as AreaUnit)
    ? ('kattha' as AreaUnit)
    : (unitKeys[0] ?? ('kattha' as AreaUnit))

  const [cropId, setCropId] = useState('wheat')
  const [customName, setCustomName] = useState('')
  const [area, setArea] = useState('2')
  const [unit, setUnit] = useState<AreaUnit>(defaultUnit)

  const crop = useMemo(
    () =>
      (resolveCrop as (id: string, custom: string, lng?: string) => Record<string, unknown> | null)(
        cropId,
        customName,
        activeLang,
      ),
    [cropId, customName, activeLang],
  )

  const cropDisplayName = pickLocalized(
    crop?.name,
    activeLang,
    customName.trim() || (isHindi ? 'फसल' : 'Crop'),
  )

  const unitMeta = AREA_UNITS[unit] ?? AREA_UNITS[defaultUnit]
  const unitSqm = Number(unitMeta?.sqm) > 0 ? Number(unitMeta.sqm) : 126.4
  const unitLabel = pickLocalized(
    (unitMeta as Record<string, unknown> | undefined)?.label,
    activeLang,
    String(unitMeta?.label ?? unit),
  )

  const parsedArea = Number(area)
  const areaNum = Number.isFinite(parsedArea)
    ? Math.max(0, Math.min(MAX_PLOT_AREA, parsedArea))
    : 0

  const sqm = areaNum * unitSqm
  const rawWaterMm = Number(crop?.waterMmPerDay)
  const waterMmPerDay = Number.isFinite(rawWaterMm) && rawWaterMm > 0 ? rawWaterMm : DEFAULT_WATER_MM_PER_DAY
  const waterPerDay = sqm * waterMmPerDay
  const sprayLitres = sqm * SPRAY_L_PER_SQM
  const neemMl = sprayLitres * NEEM_ML_PER_L

  const waterLabel = t?.water ?? (isHindi ? 'पानी' : 'Water')
  const sprayLabel = t?.spray ?? (isHindi ? 'छिड़काव' : 'Spray')
  const estimatorTitle = t?.estimator ?? (isHindi ? 'इनपुट अनुमानक' : 'Input Estimator')

  const readout = isHindi
    ? `${cropDisplayName}, ${areaNum} ${unitLabel} ${ui.speechPrefix}। ${waterLabel}: ${ui.speechWater} ${fmt(waterPerDay)} ${ui.speechLitresPerDay} ${sprayLabel}: ${ui.speechSprayPrefix} ${fmt(sprayLitres)} ${ui.speechSprayMiddle} ${fmt(neemMl)} ${ui.speechNeemSuffix}`
    : `${cropDisplayName}, ${areaNum} ${unitLabel}. ${waterLabel}: ${ui.speechWater} ${fmt(waterPerDay)} ${ui.speechLitresPerDay} ${sprayLabel}: ${ui.speechSprayPrefix} ${fmt(sprayLitres)} ${ui.speechSprayMiddle} ${fmt(neemMl)} ${ui.speechNeemSuffix}`

  return (
    <section id="estimator" aria-labelledby="est-title" className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-8 flex flex-col gap-2">
        <h2 id="est-title" className="font-heading text-3xl font-bold text-foreground">
          {estimatorTitle}
        </h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">{ui.subtitle}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <CropPicker
            idPrefix="est"
            cropId={cropId}
            customName={customName}
            onCropChange={setCropId}
            onCustomChange={setCustomName}
          />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-area" className="text-sm font-medium text-foreground">
                {ui.plotArea}
              </label>
              <input
                id="est-area"
                type="number"
                min={0}
                max={MAX_PLOT_AREA}
                step="0.1"
                inputMode="decimal"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-unit" className="text-sm font-medium text-foreground">
                {ui.unit}
              </label>
              <select
                id="est-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as AreaUnit)}
                className={fieldClass}
              >
                {unitKeys.map((u) => {
                  const rawLabel = (AREA_UNITS[u] as Record<string, unknown> | undefined)?.label
                  return (
                    <option key={u} value={u}>
                      {pickLocalized(rawLabel, activeLang, String(AREA_UNITS[u]?.label ?? u))}
                    </option>
                  )
                })}
              </select>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            = {fmt(sqm)} m². {ui.unitNotePrefix}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-3" aria-live="polite">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-xl bg-primary p-5 text-primary-foreground">
              <div className="flex items-center gap-2 text-sm font-semibold opacity-90">
                <Droplets className="size-4" aria-hidden /> {waterLabel} {ui.perDay}
              </div>
              <p className="font-heading text-4xl font-bold tabular-nums">{fmt(waterPerDay)} L</p>
              <p className="text-sm leading-relaxed opacity-85">
                {isHindi
                  ? `${cropDisplayName} के लिए लगभग ${waterMmPerDay} ${ui.waterNoteMiddle} के आधार पर। ${ui.waterNoteSuffix}`
                  : `${ui.waterNotePrefix}${waterMmPerDay} ${ui.waterNoteMiddle} ${cropDisplayName}. ${ui.waterNoteSuffix}`}
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl bg-accent p-5 text-accent-foreground">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <SprayCan className="size-4" aria-hidden /> {sprayLabel} {ui.perRound}
              </div>
              <p className="font-heading text-4xl font-bold tabular-nums">{fmt(sprayLitres)} L</p>
              <p className="text-sm leading-relaxed">
                {isHindi
                  ? `${fmt(neemMl)} ${ui.neemMiddle}`
                  : `${ui.neemPrefix} ${fmt(neemMl)} ${ui.neemMiddle}`}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{ui.safetyNote}</p>
            <SpeakButton text={readout} />
          </div>
        </div>
      </div>
    </section>
  )
}