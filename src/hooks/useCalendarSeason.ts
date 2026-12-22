import { useEffect, useState } from 'react'
import { seasonForMonth } from '@/lib/season'

const currentSeason = () => seasonForMonth(new Date().getMonth())

export function useCalendarSeason() {
  const [season, setSeason] = useState(currentSeason)

  useEffect(() => {
    const refresh = () => setSeason(currentSeason())
    const timer = window.setInterval(refresh, 60_000)
    window.addEventListener('focus', refresh)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  return season
}
