export const records = [
  { id: 'about', title: 'Sobre mí', number: '01', color: '#e9a499', ink: '#56382e', motif: 'sun' },
  { id: 'web', title: 'Proyectos DAW', number: '02', color: '#dfa2ad', ink: '#3b2531', motif: 'grid' },
  { id: 'film', title: 'Audiovisual', number: '03', color: '#7d365b', ink: '#fff7ec', motif: 'frame' },
  { id: 'cv', title: 'CV / Experiencia', number: '04', color: '#dfa18f', ink: '#472d26', motif: 'steps' },
  { id: 'contact', title: 'Contacto', number: '05', color: '#e7b4a3', ink: '#492f2d', motif: 'flower' },
] as const

export type PortfolioRecord = (typeof records)[number]

const englishTitles: Record<PortfolioRecord['id'], string> = {
  about: 'About me',
  web: 'Web projects',
  film: 'Audiovisual',
  cv: 'CV / Experience',
  contact: 'Contact',
}

export function getRecordTitle(id: PortfolioRecord['id'], language: 'es' | 'en'): string {
  return language === 'en' ? englishTitles[id] : records.find(record => record.id === id)!.title
}
