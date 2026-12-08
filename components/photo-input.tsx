'use client'

import { useId, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { useLanguage } from './language-provider'

const MAX_BYTES = 5 * 1024 * 1024

export function PhotoInput({
  value,
  onChange,
  label,
}: {
  value: string | null
  onChange: (dataUrl: string | null) => void
  label?: string
}) {
  const { t } = useLanguage()
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)

  function handleFile(file: File | undefined) {
    setError(null)
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Please choose an image file.')
    if (file.size > MAX_BYTES) return setError('Image must be under 5 MB.')
    const reader = new FileReader()
    reader.onload = () => onChange(reader.result as string)
    reader.readAsDataURL(file)
  }

  function clear() {
    onChange(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">{label ?? t.uploadPhoto}</span>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Uploaded plant preview" className="aspect-video w-full object-cover" />
          <button
            type="button"
            onClick={clear}
            className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-foreground/80 text-background hover:bg-foreground"
            aria-label="Remove photo"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>
      ) : (
        <label
          htmlFor={id}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-card px-4 py-8 text-center transition-colors hover:border-primary hover:bg-secondary/60 focus-within:ring-2 focus-within:ring-ring"
        >
          <ImagePlus className="size-6 text-primary" aria-hidden />
          <span className="text-sm font-semibold text-foreground">{t.uploadPhoto}</span>
          <span className="text-xs text-muted-foreground">JPG or PNG, up to 5 MB</span>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </label>
      )}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
