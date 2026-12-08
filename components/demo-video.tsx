'use client'

import { useState } from 'react'
import { CloudSun, Leaf, LineChart, VideoOff } from 'lucide-react'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

const POINTS = [
  { icon: Leaf, title: 'Leaf symptom check', text: 'Upload a leaf photo, mark what you see — like Leaf Spot — and learn what causes it, with safe first-step care.' },
  { icon: CloudSun, title: 'Weather-aware spray timing', text: 'Spray on calm, dry mornings or evenings. Each crop shows the weather and humidity that trigger its diseases.' },
  { icon: LineChart, title: 'Growth monitoring', text: 'Log every day from 1 to 120 with notes and photos, and see the stage your crop is in.' },
]

export function DemoVideo() {
  const { t } = useLanguage()
  const [missing, setMissing] = useState(false)
  const narration = POINTS.map((p) => `${p.title}. ${p.text}`).join(' ')

  return (
    <section aria-labelledby="demo-title" className="mx-auto max-w-6xl px-4 py-14">
      <div className="grid items-center gap-8 md:grid-cols-5">
        <div className="overflow-hidden rounded-xl border border-border bg-foreground md:col-span-3">
          {missing ? (
            <div className="flex aspect-video flex-col items-center justify-center gap-2 p-6 text-center text-background">
              <VideoOff className="size-8 opacity-70" aria-hidden />
              <p className="font-semibold">Demo video not found</p>
              <p className="text-sm opacity-70">
                Add <code className="rounded bg-background/15 px-1.5 py-0.5">public/assets/video_1.mp4</code> to play it here.
              </p>
            </div>
          ) : (
            <video
              controls
              preload="metadata"
              poster="/assets/banner.png"
              className="aspect-video w-full"
              onError={() => setMissing(true)}
            >
              <source src="/assets/video_1.mp4" type="video/mp4" onError={() => setMissing(true)} />
              Your browser does not support the video tag.
            </video>
          )}
        </div>

        <div className="flex flex-col gap-5 md:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 id="demo-title" className="font-heading text-2xl font-bold text-foreground">{t.demo}</h2>
            <SpeakButton text={narration} />
          </div>
          <ul className="flex flex-col gap-4">
            {POINTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold text-foreground">{title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
