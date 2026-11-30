import clouds from '../assets/cover-clouds.webp'
import architecture from '../assets/cover-architecture.webp'
import palms from '../assets/cover-palms.webp'
import type { PortfolioRecord } from './records'
import { webProjects, type WebProject } from './webProjects'
import { aboutContent } from './about'
import aboutPortrait from '../assets/about/portrait-about.png'
import { cvContent } from './cv'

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
const pending = (id: string, title: string, summary: string, image = palms): CollectionEntry => ({
  id, title, summary, image, color: '#eaa8b4', provisional: true,
  imageNote: 'Arte provisional · no es una captura',
  description: `${summary} La información y los recursos de esta ficha están pendientes de incorporar.`,
})

// Only the three project names supplied by Raisa and facts from this checkout.
// Art placeholders are deliberately labelled; no other projects are inspected.
export const collections: Record<PortfolioRecord['id'], RecordCollection> = {
  web: {
    eyebrow: 'Proyectos destacados', title: 'Explora mis proyectos',
    description: 'Una colección de proyectos web para descubrir, carátula a carátula.',
    entries: webProjects.map(project => ({
      id: project.id, title: project.name.es, summary: project.summary.es,
      description: project.description?.es ?? '', image: project.logo, imageNote: '',
      color: project.color, provisional: false, technologies: project.technologies,
      webProject: project,
    })),
  },
  about: {
    eyebrow: aboutContent.es.eyebrow, title: aboutContent.es.title,
    description: aboutContent.es.subtitle,
    entries: [{ id: 'raisa', title: aboutContent.es.caption, color: '#e9a499', image: aboutPortrait,
      imageNote: aboutContent.es.portraitAlt, provisional: false,
      summary: aboutContent.es.subtitle,
      description: aboutContent.es.paragraphs.join(' '),
    }],
  },
  film: { eyebrow: 'Audiovisual', title: 'Historias por compartir',
    description: 'Un espacio reservado para los proyectos audiovisuales.',
    entries: [pending('film-pending', 'Colección audiovisual', 'Contenido provisional. Los proyectos audiovisuales se incorporarán cuando estén confirmados.', architecture)] },
  music: { eyebrow: 'Música', title: 'El lado musical',
    description: 'La música forma parte de la identidad de este espacio.',
    entries: [pending('music-pending', 'Colección musical', 'Contenido provisional. La selección musical está en preparación.')] },
  cv: { eyebrow: cvContent.es.eyebrow, title: cvContent.es.title,
    description: cvContent.es.subtitle,
    entries: [{ id: 'cv', title: 'CV / Experiencia', color: '#eaa8b4', image: clouds,
      imageNote: '', provisional: false, summary: cvContent.es.profile[0],
      description: cvContent.es.profile.join(' ') }] },
  contact: { eyebrow: 'Contacto', title: 'Seguimos en contacto',
    description: '¿Tienes un proyecto en mente, una oportunidad profesional o simplemente quieres conectar? Estoy abierta a nuevas experiencias, colaboraciones y oportunidades para seguir aprendiendo y creciendo como desarrolladora.',
    entries: [{ id: 'contact-pending', title: 'Contacto', summary: '', description: '', image: palms,
      imageNote: '', color: '#eaa8b4', provisional: false }] },
}
