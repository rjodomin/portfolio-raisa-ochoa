import { useEffect, useRef } from 'react'
import type { CollectionEntry, RecordCollection } from '../data/collections'
import { webProjectLabels } from '../data/webProjects'
import { useLanguage } from '../i18n/LanguageContext'
import { ProjectLogo } from './ProjectLogo'
import { ProjectCaseStudy } from './ProjectCaseStudy'
import styles from './ProjectDetail.module.css'

type Props = { entry: CollectionEntry; collection: RecordCollection; catalogue: boolean; onSelect: (id: string) => void; onClose: () => void; onBack: () => void }
export function ProjectDetail({ entry, collection, catalogue, onSelect, onClose, onBack }: Props) {
  const { language, registerModalLanguageTarget } = useLanguage()
  const localized = (value: { es: string; en?: string }) => value[language] ?? value.es
  const text = language === 'es'
    ? { close: 'Cerrar ficha', provisional: 'Ficha provisional', view: 'Ver ficha', pending: 'Contenido provisional · pendiente de completar', note: 'Las capturas, enlaces, vídeos y aportaciones detalladas se incorporarán cuando estén confirmados.' }
    : { close: 'Close project details', provisional: 'Provisional details', view: 'View details', pending: 'Provisional content · more details coming soon', note: 'Screenshots, links, videos and detailed contributions will be added when confirmed.' }
  const dialog = useRef<HTMLDialogElement>(null)
  const languageTarget = useRef<HTMLDivElement>(null)
  const project = entry.webProject
  const caseStudy = !catalogue && !!project?.caseStudy
  const labels = webProjectLabels[language]
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    const unregister = languageTarget.current ? registerModalLanguageTarget(languageTarget.current) : undefined
    return () => { unregister?.(); element?.close() }
  }, [registerModalLanguageTarget])
  return <dialog ref={dialog} className={`${styles.dialog} warm-scrollbar`} aria-labelledby="project-detail-title" data-web={!!project}
    data-case-study={!catalogue && project ? 'true' : undefined}
    onClose={event => { if (!event.currentTarget.open && event.currentTarget.isConnected) onClose() }}>
    <header className={caseStudy ? `${styles.header} ${styles.caseHeader}` : styles.header}>
      {!caseStudy && <div><p>{catalogue ? labels.catalogue : labels.detail}</p><h2 id="project-detail-title">{catalogue ? collection.title : entry.title}</h2></div>}
      <div ref={languageTarget} className={styles.languageTarget} />
      <button type="button" className={styles.close} aria-label={text.close} onClick={() => dialog.current?.close()}>×</button>
    </header>
    {catalogue ? <ul className={styles.catalogue}>{collection.entries.map(item => <li key={item.id}>
      <button type="button" onClick={() => onSelect(item.id)}>{item.webProject
        ? <ProjectLogo src={item.image} title={item.title} /> : <img src={item.image} alt="" />}
        <span>{item.title}</span>{item.webProject && <small>{item.summary}</small>}
        {item.webProject?.technologies?.length ? <small>{item.webProject.technologies.join(' · ')}</small> : null}
        <small>{item.webProject ? labels.open : item.provisional ? text.provisional : text.view} ↗</small></button>
    </li>)}</ul> : project?.caseStudy ? <ProjectCaseStudy project={project} number={collection.entries.findIndex(item => item.id === entry.id) + 1} onBack={onBack} /> : project ? <div data-project-detail={entry.id}>
      <button type="button" className={styles.back} data-back-to-projects onClick={onBack}>← {labels.back}</button>
      <div className={styles.webContent}>
        <ProjectLogo key={project.logo} src={project.logo} title={entry.title} />
        <div>
          {project.description?.es && <section><h3>{labels.description}</h3><p>{localized(project.description)}</p></section>}
          {!project.description?.es && entry.summary && <p>{entry.summary}</p>}
          {project.objectives?.length ? <section><h3>{labels.objectives}</h3><ul>{project.objectives.map((item, index) => <li key={index}>{localized(item)}</li>)}</ul></section> : null}
          {project.features?.length ? <section><h3>{labels.features}</h3><ul>{project.features.map((item, index) => <li key={index}>{localized(item)}</li>)}</ul></section> : null}
          {project.technologies?.length ? <section><h3>{labels.technologies}</h3><ul className={styles.tags}>{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></section> : null}
          {project.responsibilities?.length ? <section><h3>{labels.responsibilities}</h3><ul>{project.responsibilities.map((item, index) => <li key={index}>{localized(item)}</li>)}</ul></section> : null}
          {project.screenshots?.length ? <section><h3>{labels.screenshots}</h3><div className={styles.screenshots}>{project.screenshots.map(image => <img key={image.src} src={image.src} alt={localized(image.alt)} />)}</div></section> : null}
          {(project.github || project.liveUrl) && <div className={styles.links}>
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{labels.github} ↗</a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{labels.live} ↗</a>}
          </div>}
        </div>
      </div>
    </div> : <div className={styles.content}>
      <figure><img src={entry.image} alt="" /><figcaption>{entry.imageNote}</figcaption></figure>
      <div>
        {entry.provisional && <p className={styles.pending}>{text.pending}</p>}
        <p className={styles.description}>{entry.description}</p>
        {entry.technologies && <><h3>{labels.technologies}</h3><ul className={styles.tags}>{entry.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></>}
        <p className={styles.note}>{text.note}</p>
      </div>
    </div>}
  </dialog>
}
