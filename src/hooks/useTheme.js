import { useEffect, useState } from 'react'
import { read, save } from '../utils/storage.js'

// The header colour in each theme, also used for the browser's own toolbar.
const toolbar = { light: '#ffffff', dark: '#121a33' }

function apply(theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content = toolbar[theme]
}

// index.html sets data-theme before the first paint, from the saved choice or the system setting.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  // Until the visitor picks a theme, keep following the system setting.
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const follow = () => {
      if (read('theme')) return
      const next = system.matches ? 'dark' : 'light'
      apply(next)
      setTheme(next)
    }
    system.addEventListener('change', follow)
    return () => system.removeEventListener('change', follow)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    apply(next)
    save('theme', next)
    setTheme(next)
  }

  return { theme, toggleTheme }
}
