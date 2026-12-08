'use client'

import { useState } from 'react'
import { CalendarDays, Trash2 } from 'lucide-react'
import { growthStage, resolveCrop } from '@/lib/crops'
import { CropPicker, fieldClass } from './crop-picker'
import { PhotoInput } from './photo-input'
import { useLanguage } from './language-provider'
import { SpeakButton } from './speak-button'

type LogEntry = { id: string; crop: string; day: number; stage: string; note: string; photo: string | null }

const MAX_DAY = 120
const STAGE_MARKS = ['Germination', 'Vegetative', 'Active', 'Flowering', 'Maturity']

export function GrowthTracker() {
  const { t } = useLanguage()
  const [cropId, setCropId] = useState('cauliflower')
  const [customName, setCustomName] = useState('')
  const [day, setDay] = useState(21)
  const [note, setNote] = useState('')
  const [photo, setPhoto] = useState<string | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])

  const crop = resolveCrop(cropId, customName)
  const stage = growthStage(day, crop.durationDays)
  const progress = Math.min(100, (day / crop.durationDays) * 100)

  function addLog(e: React.FormEvent) {
    e.preventDefault()
    setLogs((prev) => [
      { id: crypto.randomUUID(), crop: crop.name, day, stage: stage.name, note: note.trim(), photo },
      ...prev,
    ])
    setNote('')
    setPhoto(null)
  }

  return (
    <section id="tracker" aria-labelledby="tracker-title" className="mx-auto max-w-6xl px-4 py-14">
      <div className="mb-8 flex flex-col gap-2">
        <h2 id="tracker-title" className="font-heading text-3xl font-bold text-foreground">{t.tracker}</h2>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Pick any crop or plant, move to today&apos;s day, and save a note with a photo. Your log builds a visual history of the field.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <form onSubmit={addLog} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 lg:col-span-3">
          <CropPicker idPrefix="tracker" cropId={cropId} customName={customName} onCropChange={setCropId} onCustomChange={setCustomName} />

          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <label htmlFor="tracker-day" className="text-sm font-medium text-foreground">{t.day}</label>
              <span className="font-heading text-3xl font-bold tabular-nums text-primary">
                {day}<span className="text-base font-medium text-muted-foreground"> / {MAX_DAY}</span>
              </span>
            </div>
            <input
              id="tracker-day"
              type="range"
              min={1}
              max={MAX_DAY}
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="h-2 overflow-hidden rounded-full bg-secondary" aria-hidden>
              <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground" aria-hidden>
              {STAGE_MARKS.map((s) => <span key={s}>{s}</span>)}
            </div>
          </div>

          <div className="rounded-lg bg-secondary p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{t.stage}</p>
              <SpeakButton text={`${crop.name}. ${t.day} ${day}. ${t.stage}: ${stage.name}. ${stage.care}`} />
            </div>
            <p className="mt-1 font-heading text-lg font-bold text-foreground">{stage.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground">{stage.care}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Typical duration for {crop.name}: ~{crop.durationDays} days · {t.water}: ~{crop.waterMmPerDay} mm/day
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="tracker-note" className="text-sm font-medium text-foreground">Day note</label>
              <textarea
                id="tracker-note"
                rows={5}
                maxLength={500}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. New leaves appeared, irrigated in the evening"
                className={`${fieldClass} resize-none`}
              />
            </div>
            <PhotoInput value={photo} onChange={setPhoto} />
          </div>

          <button
            type="submit"
            disabled={!note.trim() && !photo}
            className="rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t.addLog}
          </button>
        </form>

        <div className="flex flex-col gap-3 lg:col-span-2">
          <h3 className="font-heading text-lg font-bold text-foreground">Saved log ({logs.length})</h3>
          {logs.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border p-8 text-center">
              <CalendarDays className="size-6 text-muted-foreground" aria-hidden />
              <p className="text-sm text-muted-foreground">No entries yet. Add a note or photo to start your crop diary.</p>
            </div>
          ) : (
            <ol className="flex max-h-[42rem] flex-col gap-3 overflow-y-auto pr-1">
              {logs.map((log) => (
                <li key={log.id} className="flex gap-3 rounded-xl border border-border bg-card p-3">
                  {log.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={log.photo} alt={`${log.crop} on day ${log.day}`} className="size-20 shrink-0 rounded-md object-cover" />
                  ) : (
                    <div className="flex size-20 shrink-0 items-center justify-center rounded-md bg-secondary text-xs text-muted-foreground">No photo</div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-foreground">{log.crop} · {t.day} {log.day}</p>
                      <button
                        type="button"
                        onClick={() => setLogs((p) => p.filter((l) => l.id !== log.id))}
                        className="text-muted-foreground hover:text-destructive"
                        aria-label={`Delete log for day ${log.day}`}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </button>
                    </div>
                    <p className="text-xs font-medium text-primary">{log.stage}</p>
                    {log.note && <p className="text-sm leading-relaxed text-foreground break-words">{log.note}</p>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  )
}
