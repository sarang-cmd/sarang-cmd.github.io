export type Theme = 'dark' | 'light'

export const THEME_KEY = 'sarang-theme'
export const THEME_EVENT = 'sarang-theme-change'

const THEME_COLORS: Record<Theme, string> = {
  light: '#f4f0e5',
  dark: '#131311',
}

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light'
}

function readStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(THEME_KEY)
    return isTheme(stored) ? stored : null
  } catch {
    return null
  }
}

function updateMetaThemeColor(theme: Theme) {
  if (typeof document === 'undefined') return
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.appendChild(meta)
  }
  meta.content = THEME_COLORS[theme]
}

/** The theme currently applied to the document. Falls back to dark. */
export function getTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  const current = document.documentElement.dataset.theme
  return isTheme(current) ? current : 'dark'
}

/** Stored choice first, then the system preference, then dark. */
export function resolveInitialTheme(): Theme {
  const stored = readStoredTheme()
  if (stored) return stored
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }
  return 'dark'
}

/** Apply a theme to the document. Persists only when the visitor chose it. */
export function applyTheme(theme: Theme, persist = false): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.theme = theme
  root.style.colorScheme = theme
  updateMetaThemeColor(theme)
  if (persist) {
    try {
      window.localStorage.setItem(THEME_KEY, theme)
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
  }
}

/** Flip the current theme, persist it, and notify listeners. */
export function toggleTheme(): Theme {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark'
  applyTheme(next, true)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<Theme>(THEME_EVENT, { detail: next }))
  }
  return next
}

/**
 * Called once on mount. The inline script in index.html already sets
 * data-theme before first paint; this keeps color-scheme and the
 * theme-color meta tag in sync without overwriting a stored choice.
 */
export function initTheme(): void {
  if (typeof document === 'undefined') return
  const current = document.documentElement.dataset.theme
  const theme = isTheme(current) ? current : resolveInitialTheme()
  applyTheme(theme, false)
}
