import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { LanguageContext, type Language } from './LanguageContext'

const storageKey = 'portfolio-language'

function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'es' || saved === 'en') return saved
  } catch {
    // The site remains usable when browser storage is unavailable.
  }
  try {
    const browserLanguage = navigator.language
    return browserLanguage ? (browserLanguage.toLowerCase().startsWith('es') ? 'es' : 'en') : 'es'
  } catch {
    return 'es'
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage)
  const [modalLanguageTarget, setModalLanguageTarget] = useState<HTMLElement | null>(null)
  const modalTargets = useRef<HTMLElement[]>([])
  const registerModalLanguageTarget = useCallback((target: HTMLElement) => {
    modalTargets.current.push(target)
    setModalLanguageTarget(target)
    return () => {
      modalTargets.current = modalTargets.current.filter(item => item !== target)
      setModalLanguageTarget(modalTargets.current.at(-1) ?? null)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'es' ? 'Raisa Ochoa | Portfolio' : 'Raisa Ochoa | Portfolio'
    document.querySelector('meta[name="description"]')?.setAttribute('content', language === 'es'
      ? 'Portfolio personal de Raisa Ochoa. Desarrollo web y comunicación audiovisual.'
      : 'Raisa Ochoa’s personal portfolio. Web development and audiovisual communication.')
    try { localStorage.setItem(storageKey, language) } catch { /* Storage is optional. */ }
  }, [language])

  return <LanguageContext.Provider value={{ language, setLanguage, modalLanguageTarget, registerModalLanguageTarget }}>{children}</LanguageContext.Provider>
}
