import { profile } from '../data/profile'
import styles from './Introduction.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { sceneText } from '../i18n/scene'

export function Introduction({ onExplore }: { onExplore: () => void }) {
  const { language } = useLanguage()
  const text = sceneText[language]
  return (
    <section className={styles.introduction} aria-labelledby="intro-title">
      <p className={styles.eyebrow}>{text.hello}</p>
      <h1 id="intro-title" className={styles.title}>{profile.name}</h1>
      <p className={styles.subtitle}><span>{text.profession}</span><span>{text.discipline}</span></p>
      <span className={styles.accent} aria-hidden="true" />
      <p className={styles.description}>{text.introduction}<br />{text.meeting}<br />{text.develop} <strong>{text.webApps}</strong><br />{text.create} <strong>{text.audiovisual}</strong></p>
      <button type="button" className={styles.explore} onClick={onExplore}>{text.explore} <span aria-hidden="true">⟶</span></button>
    </section>
  )
}
