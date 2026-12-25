import { createContext } from 'react'

export type Theme = 'light' | 'dark'
export const themeKey = 'portfolio-theme'
export const themeContext = createContext<{ theme: Theme; toggleTheme: () => void } | null>(null)

export function storedTheme(): Theme | undefined {
  try {
    const value = localStorage.getItem(themeKey)
    return value === 'light' || value === 'dark' ? value : undefined
  } catch {
    return undefined
  }
}
export function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function initialTheme(): Theme {
  return storedTheme() ?? systemTheme()
}
/** The root class set before first paint is the source of truth for the active theme. */
export function activeTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}
export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}
