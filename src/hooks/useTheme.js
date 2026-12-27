import { useState } from 'react'
import { save } from '../utils/storage.js'

// index.html sets data-theme before the first paint, from the saved choice or the system setting.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    save('theme', next)
    setTheme(next)
  }

  return { theme, toggleTheme }
}
