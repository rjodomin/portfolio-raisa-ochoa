import { cvFiles } from './cv'
import type { Language } from '../i18n/LanguageContext'

// Los destinos y los textos de contacto se mantienen juntos para ambos idiomas.
export const contactLinks = [
  { icon: 'email', title: { es: 'Escríbeme', en: 'Email me' }, subtitle: { es: 'raisa.j.ochoa@gmail.com', en: 'raisa.j.ochoa@gmail.com' }, href: 'mailito:raisa.j.ochoa@gmail.com' },
  { icon: 'github', title: { es: 'GitHub', en: 'GitHub' }, subtitle: { es: 'Explora mi código y repositorios', en: 'Explore my code and repositories' }, href: 'https://github.com/rjodomin', external: true },
  { icon: 'linkedin', title: { es: 'LinkedIn', en: 'LinkedIn' }, subtitle: { es: 'Conecta conmigo profesionalmente', en: 'Connect with me professionally' }, href: 'https://www.linkedin.com/in/raisa-julia-ochoa', external: true },
  { icon: 'document', title: { es: 'Mi CV', en: 'My CV' }, subtitle: { es: 'Échale un ojo o descarga mi CV', en: 'View or download my CV' }, href: cvFiles, external: true },
] as const

export const contactLabels: Record<Language, { channels: string; newTab: string }> = {
  es: { channels: 'Canales de contacto', newTab: ' (se abre en una pestaña nueva)' },
  en: { channels: 'Contact channels', newTab: ' (opens in a new tab)' },
}
