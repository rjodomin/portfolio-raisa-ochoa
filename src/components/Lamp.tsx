import styles from './Lamp.module.css'

import { useLanguage } from '../i18n/LanguageContext'
import { sceneText } from '../i18n/scene'

export function Lamp({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  const { language } = useLanguage()
  const text = sceneText[language]
  return (
    <button className={styles.lamp} type="button" aria-label={text.lamp} aria-pressed={on} onClick={onToggle}>
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.label}>{on ? text.lampOff : text.lampOn} <span aria-hidden="true">↗</span></span>
    </button>
  )
}
