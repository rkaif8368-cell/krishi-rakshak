'use client'

import { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { CAUSE_LABELS, SYMPTOMS, resolveCrop, type CauseType } from '@/lib/crops'
import { CropPicker } from './crop-picker'
import { PhotoInput } from './photo-input'
import { AiDiagnosis } from './ai-diagnosis'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'
import { cn } from '@/lib/utils'

const LABELS = {
  en: {
    introPrefix: 'Upload a leaf or plant photo, mark what you can see, and learn',
    introHighlight: 'kis kaaran se hota hai',
    introSuffix: '— weather, humidity, overwatering, pests, nutrients, or pathogens — with safe first steps.',
    photoLabel: 'Leaf / plant photo',
    whatDoYouSee: 'What do you see?',
    resultsFor: 'Results for',
    selectSymptom: 'Select at least one visible symptom to see possible causes.',
    causesHeading: 'Kis kaaran se hota hai · Causes',
    safeCareSteps: 'Safe care steps',
    commonDiseasesPrefix: 'Common',
    commonDiseasesSuffix: 'diseases & their causes',
    causeLabel: 'Kis kaaran se',
    symptomsLabel: 'Symptoms',
    careLabel: 'Care',
  },
  hi: {
    introPrefix: 'पत्ते या पौधे की फ़ोटो अपलोड करें, जो दिख रहा है उसे चुनें और जानें',
    introHighlight: 'किस कारण से होता है',
    introSuffix: '— मौसम, नमी, ज़्यादा पानी, कीट, पोषक तत्व या रोगजनक — सुरक्षित शुरुआती कदमों के साथ।',
    photoLabel: 'पत्ते / पौधे की फ़ोटो',
    whatDoYouSee: 'आपको क्या दिख रहा है?',
    resultsFor: 'इसके लिए परिणाम:',
    selectSymptom: 'संभावित कारण देखने के लिए कम से कम एक दिखने वाला लक्षण चुनें।',
    causesHeading: 'किस कारण से होता है · कारण',
    safeCareSteps: 'सुरक्षित देखभाल के कदम',
    commonDiseasesPrefix: 'सामान्य',
    commonDiseasesSuffix: 'रोग और उनके कारण',
    causeLabel: 'किस कारण से',
    symptomsLabel: 'लक्षण',
    careLabel: 'देखभाल',
  },
} as const

function pickLocalized(value: unknown, lang: string, fallback: string): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>
    if (typeof rec[lang] === 'string' && (rec[lang] as string).trim()) {
      return rec[lang] as string
    }
    if (typeof rec.en === 'string') return rec.en as string
    if (typeof rec.hi === 'string') return rec.hi as string
  }
  return fallback
}

function pickLocalizedList(value: unknown, lang: string, fallback: string[]): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => pickLocalized(item, lang, ''))
  }
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>
    if (Array.isArray(rec[lang]) && rec[lang].length > 0) {
      return rec[lang].map((x) => String(x))
    }
    if (Array.isArray(rec.en)) return rec.en.map((x) => String(x))
    if (Array.isArray(rec.hi)) return rec.hi.map((x) => String(x))
  }
  return fallback
}

function CauseTag({ type, lang }: { type: CauseType; lang: string }) {
  const label = pickLocalized((CAUSE_LABELS as Record<string, unknown>)[type], lang, CAUSE_LABELS[type])
  return (
    <span className="rounded-md border border-primary/30 bg-secondary px-2 py-0.5 text-xs font-semibold text-primary">
      {label}
    </span>
  )
}

export function SymptomCheck() {
  const { t, lang } = useLanguage() as { t: Record<string, string>; lang?: string }
  const activeLang = lang && lang.trim().length > 0 ? lang : 'en'
  const ui = activeLang === 'hi' ? LABELS.hi : LABELS.en

  const [cropId, setCropId] = useState('potato')
  const [customName, setCustomName] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [selected, setSelected] = useState<string[]>(['spots'])

  const crop = (resolveCrop as (id: string, custom: string, lng?: string) => any)(
    cropId,
    customName,
    activeLang,
  )

  const cropDisplayName = pickLocalized(crop?.name, activeLang, String(crop?.name ?? ''))
  const matches = SYMPTOMS.filter((s) => selected.includes(s.id))

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const diseases = Array.isArray(crop?.diseases) ? crop.diseases : []

  const readout = [
    `${t.symptomCheck}. ${cropDisplayName}.`,
    ...matches.map((m) => {
      const mLabel = pickLocalized(m.label, activeLang, m.label)
      const causesText = m.causes.map((c) => pickLocalized(c.text, activeLang, c.text)).join('. ')
      const careText = pickLocalizedList(m.care, activeLang, m.care).join('. ')
      return `${mLabel}. ${ui.causeLabel}: ${causesText}. ${ui.careLabel}: ${careText}.`
    }),
    ...diseases.map((d: any) => {
      const dName = pickLocalized(d?.name, activeLang, String(d?.name ?? ''))
      const dCause = pickLocalized(d?.cause, activeLang, String(d?.cause ?? ''))
      const dSymptoms = pickLocalized(d?.symptoms, activeLang, String(d?.symptoms ?? ''))
      return `${dName}. ${ui.causeLabel}: ${dCause} ${ui.symptomsLabel}: ${dSymptoms}`
    }),
    t.disclaimer,
  ].join(' ')

  return (
    <section id="check" aria-labelledby="check-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-col gap-2">
          <h2 id="check-title" className="font-heading text-3xl font-bold text-foreground">
            {t.symptomCheck}
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            {ui.introPrefix}{' '}
            <span className="font-semibold text-foreground">{ui.introHighlight}</span>{' '}
            {ui.introSuffix}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="lg:col-span-2 lg:order-last">
            <AiDiagnosis
              photo={photo}
              cropName={cropDisplayName}
              symptoms={matches.map((m) => pickLocalized(m.label, activeLang, m.label))}
            />
          </div>

          <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5">
            <CropPicker
              idPrefix="check"
              cropId={cropId}
              customName={customName}
              onCropChange={setCropId}
              onCustomChange={setCustomName}
            />
            <PhotoInput value={photo} onChange={setPhoto} label={ui.photoLabel} />
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium text-foreground">{ui.whatDoYouSee}</legend>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((s) => {
                  const on = selected.includes(s.id)
                  const sLabel = pickLocalized(s.label, activeLang, s.label)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s.id)}
                      className={cn(
                        'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                        on
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-card text-foreground hover:bg-secondary',
                      )}
                    >
                      {sLabel}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-bold text-foreground">
                {ui.resultsFor} {cropDisplayName}
              </h3>
              <SpeakButton text={readout} />
            </div>

            {matches.length === 0 ? (
              <p className="text-sm text-muted-foreground">{ui.selectSymptom}</p>
            ) : (
              matches.map((m) => {
                const mLabel = pickLocalized(m.label, activeLang, m.label)
                const mCare = pickLocalizedList(m.care, activeLang, m.care)
                return (
                  <div key={m.id} className="flex flex-col gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                    <p className="font-semibold text-foreground">{mLabel}</p>
                    <div className="flex flex-col gap-2">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {ui.causesHeading}
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {m.causes.map((c, idx) => {
                          const cText = pickLocalized(c.text, activeLang, c.text)
                          return (
                            <li
                              key={`${cText}-${idx}`}
                              className="flex flex-wrap items-start gap-2 text-sm leading-relaxed text-foreground"
                            >
                              <CauseTag type={c.type} lang={activeLang} />
                              <span className="flex-1">{cText}</span>
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {ui.safeCareSteps}
                      </p>
                      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
                        {mCare.map((c, idx) => (
                          <li key={`${c}-${idx}`}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })
            )}

            <div role="note" className="flex gap-3 rounded-lg border border-accent bg-accent/15 p-4">
              <ShieldAlert className="size-5 shrink-0 text-foreground" aria-hidden />
              <p className="text-sm leading-relaxed text-foreground">{t.disclaimer}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <h3 className="font-heading text-xl font-bold text-foreground">
            {ui.commonDiseasesPrefix} {cropDisplayName} {ui.commonDiseasesSuffix}
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {diseases.map((d: any, dIdx: number) => {
              const dName = pickLocalized(d?.name, activeLang, String(d?.name ?? ''))
              const dCause = pickLocalized(d?.cause, activeLang, String(d?.cause ?? ''))
              const dSymptoms = pickLocalized(d?.symptoms, activeLang, String(d?.symptoms ?? ''))
              const dCare = pickLocalizedList(d?.care, activeLang, Array.isArray(d?.care) ? d.care : [])
              const dCauseTypes: CauseType[] = Array.isArray(d?.causeTypes) ? d.causeTypes : []

              return (
                <article
                  key={`${dName}-${dIdx}`}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-foreground">{dName}</h4>
                    <SpeakButton
                      text={`${dName}. ${ui.causeLabel}: ${dCause} ${ui.symptomsLabel}: ${dSymptoms} ${ui.careLabel}: ${dCare.join('. ')}.`}
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {dCauseTypes.map((ct, ctIdx) => (
                      <CauseTag key={`${ct}-${ctIdx}`} type={ct} lang={activeLang} />
                    ))}
                  </div>
                  <dl className="flex flex-col gap-2 text-sm">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {ui.causeLabel}
                      </dt>
                      <dd className="leading-relaxed text-foreground">{dCause}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {ui.symptomsLabel}
                      </dt>
                      <dd className="leading-relaxed text-foreground">{dSymptoms}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {ui.careLabel}
                      </dt>
                      <dd>
                        <ul className="flex list-disc flex-col gap-0.5 pl-5 leading-relaxed text-foreground">
                          {dCare.map((c, cIdx) => (
                            <li key={`${c}-${cIdx}`}>{c}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </dl>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}