import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  applyTheme,
  initialTheme,
  storedTheme,
  systemTheme,
  themeContext,
  themeKey,
} from './theme-context'

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(initialTheme)
  const explicitPreference = useRef(false)
  useEffect(() => {
    applyTheme(theme)
  }, [theme])
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => {
      if (!explicitPreference.current && !storedTheme()) setTheme(systemTheme())
    }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    explicitPreference.current = true
    try {
      localStorage.setItem(themeKey, next)
    } catch {
      /* Preference still applies to this session. */
    }
    applyTheme(next)
    setTheme(next)
  }
  return <themeContext.Provider value={{ theme, toggleTheme }}>{children}</themeContext.Provider>
}
