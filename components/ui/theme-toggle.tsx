'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import {
  applyTheme,
  getTheme,
  initTheme,
  resolveInitialTheme,
  THEME_EVENT,
  THEME_KEY,
  toggleTheme,
  type Theme,
} from '@/src/theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === 'undefined' ? 'dark' : getTheme()))

  useEffect(() => {
    initTheme()
    setTheme(getTheme())
    const sync = () => setTheme(getTheme())
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== THEME_KEY) return
      if (event.newValue === 'dark' || event.newValue === 'light') {
        applyTheme(event.newValue, false)
      } else {
        applyTheme(resolveInitialTheme(), false)
      }
      sync()
    }
    window.addEventListener(THEME_EVENT, sync)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(THEME_EVENT, sync)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(toggleTheme())}
      aria-label={label}
      title={label}
      data-theme-current={theme}
    >
      <span className="theme-toggle-icon" key={theme} aria-hidden="true">
        {isDark ? <Sun size={18} strokeWidth={2.4} /> : <Moon size={18} strokeWidth={2.4} />}
      </span>
    </button>
  )
}

export default ThemeToggle
