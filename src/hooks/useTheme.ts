import { useContext } from 'react'
import { themeContext } from '@/providers/theme-context'

export function useTheme() {
  const context = useContext(themeContext)
  if (!context) throw new Error('ThemeProvider is required')
  return context
}
