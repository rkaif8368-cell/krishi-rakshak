'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LANGUAGES, T, type LangCode } from '@/lib/i18n'

const STORAGE_KEY = 'app_selected_lang'

type Ctx = {
  lang: LangCode
  setLang: (l: LangCode) => void
  t: (typeof T)['en']
  voice: string
}

const LanguageContext = createContext<Ctx | null>(null)

function isValidLangCode(value: unknown): value is LangCode {
  return typeof value === 'string' && LANGUAGES.some((l) => l.code === value)
}

function resolveVoiceForLang(lang: LangCode): string {
  const matched = LANGUAGES.find((l) => l.code === lang)
  if (matched?.voice && matched.voice.trim().length > 0) {
    return matched.voice
  }
  if (lang === 'hi') return 'hi-IN'
  if (lang === 'en') return 'en-IN'
  return `${lang}-IN`
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en')

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (isValidLangCode(saved)) {
        setLangState(saved)
      }
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const voice = useMemo(() => resolveVoiceForLang(lang), [lang])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = voice
    }
  }, [voice])

  const setLang = useCallback((l: LangCode) => {
    const nextLang: LangCode = isValidLangCode(l) ? l : 'en'
    if (typeof window !== 'undefined') {
      window.speechSynthesis?.cancel()
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLang)
      } catch {
        // Ignore storage write errors
      }
    }
    setLangState(nextLang)
  }, [])

  const translations = useMemo(() => {
    return (T as Record<string, (typeof T)['en']>)[lang] ?? T.en
  }, [lang])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: translations,
      voice,
    }),
    [lang, setLang, translations, voice],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}