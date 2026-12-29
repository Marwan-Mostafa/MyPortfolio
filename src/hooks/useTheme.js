import { useEffect, useState } from 'react'
import { read, save } from '../utils/storage.js'

// The header colour in each theme, also used for the browser's own toolbar.
const toolbar = { light: '#ffffff', dark: '#141920' }

function apply(theme) {
  const root = document.documentElement
  // Every colour changes at once, instead of each hover transition fading at its own speed.
  root.dataset.switching = ''
  root.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]').content = toolbar[theme]
  // Reading a style makes the browser apply the new colours before transitions come back.
  root.querySelectorAll('a, button, img, svg').forEach((element) => getComputedStyle(element).color)
  delete root.dataset.switching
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

  const chooseTheme = (next) => {
    apply(next)
    save('theme', next)
    setTheme(next)
  }

  return {
    theme,
    setTheme: chooseTheme,
    toggleTheme: () => chooseTheme(theme === 'dark' ? 'light' : 'dark'),
  }
}
