import * as React from 'react'

export type QuietframeTheme = 'light' | 'dark' | 'system'

export type ThemeContextValue = {
  theme: QuietframeTheme
  resolvedTheme: Exclude<QuietframeTheme, 'system'>
  setTheme: (theme: QuietframeTheme) => void
}

export const ThemeContext = React.createContext<ThemeContextValue | null>(null)

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
