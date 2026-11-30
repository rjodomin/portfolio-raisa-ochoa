import type { CSSProperties } from 'react'
import type { PortfolioRecord } from '../data/records'
import { sleevePlacement } from '../data/scene'
import aboutCover from '../assets/about/cover-about.jpeg'
import styles from './RecordShelf.module.css'
import { getRecordTitle } from '../data/records'
import { useLanguage } from '../i18n/LanguageContext'
import { sceneText } from '../i18n/scene'

const artwork = import.meta.glob('../assets/sleeve-*.webp', {
  eager: true, query: '?url', import: 'default',
}) as Record<string, string>

type Props = {
  record: PortfolioRecord
  selected: boolean
  onSelect: (record: PortfolioRecord) => void
}

export function VinylCover({ record, selected, onSelect }: Props) {
  const { language } = useLanguage()
  const title = getRecordTitle(record.id, language)
  const placement = sleevePlacement[record.id]
  const style = {
    left: `${placement.x}%`, top: `${placement.y}%`,
    width: `${placement.width}%`, height: `${placement.height}%`,
    '--ink': record.ink, '--sleeve-clip': placement.clip,
  } as CSSProperties

  return (
    <button id={`record-${record.id}`} type="button"
      className={`${styles.cover} ${record.id === 'web' ? styles.webCover : ''} ${record.id === 'about' ? styles.aboutCover : ''} ${selected ? styles.selected : ''}`}
      style={style} aria-pressed={selected}
      aria-label={`${sceneText[language].selectRecord} ${title}`} onClick={() => onSelect(record)}>
      <img className={styles.sleeve} src={artwork[`../assets/sleeve-${record.id}.webp`]} alt="" draggable="false" />
      {(['day', 'cloudy', 'night'] as const).map(variant => (
        <img
          key={variant}
          className={`${styles.sleeve} ${styles[variant]}`}
          src={artwork[`../assets/sleeve-${variant}-${record.id}.webp`]}
          alt="" draggable="false" decoding="async"
        />
      ))}
      {record.id === 'about' && <img className={styles.aboutPhoto} src={aboutCover}
        alt={sceneText[language].portrait} draggable="false" />}
      {record.id === 'web' && (
        <svg className={styles.webEditor} viewBox="0 0 160 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          <rect width="160" height="160" fill="#252a35" />
          <g transform="matrix(.94 -.05 -.06 .95 10 8)">
            <path d="M0 0h160v18H0Z" fill="#343b49" />
            <circle cx="14" cy="9" r="2" fill="#dc8d90" />
            <circle cx="21" cy="9" r="2" fill="#dec18e" />
            <circle cx="28" cy="9" r="2" fill="#9bbca7" />
            <path d="M25 18v132M0 35h160" stroke="#3a414e" strokeWidth="1" />
            <rect x="31" y="23" width="37" height="7" rx="1" fill="#758599" opacity=".42" />
            <g fontFamily="monospace" fontSize="6.5">
              <g fill="#7f8a99" textAnchor="end">
                <text x="19" y="50">1</text><text x="19" y="63">2</text><text x="19" y="76">3</text>
                <text x="19" y="89">4</text><text x="19" y="102">5</text>
              </g>
              <text x="31" y="50"><tspan fill="#a9c8e8">console</tspan><tspan fill="#d6dce5">.</tspan><tspan fill="#e5cc92">log</tspan><tspan fill="#d6dce5">(</tspan><tspan fill="#d8a18c">&quot;Hello, World!&quot;</tspan><tspan fill="#d6dce5">);</tspan></text>
            </g>
            <path d="M31 60h46M31 73h30M31 86h53" stroke="#687787" strokeWidth="2" strokeLinecap="round" opacity=".24" />
          </g>
        </svg>
      )}
      <span className={styles.caption}>
        <span className={styles.number}>{record.number}</span>
        <span className={styles.title}>{title}</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">{selected ? '●' : '→'}</span>
    </button>
  )
}
