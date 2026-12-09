import { LanguageProvider } from '@/components/language-provider'
import { SiteHeader } from '@/components/site-header'
import { HeroBanner } from '@/components/hero-banner'
import { SatelliteMonitoring } from '@/components/satellite-monitoring'
import { PriorityCrops } from '@/components/priority-crops'
import { GrowthTracker } from '@/components/growth-tracker'
import { SymptomCheck } from '@/components/symptom-check'
import { InputEstimator } from '@/components/input-estimator'

export default function Home() {
  return (
    <LanguageProvider>
      <SiteHeader />
      <main>
        <HeroBanner />
        <SymptomCheck />
        <SatelliteMonitoring />
        <PriorityCrops />
        <GrowthTracker />
        <InputEstimator />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            <span className="font-semibold text-foreground">Krishi Rakshak</span> — built by Team Quantum Minds
          </p>
          <p>Advisory tool. Always consult your local Krishi Vigyan Kendra.</p>
        </div>
      </footer>
    </LanguageProvider>
  )
}