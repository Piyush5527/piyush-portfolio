export type Season = 'winter' | 'autumn'

export function seasonForMonth(month: number): Season | null {
  if (month === 11 || month <= 1) return 'winter'
  if (month === 9 || month === 10) return 'autumn'
  return null
}
