export type Season = 'winter' | 'summer' | 'rainy' | 'autumn'

export function seasonForMonth(month: number): Season {
  if (month === 11 || month <= 1) return 'winter'
  if (month <= 4) return 'summer'
  if (month <= 8) return 'rainy'
  return 'autumn'
}
