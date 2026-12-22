import { useEffect, useState } from 'react'
import { isSeasonMode, seasonForMonth, type SeasonMode } from '@/lib/season'

const storageKey = 'portfolio-season-mode'
const currentSeason = () => seasonForMonth(new Date().getMonth())

export function useSeasonPreference() {
  const [mode, setMode] = useState<SeasonMode>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey)
      return isSeasonMode(saved) ? saved : 'auto'
    } catch {
      return 'auto'
    }
  })
  const [automaticSeason, setAutomaticSeason] = useState(currentSeason)

  useEffect(() => {
    const refresh = () => setAutomaticSeason(currentSeason())
    const timer = window.setInterval(refresh, 60_000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  function selectMode(next: SeasonMode) {
    setMode(next)
    setAutomaticSeason(currentSeason())
    try {
      window.localStorage.setItem(storageKey, next)
    } catch {
      /* Storage may be disabled. */
    }
  }

  return { mode, season: mode === 'auto' ? automaticSeason : mode, selectMode }
}
