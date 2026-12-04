import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} })

/* Light unless the visitor has picked a theme with the toggle. The inline
   script in index.html reads the same key before the page is drawn. The old
   'theme' key is ignored: it was saved on every visit, chosen or not. */
const STORAGE_KEY = 'theme-choice'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light'
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

const save = (theme) => {
  try { localStorage.setItem(STORAGE_KEY, theme) } catch { /* storage blocked */ }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('light', theme === 'light')
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'light' ? '#f8fafc' : '#05070d')
  }, [theme])

  // Massive circular-wipe transition using the View Transitions API.
  const toggleTheme = useCallback((event) => {
    const root = document.documentElement
    const next = theme === 'dark' ? 'light' : 'dark'
    save(next)
    const canAnimate =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canAnimate) {
      setTheme(next)
      return
    }

    // Anchor the wipe at the click point (or centre of the button).
    const x = event?.clientX ?? window.innerWidth / 2
    const y = event?.clientY ?? 80
    root.style.setProperty('--theme-x', `${x}px`)
    root.style.setProperty('--theme-y', `${y}px`)

    root.classList.add('theme-anim')
    const transition = document.startViewTransition(() => {
      setTheme(next)
    })
    transition.finished.finally(() => root.classList.remove('theme-anim'))
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
