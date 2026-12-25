import type { Unit } from './fleet.ts'

// The URL and catalogue always use metres. Preserve the typed decimal until
// the buyer applies a filter or deliberately switches units.
export function parseLengthInput(value: string, unit: Unit): string | null {
  const normalized = value.trim().replace(',', '.')
  if (!normalized) return ''
  if (!/^(?:\d{1,5}(?:\.\d{0,6})?|\.\d{1,6})$/.test(normalized)) return null
  const metres = Number(normalized) * (unit === 'ft' ? 0.3048 : 1)
  if (metres > 9999 || (metres > 0 && metres < 0.000001)) return null
  return String(Number(metres.toFixed(6)))
}

export function displayLengthInput(metres: string, unit: Unit) {
  if (!metres || unit === 'm') return metres
  return String(Number((Number(metres) / 0.3048).toFixed(4)))
}
