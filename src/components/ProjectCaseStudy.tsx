import { useState } from 'react'
import type { WebProject } from '../data/webProjects'
import { ProjectLogo } from './ProjectLogo'
import { ImageViewer, ProjectGallery } from './ProjectGallery'
import styles from './ProjectCaseStudy.module.css'

const text = {
  es: { collection: 'PROYECTOS DAW', back: 'Volver a proyectos', about: 'Sobre el proyecto', participation: 'Mi participación',
    contributions: 'Principales contribuciones', technologies: 'Tecnologías utilizadas',
    technical: 'Detalles técnicos y calidad del software', links: 'Enlaces', repository: 'Ver repositorio en GitHub',
    live: 'Ver aplicación', category: 'Categoría', context: 'Contexto', status: 'Estado', open: 'Ampliar imagen' },
  en: { collection: 'WEB DEVELOPMENT PROJECTS', back: 'Back to projects', about: 'About the project', participation: 'My role',
    contributions: 'Key contributions', technologies: 'Technologies used',
    technical: 'Technical details and software quality', links: 'Links', repository: 'View GitHub repository',
    live: 'View application', category: 'Category', context: 'Context', status: 'Status', open: 'Enlarge image' },
} as const

type Props = { project: WebProject; number: number; onBack: () => void }

export function ProjectCaseStudy({ project, number, onBack }: Props) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const study = project.caseStudy
  if (!study) return null
  const labels = text.es
  const evidence = [...study.technicalImages, ...(study.dataModel ? [study.dataModel] : [])]

  return <article className={styles.study} data-project-detail={project.id}>
    <button className={styles.back} type="button" data-back-to-projects onClick={onBack}>← {labels.back}</button>
    <header className={styles.header}>
      <ProjectLogo src={project.logo} title={project.name.es} className={styles.logo} />
      <div className={styles.heading}>
        <p className={styles.eyebrow}>{String(number).padStart(2, '0')} / {labels.collection}</p>
        <h2 id="project-detail-title">{project.name.es}</h2>
        <p className={styles.subtitle}>{study.subtitle.es}</p>
        <ul className={styles.meta}>
          {[study.projectType, study.role, study.area].map(item => <li key={item.es}>{item.es}</li>)}
        </ul>
      </div>
    </header>
    <p className={styles.lead}>{project.summary.es}</p>
    {study.gallery.length > 0 && <ProjectGallery images={study.gallery} />}
    <section className={styles.section}>
      <h3>{labels.about}</h3>
      {study.description.map(item => <p key={item.es}>{item.es}</p>)}
      <dl className={styles.facts}>
        <div><dt>{labels.category}</dt><dd>{study.category.es}</dd></div>
        <div><dt>{labels.context}</dt><dd>{study.context.es}</dd></div>
        <div><dt>{labels.status}</dt><dd>{study.status.es}</dd></div>
      </dl>
    </section>
    <section className={`${styles.section} ${styles.participation}`}>
      <h3>{labels.participation}</h3>
      {study.participation.map(item => <p key={item.es}>{item.es}</p>)}
    </section>
    <section className={styles.section}>
      <h3>{labels.contributions}</h3>
      <ul className={styles.contributions}>{study.contributions.map((item, index) => <li key={item.title.es}>
        <span className={styles.icon} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div><h4>{item.title.es}</h4><p>{item.description.es}</p></div>
      </li>)}</ul>
    </section>
    <section className={styles.section}>
      <h3>{labels.technologies}</h3>
      <div className={styles.technologyGroups}>{study.technologyGroups.map(group => <div key={group.title.es}>
        <h4>{group.title.es}</h4><ul className={styles.tags}>{group.items.map(item => <li className={['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'].includes(item) ? styles.primaryTag : undefined} key={item}>{item}</li>)}</ul>
      </div>)}</div>
    </section>
    {evidence.length > 0 && <section className={styles.section}>
      <h3>{labels.technical}</h3>
      <div className={styles.evidence}>{evidence.map((image, index) => <figure className={image.title.es === 'Diagrama entidad-relación' || image === study.dataModel ? styles.diagram : undefined} key={image.src}>
        <button type="button" className={styles.imageButton} onClick={() => setSelectedImage(index)} aria-label={`${labels.open}: ${image.title.es}`}>
          <img src={image.src} alt={image.description.es} loading="lazy" />
          <span aria-hidden="true">↗</span>
        </button>
        <figcaption><h4>{image.title.es}</h4><p>{image.description.es}</p></figcaption>
      </figure>)}</div>
    </section>}
    {(project.github || project.liveUrl) && <section className={styles.section}>
      <h3>{labels.links}</h3><div className={styles.links}>
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{labels.repository} ↗</a>}
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{labels.live} ↗</a>}
      </div>
    </section>}
    <button className={styles.back} type="button" onClick={onBack}>← {labels.back}</button>
    {selectedImage !== null && <ImageViewer images={evidence} index={selectedImage} onClose={() => setSelectedImage(null)} />}
  </article>
}
