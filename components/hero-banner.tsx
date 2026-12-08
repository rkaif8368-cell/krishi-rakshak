'use client'

import { useRef, useState } from 'react'
import { ArrowDown, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

export function HeroBanner() {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const [muted, setMuted] = useState(true)
  const [paused, setPaused] = useState(false)

  const toggleSound = () => {
    const video = videoRef.current
    if (!video) return
    const next = !muted
    video.muted = next
    setMuted(next)
    if (!next && video.paused) {
      video.play().then(() => setPaused(false)).catch(() => {})
    }
  }

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().then(() => setPaused(false)).catch(() => {})
    } else {
      video.pause()
      setPaused(true)
    }
  }

  const controlClass =
    'inline-flex items-center gap-2 rounded-full bg-foreground/70 px-3.5 py-2 text-sm font-semibold text-background backdrop-blur-sm transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-6">
      <div className="relative overflow-hidden rounded-2xl bg-primary">
        {videoFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/assets/banner.jpg"
            alt="Green Indian farmland at sunrise with a farmer checking crops"
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src="/assets/video_1.mp4"
            poster="/assets/banner.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Krishi Rakshak introduction video"
            onError={() => setVideoFailed(true)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/40 to-foreground/10" aria-hidden />

        {!videoFailed && (
          <div className="absolute right-4 top-4 z-10 flex items-center gap-2 md:right-6 md:top-6">
            <button
              type="button"
              onClick={togglePlay}
              className={controlClass}
              aria-label={paused ? 'Play video' : 'Pause video'}
            >
              {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              className={controlClass}
              aria-pressed={!muted}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            >
              {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
              <span>{muted ? 'Sound on' : 'Sound off'}</span>
            </button>
          </div>
        )}

        <div className="relative flex min-h-96 flex-col justify-end gap-4 p-6 md:min-h-[32rem] md:p-10">
          <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
            Team Quantum Minds
          </span>
          <h1 className="max-w-2xl font-heading text-3xl font-bold leading-tight text-balance text-primary-foreground md:text-5xl">
            {t.heroTitle}
          </h1>
          <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/90 md:text-lg">{t.heroText}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#check"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-90"
            >
              {t.navCheck}
              <ArrowDown className="size-4" aria-hidden />
            </a>
            <SpeakButton text={`Krishi Rakshak. ${t.tagline}. ${t.heroTitle}. ${t.heroText}`} />
          </div>
        </div>
      </div>
    </section>
  )
}
