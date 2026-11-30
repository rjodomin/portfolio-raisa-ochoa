import { createContext, useContext } from 'react'

export type Language = 'es' | 'en'

export type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  modalLanguageTarget: HTMLElement | null
  registerModalLanguageTarget: (target: HTMLElement) => () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage requires a LanguageProvider')
  return context
}
