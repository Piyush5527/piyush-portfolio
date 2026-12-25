import { useSyncExternalStore } from 'react'
import { seasonForMonth } from '@/lib/season'

const currentSeason = () => seasonForMonth(new Date().getMonth())
// The visitor's date is unknown while prerendering, so the static HTML has no season.
const prerenderedSeason = () => null

function subscribe(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000)
  window.addEventListener('focus', onChange)
  return () => {
    window.clearInterval(timer)
    window.removeEventListener('focus', onChange)
  }
}

export function useCalendarSeason() {
  return useSyncExternalStore(subscribe, currentSeason, prerenderedSeason)
}
