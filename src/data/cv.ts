import previewEs from '../assets/cv/preview-es.png'
import previewEn from '../assets/cv/preview-en.png'
import type { Language } from '../i18n/LanguageContext'

// Archivos existentes en public/: se conservan sus nombres y rutas originales.
export const cvFiles = {
  es: `${import.meta.env.BASE_URL}assets/cv/CV_Raisa_Ochoa_ES.pdf.pdf`,
  en: `${import.meta.env.BASE_URL}assets/cv/CV_Raisa_Ochoa_EN.pdf.pdf`,
} as const
export const cvPreviews = { es: previewEs, en: previewEn } as const
export const cvDownloadNames = { es: 'CV_Raisa_Ochoa_ES.pdf', en: 'CV_Raisa_Ochoa_EN.pdf' } as const

type CvContent = {
  eyebrow: string; title: string; subtitle: string; view: string; download: string
  profileTitle: string; profile: string[]
  experienceTitle: string
  experience: { period?: string; role: string; organization?: string; location?: string; summary?: string; responsibilities?: string[] }[]
  educationTitle: string; education: { period?: string; degree: string; institution?: string; status?: string }[]
  technicalTitle: string; technicalGroups: { title: string; items: string[] }[]
  audiovisualTitle: string; audiovisual: string[]
  personalTitle: string; personal: string[]
  languagesTitle: string; languages: string[]
  trainingTitle: string; training: string[]
}

// Experiencia y formación basadas en los CV existentes.
export const cvContent: Record<Language, CvContent> = {
  es: {
    eyebrow: 'MI TRAYECTORIA', title: 'Currículum y experiencia', subtitle: 'Desarrollo web y Comunicación Audiovisual', view: 'Ver CV', download: 'Descargar CV',
    profileTitle: 'Perfil profesional', profile: [
      'Desarrolladora web y comunicadora audiovisual, con un perfil que combina conocimientos técnicos, creatividad y una visión multidisciplinar.',
      'Mi formación y experiencia me han permitido trabajar tanto en el desarrollo de aplicaciones web como en entornos audiovisuales, adquiriendo competencias en programación, diseño de interfaces, resolución de problemas y trabajo colaborativo.',
      'Me interesa especialmente el desarrollo de software, el desarrollo Full Stack y la aplicación de la tecnología a proyectos creativos.',
    ],
    experienceTitle: 'Experiencia profesional', experience: [
      { period: '2026 – Actualidad', role: 'Junior Full-Stack Developer Intern', organization: 'EDUCA360', summary: 'Prácticas profesionales de desarrollo Full Stack.', responsibilities: ['Desarrollo de aplicaciones web en un entorno profesional.', 'Programación frontend y backend en tareas reales de desarrollo.', 'Colaboración y adaptación a los flujos de trabajo de un equipo tecnológico.'] },
      { period: '2022 – Actualidad', role: 'IT Team Lead & IT Trainer', organization: 'Erasmus Student Network (ESN)', location: 'Granada y Sevilla, España', summary: 'Entre mis funciones en ESN:', responsibilities: ['Coordinación de equipos IT, proyectos web y servicios de soporte tecnológico.', 'Administración de servidores e infraestructura cloud, resolución de incidencias y mantenimiento de plataformas digitales.', 'Formación tecnológica y soporte técnico a miembros de la organización.', 'Colaboración con equipos internacionales, universidades y entidades institucionales.'] },
      { period: '2021 – Actualidad', role: 'Voluntaria', organization: 'Erasmus Student Network (ESN)', location: 'España' },
      { period: '2024 – 2026', role: 'Web Project Administrator', organization: 'Erasmus Student Network (ESN)', location: 'España', summary: 'Administración de proyectos web y soporte técnico.' },
      { period: '2019 – 2026', role: 'Experiencia en hostelería, eventos y producción audiovisual', location: 'España y Estados Unidos', summary: 'Experiencia en coordinación de equipos, atención al cliente, resolución de problemas, gestión de prioridades y entornos de trabajo multiculturales.' },
      { period: '2024 – 2025', role: 'Responsable de turno', organization: 'BomBon Boss' },
    ],
    educationTitle: 'Formación académica', education: [
      { period: '2024 – 2026', degree: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)', institution: 'MEDAC Sevilla' },
      { degree: 'Técnico Superior en Iluminación, Captación y Tratamiento de Imagen (Bilingüe)', institution: 'IES Albayzín, Granada' },
    ],
    technicalTitle: 'Competencias técnicas', technicalGroups: [
      { title: 'Lenguajes y tecnologías web', items: ['JavaScript', 'TypeScript', 'PHP', 'SQL', 'HTML5', 'CSS3', 'Java', 'Python'] },
      { title: 'Frontend', items: ['React', 'Angular', 'Vite', 'Bootstrap', 'WordPress', 'Drupal'] },
      { title: 'Backend', items: ['Node.js', 'Express.js', 'Symfony', 'API REST'] },
      { title: 'Bases de datos', items: ['PostgreSQL', 'MySQL', 'Diseño y modelado de bases de datos'] },
      { title: 'Herramientas y colaboración', items: ['Git', 'GitHub', 'npm', 'Visual Studio Code', 'Vercel', 'Docker', 'Linux'] },
      { title: 'Calidad y desarrollo', items: ['Testing automatizado', 'Pruebas de API', 'Debugging', 'Diseño responsive', 'Accesibilidad web (ARIA)', 'Trabajo colaborativo', 'Control de versiones', 'Seguridad web', 'Autenticación', 'Control de acceso', 'Documentación técnica'] },
      { title: 'Infraestructura', items: ['Administración de servidores', 'Servicios cloud', 'Gestión de proyectos web'] },
    ],
    audiovisualTitle: 'Competencias audiovisuales', audiovisual: ['Fotografía', 'Producción audiovisual', 'Comunicación audiovisual'],
    personalTitle: 'Competencias personales', personal: ['Creatividad', 'Resolución de problemas', 'Trabajo en equipo', 'Adaptabilidad', 'Aprendizaje continuo', 'Atención al detalle'],
    languagesTitle: 'Idiomas', languages: ['Español · Nativo', 'Inglés · B2+'], trainingTitle: 'Formación complementaria', training: [],
  },
  en: {
    eyebrow: 'MY JOURNEY', title: 'CV and experience', subtitle: 'Web development and audiovisual communication', view: 'View CV', download: 'Download CV',
    profileTitle: 'Professional profile', profile: [
      'Web developer and audiovisual communicator with a multidisciplinary profile combining technical skills and creativity.',
      'My education and experience have allowed me to work in web application development and audiovisual environments, building skills in programming, interface design, problem solving and collaboration.',
      'I am particularly interested in software development, full stack development and applying technology to creative projects.',
    ],
    experienceTitle: 'Professional experience', experience: [
      { period: '2026 – Present', role: 'Junior Full-Stack Developer Intern', organization: 'EDUCA360', summary: 'Full stack development internship.', responsibilities: ['Developing web applications in a professional environment.', 'Applying frontend and backend programming to real development tasks.', 'Collaborating and adapting to the workflows of a technology team.'] },
      { period: '2022 – Present', role: 'IT Team Lead & IT Trainer', organization: 'Erasmus Student Network (ESN)', location: 'Granada and Seville, Spain', summary: 'Responsibilities across my work at ESN:', responsibilities: ['Coordinating IT teams, web projects and technical support services.', 'Administering servers and cloud infrastructure, resolving incidents and maintaining digital platforms.', 'Providing technology training and technical support to members.', 'Collaborating with international teams, universities and institutional partners.'] },
      { period: '2021 – Present', role: 'Volunteer', organization: 'Erasmus Student Network (ESN)', location: 'Spain' },
      { period: '2024 – 2026', role: 'Web Project Administrator', organization: 'Erasmus Student Network (ESN)', location: 'Spain', summary: 'Web project administration and technical support.' },
      { period: '2019 – 2026', role: 'Experience in hospitality, events and audiovisual production', location: 'Spain and the United States', summary: 'Experience in team coordination, customer service, problem solving, prioritization and multicultural work environments.' },
      { period: '2024 – 2025', role: 'Shift supervisor', organization: 'BomBon Boss' },
    ],
    educationTitle: 'Education', education: [
      { period: '2024 – 2026', degree: 'Higher Technician in Web Application Development (DAW)', institution: 'MEDAC Sevilla' },
      { degree: 'Higher Technician in Lighting, Image Capture and Processing (Bilingual)', institution: 'IES Albayzín, Granada' },
    ],
    technicalTitle: 'Technical skills', technicalGroups: [
      { title: 'Languages and web technologies', items: ['JavaScript', 'TypeScript', 'PHP', 'SQL', 'HTML5', 'CSS3', 'Java', 'Python'] },
      { title: 'Frontend', items: ['React', 'Angular', 'Vite', 'Bootstrap', 'WordPress', 'Drupal'] },
      { title: 'Backend', items: ['Node.js', 'Express.js', 'Symfony', 'REST API'] },
      { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'Database design and modelling'] },
      { title: 'Tools and collaboration', items: ['Git', 'GitHub', 'npm', 'Visual Studio Code', 'Vercel', 'Docker', 'Linux'] },
      { title: 'Quality and development', items: ['Automated testing', 'API testing', 'Debugging', 'Responsive design', 'Web accessibility (ARIA)', 'Collaboration', 'Version control', 'Web security', 'Authentication', 'Access control', 'Technical documentation'] },
      { title: 'Infrastructure', items: ['Server administration', 'Cloud services', 'Web project management'] },
    ],
    audiovisualTitle: 'Audiovisual skills', audiovisual: ['Photography', 'Audiovisual production', 'Audiovisual communication'],
    personalTitle: 'Personal skills', personal: ['Creativity', 'Problem solving', 'Teamwork', 'Adaptability', 'Continuous learning', 'Attention to detail'],
    languagesTitle: 'Languages', languages: ['Spanish · Native', 'English · B2+'], trainingTitle: 'Additional training', training: [],
  },
}
