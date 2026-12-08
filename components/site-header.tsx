'use client'

import { Languages, Sprout } from 'lucide-react'
import { LANGUAGES, type LangCode } from '@/lib/i18n'
import { useLanguage } from './language-provider'

export function SiteHeader() {
  const { lang, setLang, t } = useLanguage()
  const links = [
    { href: '#check', label: t.navCheck },
    { href: '#satellite', label: 'Satellite' },
    { href: '#crops', label: t.navCrops },
    { href: '#tracker', label: t.navTracker },
    { href: '#estimator', label: t.navEstimator },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sprout className="size-5" aria-hidden />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold tracking-tight text-foreground">Krishi Rakshak</span>
            <span className="text-xs text-muted-foreground">{t.tagline}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <label className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5">
          <Languages className="size-4 text-primary" aria-hidden />
          <span className="sr-only">Language</span>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as LangCode)}
            className="bg-transparent text-sm font-medium text-foreground focus:outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.native}
              </option>
            ))}
          </select>
        </label>
      </div>
    </header>
  )
}
