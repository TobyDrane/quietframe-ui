import { Moon, Sun } from 'lucide-react'

import { IconButton } from '../primitives/icon-button'
import { useTheme } from './theme-context'

export interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <IconButton
      label={isDark ? 'Use light theme' : 'Use dark theme'}
      className={className}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </IconButton>
  )
}
