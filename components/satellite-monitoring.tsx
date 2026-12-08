'use client'

import { useState } from 'react'
import Image from 'next/image'
import { BellRing, Leaf, Radar, Satellite } from 'lucide-react'
import { SpeakButton } from './speak-button'
import { cn } from '@/lib/utils'

type Risk = 'low' | 'watch' | 'high'

type Zone = {
  id: string
  crop: string
  ndvi: number
  moisture: number
  risk: Risk
  forecast: string
  leadDays: number | null
  action: string
}

const ZONES: Zone[] = [
  { id: 'A1', crop: 'Rice', ndvi: 0.78, moisture: 64, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
  { id: 'A2', crop: 'Rice', ndvi: 0.61, moisture: 81, risk: 'watch', forecast: 'Blast risk rising with humidity', leadDays: 12, action: 'Avoid extra nitrogen; scout leaves for diamond spots.' },
  { id: 'A3', crop: 'Wheat', ndvi: 0.72, moisture: 42, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
  { id: 'A4', crop: 'Wheat', ndvi: 0.54, moisture: 29, risk: 'watch', forecast: 'Moisture stress, possible yellow rust', leadDays: 10, action: 'Irrigate lightly; check for yellow stripes on leaves.' },
  { id: 'B1', crop: 'Potato', ndvi: 0.41, moisture: 88, risk: 'high', forecast: 'Late blight outbreak likely', leadDays: 7, action: 'Stop evening irrigation; apply preventive spray after confirming with KVK.' },
  { id: 'B2', crop: 'Potato', ndvi: 0.58, moisture: 76, risk: 'watch', forecast: 'Early blight spread from B1', leadDays: 9, action: 'Remove lower infected leaves; improve drainage.' },
  { id: 'B3', crop: 'Cauliflower', ndvi: 0.69, moisture: 55, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
  { id: 'B4', crop: 'Cauliflower', ndvi: 0.47, moisture: 83, risk: 'high', forecast: 'Black rot / downy mildew risk', leadDays: 8, action: 'Reduce overhead watering; remove yellow V-shaped leaves.' },
  { id: 'C1', crop: 'Rice', ndvi: 0.74, moisture: 70, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
  { id: 'C2', crop: 'Wheat', ndvi: 0.66, moisture: 38, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
  { id: 'C3', crop: 'Potato', ndvi: 0.63, moisture: 61, risk: 'watch', forecast: 'Aphid pressure building', leadDays: 14, action: 'Install yellow sticky traps; scout leaf undersides.' },
  { id: 'C4', crop: 'Cauliflower', ndvi: 0.71, moisture: 52, risk: 'low', forecast: 'Healthy canopy', leadDays: null, action: 'Continue normal care.' },
]

const RISK_STYLE: Record<Risk, { cell: string; badge: string; label: string }> = {
  low: { cell: 'bg-primary/25 hover:bg-primary/40', badge: 'bg-secondary text-primary', label: 'Healthy' },
  watch: { cell: 'bg-accent/45 hover:bg-accent/60', badge: 'bg-accent text-accent-foreground', label: 'Watch' },
  high: { cell: 'bg-destructive/55 hover:bg-destructive/70', badge: 'bg-destructive text-primary-foreground', label: 'High risk' },
}

const STEPS = [
  { icon: Radar, title: 'Early detection', body: '7–14 day outbreak lead time, before damage is visible from the ground.' },
  { icon: Leaf, title: 'NDVI scans', body: 'Multispectral imaging tracks chlorophyll and moisture shifts across every plot.' },
  { icon: BellRing, title: 'Zone alerts', body: 'Pinpoints high-risk farm plots so you act preventively, not reactively.' },
]

export function SatelliteMonitoring() {
  const [selectedId, setSelectedId] = useState('B1')
  const zone = ZONES.find((z) => z.id === selectedId) ?? ZONES[0]
  const alerts = ZONES.filter((z) => z.risk !== 'low').sort((a, b) => (a.leadDays ?? 99) - (b.leadDays ?? 99))
  const style = RISK_STYLE[zone.risk]

  const readout = `Zone ${zone.id}, ${zone.crop}. ${style.label}. NDVI ${zone.ndvi}. Soil moisture ${zone.moisture} percent. ${zone.forecast}${zone.leadDays ? ` in about ${zone.leadDays} days` : ''}. ${zone.action}`

  return (
    <section id="satellite" aria-labelledby="satellite-title">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
            <Satellite className="size-3.5" aria-hidden /> Core solution 02
          </span>
          <h2 id="satellite-title" className="font-heading text-3xl font-bold text-foreground">Predictive Satellite Monitoring</h2>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">
            Multispectral imaging continuously scans farm zones, detecting crop stress invisible from the ground — up to{' '}
            <span className="font-semibold text-foreground">7–14 days before visible damage</span>.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="flex flex-col gap-3 lg:col-span-3">
            <div className="relative overflow-hidden rounded-xl border border-border">
              <Image
                src="/assets/satellite-farm.png"
                alt="Satellite view of farm plots divided into monitoring zones"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 grid grid-cols-4 grid-rows-3" role="group" aria-label="Farm zones">
                {ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setSelectedId(z.id)}
                    aria-pressed={z.id === selectedId}
                    aria-label={`Zone ${z.id}, ${z.crop}, ${RISK_STYLE[z.risk].label}`}
                    className={cn(
                      'flex items-start justify-start border border-background/40 p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-background',
                      RISK_STYLE[z.risk].cell,
                      z.id === selectedId && 'ring-4 ring-inset ring-background',
                    )}
                  >
                    <span className="rounded bg-foreground/75 px-1.5 py-0.5 font-mono text-xs font-semibold text-background">{z.id}</span>
                  </button>
                ))}
              </div>
              <span className="absolute bottom-2 right-2 rounded bg-foreground/75 px-2 py-1 text-xs font-medium text-background">
                Demo scan · simulated NDVI
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              {(Object.keys(RISK_STYLE) as Risk[]).map((r) => (
                <span key={r} className="flex items-center gap-1.5">
                  <span className={cn('size-3 rounded-sm', RISK_STYLE[r].cell)} aria-hidden /> {RISK_STYLE[r].label}
                </span>
              ))}
              <span>Tap a zone to see its scan</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5" aria-live="polite">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Zone {zone.id}</p>
                  <h3 className="font-heading text-xl font-bold text-foreground">{zone.crop}</h3>
                </div>
                <span className={cn('rounded-md px-2 py-1 text-xs font-semibold', style.badge)}>{style.label}</span>
              </div>
              <dl className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-secondary p-3">
                  <dt className="text-xs font-medium text-muted-foreground">NDVI</dt>
                  <dd className="font-heading text-2xl font-bold text-foreground">{zone.ndvi.toFixed(2)}</dd>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden>
                    <div className="h-full bg-primary" style={{ width: `${zone.ndvi * 100}%` }} />
                  </div>
                </div>
                <div className="rounded-lg bg-secondary p-3">
                  <dt className="text-xs font-medium text-muted-foreground">Soil moisture</dt>
                  <dd className="font-heading text-2xl font-bold text-foreground">{zone.moisture}%</dd>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden>
                    <div className="h-full bg-accent" style={{ width: `${zone.moisture}%` }} />
                  </div>
                </div>
              </dl>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Forecast</p>
                <p className="text-sm leading-relaxed text-foreground">
                  {zone.forecast}
                  {zone.leadDays && <span className="font-semibold"> · in ~{zone.leadDays} days</span>}
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Act now</p>
                <p className="text-sm leading-relaxed text-foreground">{zone.action}</p>
              </div>
              <SpeakButton text={readout} />
            </div>

            <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <BellRing className="size-4 text-destructive" aria-hidden /> Zone alerts ({alerts.length})
              </h3>
              <ul className="flex flex-col">
                {alerts.map((a) => (
                  <li key={a.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(a.id)}
                      className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-secondary"
                    >
                      <span className="flex items-center gap-2">
                        <span className={cn('size-2 rounded-full', a.risk === 'high' ? 'bg-destructive' : 'bg-accent')} aria-hidden />
                        <span className="font-mono text-xs font-semibold text-muted-foreground">{a.id}</span>
                        <span className="text-foreground">{a.forecast}</span>
                      </span>
                      <span className="shrink-0 text-xs font-semibold text-muted-foreground">{a.leadDays}d</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex gap-3 rounded-xl border border-border bg-card p-5">
              <Icon className="size-5 shrink-0 text-primary" aria-hidden />
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
