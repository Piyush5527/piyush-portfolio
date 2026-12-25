import { useCallback, useMemo, useRef, useSyncExternalStore, type ReactNode } from 'react'
import {
  activeTheme,
  applyTheme,
  storedTheme,
  systemTheme,
  themeContext,
  themeKey,
  type Theme,
} from './theme-context'

const prerenderedTheme = (): Theme => 'light'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const explicitPreference = useRef(false)
  const notify = useRef<() => void>(() => {})

  const subscribe = useCallback((onChange: () => void) => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystem = () => {
      if (explicitPreference.current || storedTheme()) return
      applyTheme(systemTheme())
      onChange()
    }
    notify.current = onChange
    media.addEventListener('change', followSystem)
    return () => media.removeEventListener('change', followSystem)
  }, [])
  const theme = useSyncExternalStore(subscribe, activeTheme, prerenderedTheme)

  const toggleTheme = useCallback(() => {
    const next = activeTheme() === 'dark' ? 'light' : 'dark'
    explicitPreference.current = true
    try {
      localStorage.setItem(themeKey, next)
    } catch {
      /* Preference still applies to this session. */
    }
    applyTheme(next)
    notify.current()
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])
  return <themeContext.Provider value={value}>{children}</themeContext.Provider>
}
