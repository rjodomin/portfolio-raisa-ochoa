import { records } from '../data/records'
import type { PortfolioRecord } from '../data/records'
import { VinylCover } from './VinylCover'
import styles from './RecordShelf.module.css'
import { useLanguage } from '../i18n/LanguageContext'
import { sceneText } from '../i18n/scene'

const photographs = import.meta.glob('../assets/reference-{room,day,cloudy,night}.webp', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>

type Props = { selected: PortfolioRecord | null; onSelect: (record: PortfolioRecord) => void }

export function RecordShelf({ selected, onSelect }: Props) {
  const { language } = useLanguage()
  const variants = ['room', 'day', 'cloudy', 'night'] as const
  return (
    <section id="coleccion" className={styles.shelf} aria-label={sceneText[language].collection}>
      {/* La fotografía original contiene las carátulas antiguas. La franja de pared
          y los discos proceden de cada variante de esa misma fotografía. */}
      <div className={styles.lowerWall} aria-hidden="true">
        {variants.map(variant => (
          <span key={variant} className={`${styles.sceneFragment} ${styles.wallTone} ${styles[variant] ?? ''}`} />
        ))}
      </div>
      {(['cv', 'contact'] as const).map(id => (
        <div key={id} className={`${styles.lowerDisc} ${styles[id]}`} aria-hidden="true">
          {variants.map(variant => (
            <svg key={variant} className={`${styles.sceneFragment} ${styles[variant] ?? ''}`}
              viewBox={id === 'cv' ? '1162 390 86 170' : '1416 390 86 176'}
              preserveAspectRatio="none" focusable="false">
              <image href={photographs[`../assets/reference-${variant}.webp`]} width="1536" height="1024" />
            </svg>
          ))}
        </div>
      ))}
      {records.map(record => <VinylCover key={record.id} record={record} selected={selected?.id === record.id} onSelect={onSelect} />)}
    </section>
  )
}
