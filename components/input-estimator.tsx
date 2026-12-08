'use client'

import { useState } from 'react'
import { Droplets, SprayCan } from 'lucide-react'
import { AREA_UNITS, resolveCrop, type AreaUnit } from '@/lib/crops'
import { CropPicker, fieldClass } from './crop-picker'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

const SPRAY_L_PER_SQM = 0.05
const NEEM_ML_PER_L = 5

function fmt(n: number) {
  return n.toLocaleString('en-IN', { maximumFractionDigits: n < 10 ? 1 : 0 })
}

export function InputEstimator() {
  const { t } = useLanguage()
  const [cropId, setCropId] = useState('wheat')
  const [customName, setCustomName] = useState('')
  const [area, setArea] = useState('2')
  const [unit, setUnit] = useState<AreaUnit>('kattha')

  const crop = resolveCrop(cropId, customName)
  const areaNum = Math.max(0, Math.min(1_000_000, Number(area) || 0))
  const sqm = areaNum * AREA_UNITS[unit].sqm
  const waterPerDay = sqm * crop.waterMmPerDay
  const sprayLitres = sqm * SPRAY_L_PER_SQM
  const neemMl = sprayLitres * NEEM_ML_PER_L

  const readout = `${crop.name}, ${areaNum} ${AREA_UNITS[unit].label}. ${t.water}: about ${fmt(waterPerDay)} litres per day. ${t.spray}: about ${fmt(sprayLitres)} litres of spray solution with ${fmt(neemMl)} millilitres of neem oil.`

  return (
    <section id="estimator" aria-labelledby="est-title" className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-8 flex flex-col gap-2">
        <h2 id="est-title" className="font-heading text-3xl font-bold text-foreground">{t.estimator}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Enter your plot size to estimate daily water and one round of spray solution.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 lg:col-span-2">
          <CropPicker idPrefix="est" cropId={cropId} customName={customName} onCropChange={setCropId} onCustomChange={setCustomName} />
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-area" className="text-sm font-medium text-foreground">Plot area</label>
              <input id="est-area" type="number" min={0} step="0.1" inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} className={fieldClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="est-unit" className="text-sm font-medium text-foreground">Unit</label>
              <select id="est-unit" value={unit} onChange={(e) => setUnit(e.target.value as AreaUnit)} className={fieldClass}>
                {(Object.keys(AREA_UNITS) as AreaUnit[]).map((u) => (
                  <option key={u} value={u}>{AREA_UNITS[u].label}</option>
                ))}
              </select>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            = {fmt(sqm)} m². Using 1 Kattha ≈ 126.4 m² and 1 Bigha ≈ 2,529 m² (Bihar standard). Local units vary by state.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-3" aria-live="polite">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2 rounded-xl bg-primary p-5 text-primary-foreground">
              <div className="flex items-center gap-2 text-sm font-semibold opacity-90">
                <Droplets className="size-4" aria-hidden /> {t.water} / day
              </div>
              <p className="font-heading text-4xl font-bold tabular-nums">{fmt(waterPerDay)} L</p>
              <p className="text-sm leading-relaxed opacity-85">
                Based on ~{crop.waterMmPerDay} mm/day for {crop.name}. Reduce after rain.
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-xl bg-accent p-5 text-accent-foreground">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <SprayCan className="size-4" aria-hidden /> {t.spray} / round
              </div>
              <p className="font-heading text-4xl font-bold tabular-nums">{fmt(sprayLitres)} L</p>
              <p className="text-sm leading-relaxed">
                Mix {fmt(neemMl)} ml neem oil (5 ml/L) with a few drops of soap.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Estimates only. Spray in the early morning or evening, avoid windy days, and wear gloves and a mask.
            </p>
            <SpeakButton text={readout} />
          </div>
        </div>
      </div>
    </section>
  )
}
