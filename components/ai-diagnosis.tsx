'use client'

import { useEffect, useState, type ChangeEvent } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, ScanSearch, Upload } from 'lucide-react'
import type { Diagnosis } from '@/app/api/diagnose/route'
import { CAUSE_LABELS } from '@/lib/crops'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'
import { cn } from '@/lib/utils'

const MAX_SIDE = 1280

function downscale(dataUrl: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      const ctx = canvas.getContext('2d')
      if (!ctx) return resolve(dataUrl)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}

const SEVERITY_STYLE: Record<Diagnosis['severity'], string> = {
  none: 'bg-secondary text-primary',
  mild: 'bg-accent/25 text-foreground',
  moderate: 'bg-accent text-accent-foreground',
  severe: 'bg-destructive text-primary-foreground',
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs font-semibold uppercase tracking-wide text-primary">{title}</p>
      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-relaxed text-foreground">
        {items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}

type AiDiagnosisProps = {
  photo?: string | null
  cropName?: string
  symptoms?: string[]
}

export function AiDiagnosis({ photo = null, cropName = 'crop', symptoms = [] }: AiDiagnosisProps) {
  const { lang } = useLanguage()
  const [localPhoto, setLocalPhoto] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<Diagnosis | null>(null)

  useEffect(() => {
    if (photo) {
      setLocalPhoto(photo)
      setError(null)
    }
  }, [photo])

  const activePhoto = photo ?? localPhoto

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setError(null)
    setResult(null)
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLocalPhoto(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  async function analyse() {
    if (!activePhoto) return
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const image = await downscale(activePhoto)
      const res = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, cropName, symptoms, lang }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Analysis failed.')
      setResult(data as Diagnosis)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Analysis failed.')
    } finally {
      setLoading(false)
    }
  }

  const readout = result
    ? [
        result.diagnosis,
        `Confidence ${result.confidence}. Severity ${result.severity}.`,
        `Kis kaaran se hota hai: ${result.causes.join('. ')}.`,
        `Treatment: ${result.treatment.join('. ')}.`,
        `Prevention: ${result.prevention.join('. ')}.`,
      ].join(' ')
    : ''

  return (
    <div className="flex flex-col gap-4 rounded-xl border-2 border-primary bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <ScanSearch className="size-5" aria-hidden />
          </span>
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground">AI Photo Diagnosis</h3>
            <p className="text-sm text-muted-foreground">Detects disease, pest, or deficiency from your {cropName} photo</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!photo && (
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-primary px-3 py-2 text-sm font-medium text-primary hover:bg-secondary">
              <Upload className="size-4" aria-hidden />
              <span>{activePhoto ? 'Change photo' : 'Upload photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          )}

          <button
            type="button"
            onClick={analyse}
            disabled={!activePhoto || loading}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ScanSearch className="size-4" aria-hidden />}
            {loading ? 'Analysing photo…' : 'Diagnose photo'}
          </button>
        </div>
      </div>

      {activePhoto && (
        <div className="overflow-hidden rounded-lg border bg-secondary/40 p-2">
          <img
            src={activePhoto}
            alt={`${cropName} sample`}
            className="max-h-56 w-auto rounded object-contain"
          />
        </div>
      )}

      {!activePhoto && !result && (
        <p className="rounded-lg bg-secondary px-4 py-3 text-sm leading-relaxed text-foreground">
          Upload a clear, close-up photo of the affected leaf, stem, or fruit above. Daylight, one leaf in focus, both sides if possible.
        </p>
      )}

      <div aria-live="polite" className="flex flex-col gap-4">
        {error && (
          <p role="alert" className="flex items-center gap-2 rounded-lg border border-destructive px-4 py-3 text-sm text-destructive">
            <AlertTriangle className="size-4 shrink-0" aria-hidden /> {error}
          </p>
        )}

        {result && !result.isPlant && (
          <p className="rounded-lg bg-accent/20 px-4 py-3 text-sm text-foreground">
            This photo does not look like a plant. Please upload a close-up of the affected leaf or plant.
          </p>
        )}

        {result && result.isPlant && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-lg bg-secondary p-4">
              <div className="flex items-start gap-3">
                {result.healthy ? (
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-primary" aria-hidden />
                ) : (
                  <AlertTriangle className="mt-0.5 size-6 shrink-0 text-destructive" aria-hidden />
                )}
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Most likely</p>
                  <p className="font-heading text-xl font-bold text-foreground text-balance">{result.diagnosis}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="rounded-md bg-card px-2 py-0.5 text-xs font-semibold text-foreground">Confidence: {result.confidence}</span>
                    <span className={cn('rounded-md px-2 py-0.5 text-xs font-semibold capitalize', SEVERITY_STYLE[result.severity])}>
                      Severity: {result.severity}
                    </span>
                    {result.causeTypes.map((c) => (
                      <span key={c} className="rounded-md border border-primary/30 bg-card px-2 py-0.5 text-xs font-semibold text-primary">
                        {CAUSE_LABELS[c]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <SpeakButton text={readout} />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <List title="What the photo shows" items={result.whatISee} />
              <List title="Kis kaaran se hota hai · Causes" items={result.causes} />
              <List title="Treatment · first steps" items={result.treatment} />
              <List title="Prevention" items={result.prevention} />
            </div>

            {result.spreadRisk && (
              <p className="text-sm leading-relaxed text-foreground">
                <span className="font-semibold">Spread risk: </span>{result.spreadRisk}
              </p>
            )}
            {result.alternatives.length > 0 && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Could also be: </span>{result.alternatives.join(', ')}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}