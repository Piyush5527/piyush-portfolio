import { useState } from 'react'

const storageKey = 'portfolio-particles-paused'

function storedPreference() {
  try {
    return typeof window !== 'undefined' && localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

export function useParticlePreference() {
  const [paused, setPaused] = useState(storedPreference)

  function toggle() {
    const next = !paused
    setPaused(next)
    try {
      localStorage.setItem(storageKey, String(next))
    } catch {
      /* Preference still applies to this session. */
    }
  }

  return { paused, toggle }
}
