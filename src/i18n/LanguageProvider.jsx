import { useLayoutEffect, useState } from 'react'
import { save } from '../utils/storage.js'
import { LanguageContext } from './language.js'
import { strings } from './strings.js'

export default function LanguageProvider({ children }) {
  // index.html sets <html lang> from the saved choice before React starts.
  const [lang, setLang] = useState(() => (document.documentElement.lang === 'ar' ? 'ar' : 'en'))

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = strings[lang].pageTitle
  }, [lang])

  const value = {
    lang,
    t: strings[lang],
    // Content is either one string for both languages or { en, ar }.
    pick: (text) => (typeof text === 'string' ? text : text[lang]),
    toggleLanguage: () => {
      const next = lang === 'en' ? 'ar' : 'en'
      save('lang', next)
      setLang(next)
    },
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
