'use client'

import { CROPS, CUSTOM_CROP_ID } from '@/lib/crops'
import { useLanguage } from './language-provider'

export const fieldClass =
  'w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring'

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
  const { t } = useLanguage()
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idPrefix}-crop`} className="text-sm font-medium text-foreground">
          {t.selectCrop}
        </label>
        <select id={`${idPrefix}-crop`} value={cropId} onChange={(e) => onCropChange(e.target.value)} className={fieldClass}>
          <optgroup label="Priority crops">
            {CROPS.filter((c) => c.priority).map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.hindi})</option>
            ))}
          </optgroup>
          <optgroup label="Other crops">
            {CROPS.filter((c) => !c.priority).map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.hindi})</option>
            ))}
          </optgroup>
          <option value={CUSTOM_CROP_ID}>Other / custom plant…</option>
        </select>
      </div>
      {cropId === CUSTOM_CROP_ID && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${idPrefix}-custom`} className="text-sm font-medium text-foreground">Plant / crop name</label>
          <input
            id={`${idPrefix}-custom`}
            value={customName}
            maxLength={60}
            onChange={(e) => onCustomChange(e.target.value)}
            placeholder="e.g. Brinjal, Chilli, Sugarcane, Banana"
            className={fieldClass}
          />
        </div>
      )}
    </div>
  )
}
