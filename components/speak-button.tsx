'use client'

import { useEffect, useState } from 'react'
import { Volume2, Square } from 'lucide-react'
import { useLanguage } from './language-provider'
import { cn } from '@/lib/utils'

export function SpeakButton({ text, className }: { text: string; className?: string }) {
  const { t, voice } = useLanguage()
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  function toggle() {
    const synth = window.speechSynthesis
    if (!synth) return
    if (speaking) {
      synth.cancel()
      setSpeaking(false)
      return
    }
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = voice
    const prefix = voice.split('-')[0]
    const match =
      synth.getVoices().find((v) => v.lang === voice) ??
      synth.getVoices().find((v) => v.lang.startsWith(prefix))
    if (match) u.voice = match
    u.rate = 0.95
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    setSpeaking(true)
    synth.speak(u)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={speaking}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        speaking && 'border-primary bg-primary text-primary-foreground hover:bg-primary/90',
        className,
      )}
    >
      {speaking ? <Square className="size-3.5" aria-hidden /> : <Volume2 className="size-3.5" aria-hidden />}
      {speaking ? t.stop : t.listen}
    </button>
  )
}
