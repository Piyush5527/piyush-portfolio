import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export function RouteEffects() {
  const location = useLocation()
  const navigation = useNavigationType()
  const previous = useRef<string | null>(null)
  useEffect(() => {
    const id = location.hash.slice(1)
    const frame = requestAnimationFrame(() => {
      if (id) {
        const target = document.getElementById(id)
        target?.focus({ preventScroll: true })
        const smooth =
          previous.current !== null &&
          navigation !== 'POP' &&
          !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target?.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
      } else if (previous.current !== null && previous.current !== location.pathname) {
        if (navigation !== 'POP') window.scrollTo(0, 0)
        document.getElementById('main-content')?.focus({ preventScroll: true })
      }
      previous.current = location.pathname
    })
    return () => cancelAnimationFrame(frame)
  }, [location, navigation])
  return null
}
