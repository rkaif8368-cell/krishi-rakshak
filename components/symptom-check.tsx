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

function CauseTag({ type }: { type: CauseType }) {
  return (
    <span className="rounded-md border border-primary/30 bg-secondary px-2 py-0.5 text-xs font-semibold text-primary">
      {CAUSE_LABELS[type]}
    </span>
  )
}

export function SymptomCheck() {
  const { t } = useLanguage()
  const [cropId, setCropId] = useState('potato')
  const [customName, setCustomName] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [selected, setSelected] = useState<string[]>(['spots'])

  const crop = resolveCrop(cropId, customName)
  const matches = SYMPTOMS.filter((s) => selected.includes(s.id))

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const readout = [
    `${t.symptomCheck}. ${crop.name}.`,
    ...matches.map(
      (m) => `${m.label}. Kis kaaran se hota hai: ${m.causes.map((c) => c.text).join('. ')}. Care: ${m.care.join('. ')}.`,
    ),
    ...crop.diseases.map((d) => `${d.name}. Cause: ${d.cause} Symptoms: ${d.symptoms}`),
    t.disclaimer,
  ].join(' ')

  return (
    <section id="check" aria-labelledby="check-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-col gap-2">
          <h2 id="check-title" className="font-heading text-3xl font-bold text-foreground">{t.symptomCheck}</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Upload a leaf or plant photo, mark what you can see, and learn <span className="font-semibold text-foreground">kis kaaran se hota hai</span> — weather, humidity, overwatering, pests, nutrients, or pathogens — with safe first steps.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="lg:col-span-2 lg:order-last">
            <AiDiagnosis photo={photo} cropName={crop.name} symptoms={matches.map((m) => m.label)} />
          </div>
          <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5">
            <CropPicker idPrefix="check" cropId={cropId} customName={customName} onCropChange={setCropId} onCustomChange={setCustomName} />
            <PhotoInput value={photo} onChange={setPhoto} label="Leaf / plant photo" />
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium text-foreground">What do you see?</legend>
              <div className="flex flex-wrap gap-2">
                {SYMPTOMS.map((s) => {
                  const on = selected.includes(s.id)
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(s.id)}
                      className={cn(
                        'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
                        on ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground hover:bg-secondary',
                      )}
                    >
                      {s.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-bold text-foreground">Results for {crop.name}</h3>
              <SpeakButton text={readout} />
            </div>

            {matches.length === 0 ? (
              <p className="text-sm text-muted-foreground">Select at least one visible symptom to see possible causes.</p>
            ) : (
              matches.map((m) => (
                <div key={m.id} className="flex flex-col gap-3 border-b border-border pb-4 last:border-0 last:pb-0">
                  <p className="font-semibold text-foreground">{m.label}</p>
                  <div className="flex flex-col gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Kis kaaran se hota hai · Causes</p>
                    <ul className="flex flex-col gap-1.5">
                      {m.causes.map((c) => (
                        <li key={c.text} className="flex flex-wrap items-start gap-2 text-sm leading-relaxed text-foreground">
                          <CauseTag type={c.type} />
                          <span className="flex-1">{c.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Safe care steps</p>
                    <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
                      {m.care.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                </div>
              ))
            )}

            <div role="note" className="flex gap-3 rounded-lg border border-accent bg-accent/15 p-4">
              <ShieldAlert className="size-5 shrink-0 text-foreground" aria-hidden />
              <p className="text-sm leading-relaxed text-foreground">{t.disclaimer}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4">
          <h3 className="font-heading text-xl font-bold text-foreground">Common {crop.name} diseases &amp; their causes</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {crop.diseases.map((d) => (
              <article key={d.name} className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-foreground">{d.name}</h4>
                  <SpeakButton text={`${d.name}. Cause: ${d.cause} Symptoms: ${d.symptoms} Care: ${d.care.join('. ')}.`} />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {d.causeTypes.map((ct) => <CauseTag key={ct} type={ct} />)}
                </div>
                <dl className="flex flex-col gap-2 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-primary">Kis kaaran se</dt>
                    <dd className="leading-relaxed text-foreground">{d.cause}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-primary">Symptoms</dt>
                    <dd className="leading-relaxed text-foreground">{d.symptoms}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-primary">Care</dt>
                    <dd>
                      <ul className="flex list-disc flex-col gap-0.5 pl-5 leading-relaxed text-foreground">
                        {d.care.map((c) => <li key={c}>{c}</li>)}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
