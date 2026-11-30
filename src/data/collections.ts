import clouds from '../assets/cover-clouds.webp'
import architecture from '../assets/cover-architecture.webp'
import palms from '../assets/cover-palms.webp'
import type { PortfolioRecord } from './records'
import { webProjects, type WebProject } from './webProjects'
import { aboutContent } from './about'
import aboutPortrait from '../assets/about/portrait-about.png'
import { cvContent } from './cv'
import type { Language } from '../i18n/LanguageContext'

export type CollectionEntry = {
  id: string
  title: string
  summary: string
  description: string
  image: string
  imageNote: string
  color: string
  provisional: boolean
  technologies?: string[]
  webProject?: WebProject
}
export type RecordCollection = {
  eyebrow: string
  title: string
  description: string
  entries: CollectionEntry[]
}
// Only the three project names supplied by Raisa and facts from this checkout.
// Art placeholders are deliberately labelled; no other projects are inspected.
export const getCollections = (language: Language): Record<PortfolioRecord['id'], RecordCollection> => ({
  web: {
    eyebrow: language === 'es' ? 'Proyectos destacados' : 'Featured projects',
    title: language === 'es' ? 'Explora mis proyectos' : 'Explore my projects',
    description: language === 'es' ? 'Una colección de proyectos web para descubrir, carátula a carátula.' : 'A collection of web projects to explore, one record at a time.',
    entries: webProjects
    /** Para que sólo aparezca de momento aula circular */
      .filter(project => project.id === 'aula-circular')
      .map(project => ({
      id: project.id, title: project.name[language], summary: project.summary[language],
      description: project.description?.[language] ?? '', image: project.logo, imageNote: '',
      color: project.color, provisional: false, technologies: project.technologies,
      webProject: project,
    })),
  },
  about: {
    eyebrow: aboutContent[language].eyebrow, title: aboutContent[language].title,
    description: aboutContent[language].subtitle,
    entries: [{ id: 'raisa', title: aboutContent[language].caption, color: '#e9a499', image: aboutPortrait,
      imageNote: aboutContent[language].portraitAlt, provisional: false,
      summary: aboutContent[language].subtitle,
      description: aboutContent[language].paragraphs.join(' '),
    }],
  },
  film: { eyebrow: 'Audiovisual', title: 'Audiovisual', description: '',
    entries: [{ id: 'film-pending', title: 'Audiovisual', summary: '', description: '',
      image: architecture, imageNote: '', color: '#eaa8b4', provisional: false }] },
  cv: { eyebrow: cvContent[language].eyebrow, title: cvContent[language].title,
    description: cvContent[language].subtitle,
    entries: [{ id: 'cv', title: language === 'es' ? 'CV / Experiencia' : 'CV / Experience', color: '#eaa8b4', image: clouds,
      imageNote: '', provisional: false, summary: cvContent[language].profile[0],
      description: cvContent[language].profile.join(' ') }] },
  contact: { eyebrow: language === 'es' ? 'Contacto' : 'Contact', title: language === 'es' ? 'Seguimos en contacto' : 'Let’s stay in touch',
    description: language === 'es' ? '¿Tienes un proyecto en mente, una oportunidad profesional o simplemente quieres conectar? Estoy abierta a nuevas experiencias, colaboraciones y oportunidades para seguir aprendiendo y creciendo como desarrolladora.' : 'Have a project in mind, a professional opportunity, or simply want to connect? I’m open to new experiences, collaborations and opportunities to keep learning and growing as a developer.',
    entries: [{ id: 'contact-pending', title: language === 'es' ? 'Contacto' : 'Contact', summary: '', description: '', image: palms,
      imageNote: '', color: '#eaa8b4', provisional: false }] },
})
