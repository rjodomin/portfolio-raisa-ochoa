import { useState } from 'react'
import { webProjectLabels } from '../data/webProjects'
import { useLanguage } from '../i18n/LanguageContext'
import styles from './ProjectLogo.module.css'

type Props = { src: string; title: string; className?: string }

export function ProjectLogo({ src, title, className }: Props) {
  const { language } = useLanguage()
  const [failed, setFailed] = useState(false)
  return <div className={[styles.logo, className].filter(Boolean).join(' ')}>
    {failed || !src ? <span>{webProjectLabels[language].logoPending}</span>
      : <img src={src} alt={language === 'es' ? `Logotipo de ${title}` : `${title} logo`} onError={() => setFailed(true)} />}
  </div>
}
