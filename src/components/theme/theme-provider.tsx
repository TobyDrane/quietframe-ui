import * as React from 'react'

import { ThemeContext, type QuietframeTheme } from './theme-context'

export interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: QuietframeTheme
  storageKey?: string
  syncDocument?: boolean
}

function resolveTheme(theme: QuietframeTheme): 'light' | 'dark' {
  if (theme !== 'system') return theme
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'quietframe-theme',
  syncDocument = true,
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<QuietframeTheme>(() => {
    if (typeof window === 'undefined') return defaultTheme
    return (window.localStorage.getItem(storageKey) as QuietframeTheme | null) ?? defaultTheme
  })
  const [resolvedTheme, setResolvedTheme] = React.useState<'light' | 'dark'>(() => resolveTheme(theme))

  React.useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setResolvedTheme(resolveTheme(theme))
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [theme])

  React.useEffect(() => {
    if (!syncDocument) return
    document.documentElement.dataset.theme = resolvedTheme
  }, [resolvedTheme, syncDocument])

  const setTheme = React.useCallback((nextTheme: QuietframeTheme) => {
    setThemeState(nextTheme)
    window.localStorage.setItem(storageKey, nextTheme)
  }, [storageKey])

  const value = React.useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
