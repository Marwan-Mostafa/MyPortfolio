import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)

// { lang, t, pick, toggleLanguage }
export const useLanguage = () => useContext(LanguageContext)
