import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} })

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  const stored = localStorage.getItem('theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'dark'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('light', theme === 'light')
    localStorage.setItem('theme', theme)
  }, [theme])

  // Massive circular-wipe transition using the View Transitions API.
  const toggleTheme = useCallback((event) => {
    const root = document.documentElement
    const canAnimate =
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!canAnimate) {
      setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
      return
    }

    // Anchor the wipe at the click point (or centre of the button).
    const x = event?.clientX ?? window.innerWidth / 2
    const y = event?.clientY ?? 80
    root.style.setProperty('--theme-x', `${x}px`)
    root.style.setProperty('--theme-y', `${y}px`)

    root.classList.add('theme-anim')
    const transition = document.startViewTransition(() => {
      setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
    })
    transition.finished.finally(() => root.classList.remove('theme-anim'))
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
