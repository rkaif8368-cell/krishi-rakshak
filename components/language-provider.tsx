'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { LANGUAGES, T, type LangCode } from '@/lib/i18n'

type Ctx = {
  lang: LangCode
  setLang: (l: LangCode) => void
  t: (typeof T)['en']
  voice: string
}

const LanguageContext = createContext<Ctx | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en')
  const voice = LANGUAGES.find((l) => l.code === lang)?.voice ?? 'en-IN'

  useEffect(() => {
    document.documentElement.lang = voice
  }, [voice])

  const setLang = useCallback((l: LangCode) => {
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel()
    setLangState(l)
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: T[lang], voice }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
