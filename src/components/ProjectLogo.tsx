import { useState } from 'react'
import { webProjectLabels } from '../data/webProjects'
import styles from './ProjectLogo.module.css'

type Props = { src: string; title: string; className?: string }

export function ProjectLogo({ src, title, className }: Props) {
  const [failed, setFailed] = useState(false)
  return <div className={[styles.logo, className].filter(Boolean).join(' ')}>
    {failed || !src ? <span>{webProjectLabels.es.logoPending}</span>
      : <img src={src} alt={`Logotipo de ${title}`} onError={() => setFailed(true)} />}
  </div>
}
