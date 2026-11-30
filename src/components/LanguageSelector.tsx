import { useLanguage } from '../i18n/LanguageContext'
import { sceneText } from '../i18n/scene'
import styles from './LanguageSelector.module.css'

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage()
  const text = sceneText[language]
  return (
    <div className={styles.languages} role="group" aria-label={text.language}>
      <button type="button" lang="es" aria-label={text.spanish} aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
      <button type="button" lang="en" aria-label={text.english} aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
    </div>
  )
}
