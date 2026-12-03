import { cvContent, cvDownloadNames, cvFiles, cvPreviews } from '../data/cv'
import { useLanguage } from '../i18n/LanguageContext'
import styles from './CvPanel.module.css'

export function CvPanel() {
  const { language: locale } = useLanguage()
  const content = cvContent[locale]
  const cvFile = cvFiles[locale]
  const filename = cvFile.split('/').pop() ?? 'CV.pdf'

  return <>
    <aside className={styles.document} aria-label={content.title}>
      <p className={styles.eyebrow}>{content.eyebrow}</p>
      <h2 id="section-title">{content.title}</h2>
      <p className={styles.subtitle}>{content.subtitle}</p>
      <a className={styles.preview} href={cvFile} target="_blank" rel="noopener noreferrer" aria-label={`${content.view} (${filename})`}>
        <img src={cvPreviews[locale]} alt="" />
      </a>
      <div className={styles.documentLinks}>
        <a className={styles.view} href={cvFile} target="_blank" rel="noopener noreferrer">{content.view}<span aria-hidden="true">↗</span></a>
        <a className={styles.download} href={cvFile} download={cvDownloadNames[locale]}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3" /></svg>{content.download}</a>
      </div>
    </aside>
    <div className={`${styles.content} warm-scrollbar`} role="region" aria-label={content.profileTitle} tabIndex={0}>
      <section className={styles.section}>
        <h3>{content.profileTitle}</h3>
        {content.profile.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </section>
      {content.experience.length > 0 && <section className={styles.section}>
        <h3>{content.experienceTitle}</h3>
        <ol className={styles.timeline}>{content.experience.map((item, index) => <li key={`${item.role}-${item.organization}-${index}`}>
          {item.period && <p className={styles.period}>{item.period}</p>}
          <h4>{item.role}</h4>{(item.organization || item.location) && <p className={styles.organization}>{[item.organization, item.location].filter(Boolean).join(' · ')}</p>}
          {item.summary && <p>{item.summary}</p>}
          {!!item.responsibilities?.length && <ul className={styles.responsibilities}>{item.responsibilities.map(responsibility => <li key={responsibility}>{responsibility}</li>)}</ul>}
        </li>)}</ol>
      </section>}
      {content.education.length > 0 && <section className={styles.section}>
        <h3>{content.educationTitle}</h3>
        <ol className={styles.timeline}>{content.education.map((item, index) => <li key={`${item.degree}-${index}`}>
          {item.period && <p className={styles.period}>{item.period}</p>}
          <h4>{item.degree}</h4>
          {(item.institution || item.status) && <p className={styles.organization}>{[item.institution, item.status].filter(Boolean).join(' · ')}</p>}
        </li>)}</ol>
      </section>}
      {content.technicalGroups.length > 0 && <section className={styles.section}>
        <h3>{content.technicalTitle}</h3>
        {content.technicalGroups.filter(group => group.items.length > 0).map(group => <div className={styles.group} key={group.title}>
          <h4>{group.title}</h4><Tags items={group.items} />
        </div>)}
      </section>}
      {content.audiovisual.length > 0 && <section className={styles.section}><h3>{content.audiovisualTitle}</h3><Tags items={content.audiovisual} /></section>}
      {content.personal.length > 0 && <section className={styles.section}><h3>{content.personalTitle}</h3><Tags items={content.personal} /></section>}
      {content.languages.length > 0 && <section className={styles.section}><h3>{content.languagesTitle}</h3><Tags items={content.languages} /></section>}
      {content.training.length > 0 && <section className={styles.section}><h3>{content.trainingTitle}</h3><ul className={styles.training}>{content.training.map(item => <li key={item}>{item}</li>)}</ul></section>}
    </div>
  </>
}

function Tags({ items }: { items: string[] }) {
  return <ul className={styles.tags}>{items.map(item => <li key={item}>{item}</li>)}</ul>
}
