import { aboutContent } from '../data/about'
import { useLanguage } from '../i18n/LanguageContext'
import portrait from '../assets/about/portrait-about.png'
import styles from './AboutPanel.module.css'

type Props = { onNavigate: (id: 'cv' | 'contact') => void }

export function AboutPanel({ onNavigate }: Props) {
  const { language } = useLanguage()
  const content = aboutContent[language]

  return <>
    <figure className={styles.portrait}>
      <img src={portrait} alt={content.portraitAlt} />
      <figcaption>{content.caption}</figcaption>
    </figure>
    <div className={styles.content}>
      <p className={styles.eyebrow}>{content.eyebrow}</p>
      <h2 id="section-title">{content.title}</h2>
      <p className={styles.subtitle}>{content.subtitle}</p>
      <div className={styles.biography}>
        {content.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <dl className={styles.facts}>
        {content.facts.map(fact => <div key={fact.title}>
          <dt>{fact.title}</dt><dd>{fact.content}</dd>
        </div>)}
      </dl>
      <div className={styles.links}>
        <button type="button" onClick={() => onNavigate('cv')}>{content.cv} <span aria-hidden="true">→</span></button>
        <button type="button" onClick={() => onNavigate('contact')}>{content.contact} <span aria-hidden="true">→</span></button>
      </div>
    </div>
  </>
}
