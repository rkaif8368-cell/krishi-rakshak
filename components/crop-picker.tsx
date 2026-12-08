'use client'

import { CROPS, CUSTOM_CROP_ID } from '@/lib/crops'
import { useLanguage } from './language-provider'

export const fieldClass =
  'w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring'

const PICKER_LABELS = {
  en: {
    priorityGroup: 'Priority crops',
    otherGroup: 'Other crops',
    customOption: 'Other / custom plant…',
    customLabel: 'Plant / crop name',
    customPlaceholder: 'e.g. Brinjal, Chilli, Sugarcane, Banana',
  },
  hi: {
    priorityGroup: 'प्रमुख फसलें',
    otherGroup: 'अन्य फसलें',
    customOption: 'अन्य / कस्टम पौधा…',
    customLabel: 'पौधे / फसल का नाम',
    customPlaceholder: 'जैसे: बैंगन, मिर्च, गन्ना, केला',
  },
} as const

function pickLocalized(value: unknown, lang: string, fallback: string): string {
  if (typeof value === 'string') return value
  if (value && typeof value === 'object') {
    const rec = value as Record<string, unknown>
    if (typeof rec[lang] === 'string' && (rec[lang] as string).trim()) {
      return rec[lang] as string
    }
    if (typeof rec.en === 'string') return rec.en as string
    if (typeof rec.hi === 'string') return rec.hi as string
  }
  return fallback
}

function formatCropOption(crop: any, lang: string): string {
  const localizedName = pickLocalized(crop?.name, lang, String(crop?.name ?? ''))
  const hindiName = typeof crop?.hindi === 'string' && crop.hindi.trim() ? crop.hindi.trim() : ''

  if (lang === 'hi') {
    if (hindiName && localizedName && hindiName !== localizedName) {
      return `${hindiName} (${localizedName})`
    }
    return hindiName || localizedName
  }

  if (hindiName && localizedName && hindiName !== localizedName) {
    return `${localizedName} (${hindiName})`
  }
  return localizedName
}

export function CropPicker({
  idPrefix,
  cropId,
  customName,
  onCropChange,
  onCustomChange,
}: {
  idPrefix: string
  cropId: string
  customName: string
  onCropChange: (id: string) => void
  onCustomChange: (name: string) => void
}) {
  const { t, lang } = useLanguage() as { t: Record<string, string>; lang?: string }
  const activeLang = lang && lang.trim().length > 0 ? lang : 'en'
  const ui = activeLang === 'hi' ? PICKER_LABELS.hi : PICKER_LABELS.en

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-crop`} className="text-sm font-medium text-foreground">
          {t.selectCrop}
        </label>
        <select
          id={`${idPrefix}-crop`}
          value={cropId}
          onChange={(e) => onCropChange(e.target.value)}
          className={fieldClass}
        >
          <optgroup label={ui.priorityGroup}>
            {CROPS.filter((c) => c.priority).map((c) => (
              <option key={c.id} value={c.id}>
                {formatCropOption(c, activeLang)}
              </option>
            ))}
          </optgroup>
          <optgroup label={ui.otherGroup}>
            {CROPS.filter((c) => !c.priority).map((c) => (
              <option key={c.id} value={c.id}>
                {formatCropOption(c, activeLang)}
              </option>
            ))}
          </optgroup>
          <option value={CUSTOM_CROP_ID}>{ui.customOption}</option>
        </select>
      </div>
      {cropId === CUSTOM_CROP_ID && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-custom`} className="text-sm font-medium text-foreground">
            {ui.customLabel}
          </label>
          <input
            id={`${idPrefix}-custom`}
            value={customName}
            maxLength={60}
            onChange={(e) => onCustomChange(e.target.value)}
            placeholder={ui.customPlaceholder}
            className={fieldClass}
          />
        </div>
      )}
    </div>
  )
}