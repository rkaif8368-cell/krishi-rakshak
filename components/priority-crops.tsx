'use client'

import Image from 'next/image'
import { CROPS } from '@/lib/crops'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

export function PriorityCrops() {
  const { t } = useLanguage()
  const priority = CROPS.filter((c) => c.priority)
  const others = CROPS.filter((c) => !c.priority)

  return (
    <section id="crops" aria-labelledby="crops-title" className="border-y border-border bg-secondary/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14">
        <div className="flex flex-col gap-2">
          <h2 id="crops-title" className="font-heading text-3xl font-bold text-foreground">{t.priorityCrops}</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Cauliflower, Potato, Rice, and Wheat come first. Every other crop or plant — including your own custom entry — works across the tracker, symptom check, and estimator.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {priority.map((c) => (
            <article key={c.id} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[4/3]">
                <Image src={c.image!} alt={`${c.name} crop in the field`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-bold text-foreground">{c.name}</h3>
                  <span className="text-sm text-muted-foreground">{c.hindi}</span>
                </div>
                <dl className="flex flex-col gap-2 text-sm">
                  {[
                    [t.soil, c.soil],
                    [t.temperature, c.temperature],
                    [t.environment, c.environment],
                    ['Growth cycle', c.cycle],
                    [t.needs, c.needs],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">{k}</dt>
                      <dd className="leading-relaxed text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
                <SpeakButton
                  className="mt-auto w-fit"
                  text={`${c.name}. ${t.soil}: ${c.soil}. ${t.temperature}: ${c.temperature}. ${t.environment}: ${c.environment}. Growth cycle: ${c.cycle}. ${t.needs}: ${c.needs}.`}
                />
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-foreground">Also supported:</span>
          {others.map((c) => (
            <span key={c.id} className="rounded-full border border-border bg-card px-3 py-1 text-sm text-foreground">
              {c.name}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-primary px-3 py-1 text-sm font-medium text-primary">
            + any custom plant
          </span>
        </div>
      </div>
    </section>
  )
}
