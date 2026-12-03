import type { WebProject } from '../data/webProjects'
import { useLanguage } from '../i18n/LanguageContext'
import { ProjectLogo } from './ProjectLogo'
import { ProjectGallery } from './ProjectGallery'
import styles from './ProjectCaseStudy.module.css'

const text = {
  es: { collection: 'PROYECTOS DAW', back: 'Volver a proyectos', about: 'Sobre el proyecto', participation: 'Mi participación',
    contributions: 'Principales contribuciones', technologies: 'Tecnologías utilizadas',
    technical: 'Detalles técnicos y calidad del software', skills: 'Competencias', galleries: 'Galerías', links: 'Enlaces', repository: 'Ver repositorio en GitHub',
    live: 'Ver aplicación', category: 'Categoría', context: 'Contexto', status: 'Estado', open: 'Ampliar imagen' },
  en: { collection: 'WEB DEVELOPMENT PROJECTS', back: 'Back to projects', about: 'About the project', participation: 'My role',
    contributions: 'Key contributions', technologies: 'Technologies used',
    technical: 'Technical details and software quality', skills: 'Skills', galleries: 'Galleries', links: 'Links', repository: 'View GitHub repository',
    live: 'View application', category: 'Category', context: 'Context', status: 'Status', open: 'Enlarge image' },
} as const

type Props = { project: WebProject; number: number; onBack: () => void }

export function ProjectCaseStudy({ project, number, onBack }: Props) {
  const { language } = useLanguage()
  const localized = (value: { es: string; en?: string }) => value[language] ?? value.es
  const study = project.caseStudy
  if (!study) return null
  const labels = text[language]
 const evidence = study.technicalImages

  return <article className={styles.study} data-project-detail={project.id}>
    <button className={styles.back} type="button" data-back-to-projects onClick={onBack}>← {labels.back}</button>
    <header className={styles.header}>
      <ProjectLogo src={project.logo} title={localized(project.name)} className={styles.logo} />
      <div className={styles.heading}>
        <p className={styles.eyebrow}>{String(number).padStart(2, '0')} / {labels.collection}</p>
        <h2 id="project-detail-title">{localized(project.name)}</h2>
        <p className={styles.subtitle}>{localized(study.subtitle)}</p>
        <ul className={styles.meta}>
          {[study.projectType, study.role, study.area].map(item => <li key={item.es}>{localized(item)}</li>)}
        </ul>
      </div>
    </header>
    <p className={styles.lead}>{localized(project.summary)}</p>
    {study.gallery.length > 0 && <ProjectGallery images={study.gallery} />}
    <section className={styles.section}>
      <h3>{labels.about}</h3>
      {study.description.map(item => <p key={item.es}>{localized(item)}</p>)}
      <dl className={styles.facts}>
        <div><dt>{labels.category}</dt><dd>{localized(study.category)}</dd></div>
        <div><dt>{labels.context}</dt><dd>{localized(study.context)}</dd></div>
        <div><dt>{labels.status}</dt><dd>{localized(study.status)}</dd></div>
      </dl>
    </section>
    <section className={`${styles.section} ${styles.participation}`}>
      <h3>{labels.participation}</h3>
      {study.participation.map(item => <p key={item.es}>{localized(item)}</p>)}
    </section>
    <section className={styles.section}>
      <h3>{labels.contributions}</h3>
      <ul className={styles.contributions}>{study.contributions.map((item, index) => <li key={item.title.es}>
        <span className={styles.icon} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div><h4>{localized(item.title)}</h4><p>{localized(item.description)}</p></div>
      </li>)}</ul>
    </section>
    <section className={styles.section}>
      <h3>{labels.technologies}</h3>
      <div className={styles.technologyGroups}>{study.technologyGroups.map(group => <div key={group.title.es}>
        <h4>{localized(group.title)}</h4><ul className={styles.tags}>{group.items.map(item => <li className={['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'].includes(item) ? styles.primaryTag : undefined} key={item}>{item}</li>)}</ul>
      </div>)}</div>
    </section>
    {evidence.length > 0 && (
  <section className={styles.section}>
    <h3>{labels.technical}</h3>

    <ul className={styles.contributions}>
      {evidence.map((item, index) => (
        <li key={item.title.es}>
          <span className={styles.icon} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div>
            <h4>{localized(item.title)}</h4>
            <p>{localized(item.description)}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
)}
    {study.galleries?.filter(gallery => gallery.images.length > 0).map(gallery => <section className={styles.section} key={gallery.title.es}>
      <h3>{localized(gallery.title)}</h3>
      <ProjectGallery images={gallery.images} />
    </section>)}
    {study.skills && <section className={styles.section}>
      <h3>{labels.skills}</h3>
      <ul className={styles.tags}>{study.skills.map(skill => <li key={skill.es}>{localized(skill)}</li>)}</ul>
    </section>}
    {(project.github || project.liveUrl || study.externalLinks?.length) && <section className={styles.section}>
      <h3>{labels.links}</h3><div className={styles.links}>
        {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">{labels.repository} ↗</a>}
        {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{labels.live} ↗</a>}
        {study.externalLinks?.map(link => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{localized(link.label)} ↗</a>)}
      </div>
    </section>}
    <button className={styles.back} type="button" onClick={onBack}>← {labels.back}</button>
   </article>
}
