import { useLayoutEffect, useRef, useState } from 'react'
import { save } from '../utils/storage.js'
import { LanguageContext } from './language.js'
import { strings } from './strings.js'

export default function LanguageProvider({ children }) {
  // index.html sets <html lang> from the saved choice before React starts.
  const [lang, setLang] = useState(() => (document.documentElement.lang === 'ar' ? 'ar' : 'en'))

  const reading = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = strings[lang].pageTitle

    // Text heights differ between languages, so put the visitor back where they were reading.
    if (!reading.current) return
    const { section, top, height } = reading.current
    const box = section.getBoundingClientRect()
    const wanted = top >= 0 ? top : (top * box.height) / height
    window.scrollBy({ top: box.top - wanted, behavior: 'instant' })
    reading.current = null
  }, [lang])

  const value = {
    lang,
    t: strings[lang],
    // Content is either one string for both languages or { en, ar }.
    pick: (text) => (typeof text === 'string' ? text : text[lang]),
    toggleLanguage: () => {
      const next = lang === 'en' ? 'ar' : 'en'
      save('lang', next)
      // The section at the top of the screen, if the visitor has scrolled past the hero.
      const section = [...document.querySelectorAll('main > section')].findLast((s) => s.getBoundingClientRect().top <= 100)
      if (section && window.scrollY > 0) {
        const { top, height } = section.getBoundingClientRect()
        reading.current = { section, top, height }
      }
      setLang(next)
    },
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
