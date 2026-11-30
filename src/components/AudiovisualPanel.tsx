import { audiovisualContent } from '../data/audiovisual'
import styles from './AudiovisualPanel.module.css'

export function AudiovisualPanel() {
  // El resto de paneles también utiliza español hasta conectar el selector global.
  const locale = 'es'
  const content = audiovisualContent[locale]

  return <div className={styles.content}>
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Zm0 0-.8-3.2a1 1 0 0 1 .7-1.2l16-4a1 1 0 0 1 1.2.7L21 5 3 9Z" />
      <path d="m6 4 3 3m3-4.5 3 3M7 9l3 3m3-3 3 3m3-3 2 2" />
    </svg>
    <p className={styles.eyebrow}>{content.eyebrow}</p>
    <h2 id="section-title">{content.title}</h2>
    <p className={styles.description}>{content.description}</p>
    <p className={styles.comingSoon}>{content.comingSoon}</p>
  </div>
}
