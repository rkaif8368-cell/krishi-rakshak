'use client'

import Image from 'next/image'
import { CROPS } from '@/lib/crops'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

const UI_TEXT = {
  en: {
    description:
      'Cauliflower, Potato, Rice, and Wheat come first. Every other crop or plant — including your own custom entry — works across the tracker, symptom check, and estimator.',
    growthCycle: 'Growth cycle',
    alsoSupported: 'Also supported:',
    customPlant: '+ any custom plant',
    altSuffix: 'crop in the field',
  },
  hi: {
    description:
      'फूलगोभी, आलू, धान और गेहूं प्राथमिकता में हैं। बाकी सभी फसलें या पौधे — आपके द्वारा जोड़े गए कस्टम पौधे सहित — ट्रैकर, लक्षण जांच और अनुमानक में काम करते हैं।',
    growthCycle: 'वृद्धि चक्र',
    alsoSupported: 'अन्य समर्थित फसलें:',
    customPlant: '+ कोई भी अन्य पौधा',
    altSuffix: 'फसल खेत में',
  },
} as const

function pickText(value: unknown, lang: 'en' | 'hi', fallback = ''): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>
    if (typeof rec[lang] === 'string') return rec[lang] as string
    if (typeof rec.en === 'string') return rec.en as string
    if (typeof rec.hi === 'string') return rec.hi as string
  }
  return fallback
}

export function PriorityCrops() {
  const { t, lang } = useLanguage() as { t: Record<string, string>; lang?: string }
  const activeLang: 'en' | 'hi' = lang === 'hi' ? 'hi' : 'en'
  const ui = UI_TEXT[activeLang]

  const priority = CROPS.filter((c) => c.priority)
  const others = CROPS.filter((c) => !c.priority)

  return (
    <section id="crops" aria-labelledby="crops-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
        <div className="flex flex-col gap-2">
          <h2 id="crops-title" className="font-heading text-3xl font-bold text-foreground">
            {t.priorityCrops}
          </h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{ui.description}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {priority.map((c) => {
            const cropTitle = activeLang === 'hi' && c.hindi ? `${c.name} (${c.hindi})` : c.name
            const soil = pickText(c.soil, activeLang)
            const temperature = pickText(c.temperature, activeLang)
            const environment = pickText(c.environment, activeLang)
            const cycle = pickText(c.cycle, activeLang)
            const needs = pickText(c.needs, activeLang)

            const rows: [string, string][] = [
              [t.soil, soil],
              [t.temperature, temperature],
              [t.environment, environment],
              [ui.growthCycle, cycle],
              [t.needs, needs],
            ]

            const speechText = [
              `${cropTitle}.`,
              `${t.soil}: ${soil}.`,
              `${t.temperature}: ${temperature}.`,
              `${t.environment}: ${environment}.`,
              `${ui.growthCycle}: ${cycle}.`,
              `${t.needs}: ${needs}.`,
            ].join(' ')

            return (
              <article key={c.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={c.image!}
                    alt={`${cropTitle} ${ui.altSuffix}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-heading text-lg font-bold text-foreground">{c.name}</h3>
                    <span className="text-sm text-muted-foreground">{c.hindi}</span>
                  </div>
                  <dl className="flex flex-col gap-2 text-sm">
                    {rows.map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-primary">{k}</dt>
                        <dd className="leading-relaxed text-foreground">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <SpeakButton className="mt-auto w-fit" text={speechText} />
                </div>
              </article>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-foreground">{ui.alsoSupported}</span>
          {others.map((c) => (
            <span key={c.id} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">
              {activeLang === 'hi' && c.hindi ? `${c.name} (${c.hindi})` : c.name}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-primary px-3 py-1 text-sm font-medium text-primary">
            {ui.customPlant}
          </span>
        </div>
      </div>
    </section>
  )
}