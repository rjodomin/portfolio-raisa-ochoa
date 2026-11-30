// Carga los PNG disponibles en esta carpeta con Vite, sin deformar los originales.
const logos = import.meta.glob<string>('../assets/projects/daw/*.png', {
  eager: true, query: '?url', import: 'default',
})
const logo = (name: string) => logos[`../assets/projects/daw/${name}`] ?? ''

// Las capturas existentes se incorporan a la compilación de Vite; las ausentes no generan marcadores.
const images = import.meta.glob<string>(['../assets/projects/daw/aula-circular/*.png', '../assets/projects/daw/aula-circular/screenshots/*.png'], {
  eager: true, query: '?url', import: 'default',
})
const screenshot = (filename: string, title: LocalizedText, description: LocalizedText): ProjectImage | undefined => {
  const src = images[`../assets/projects/daw/aula-circular/screenshots/${filename}.png`]
  return src ? { src, title, description } : undefined
}
const existingImages = (items: (ProjectImage | undefined)[]): ProjectImage[] => items.filter((item): item is ProjectImage => !!item)

// Textos agrupados por idioma; los nombres propios pueden compartirse entre ambos.
export type LocalizedText = { es: string; en: string }
export type ProjectImage = { src: string; title: LocalizedText; description: LocalizedText }
export type ProjectCaseStudy = {
  subtitle: LocalizedText
  category: LocalizedText
  year: string
  projectType: LocalizedText
  role: LocalizedText
  area: LocalizedText
  context: LocalizedText
  status: LocalizedText
  description: LocalizedText[]
  participation: LocalizedText[]
  contributions: { title: LocalizedText; description: LocalizedText }[]
  technologyGroups: { title: LocalizedText; items: string[] }[]
  gallery: ProjectImage[]
  technicalImages: { title: LocalizedText; description: LocalizedText }[]
  dataModel?: ProjectImage
}

export type WebProject = {
  id: string
  color: string
  logo: string
  name: LocalizedText
  summary: LocalizedText
  description?: LocalizedText
  objectives?: LocalizedText[]
  features?: LocalizedText[]
  technologies?: string[]
  responsibilities?: LocalizedText[]
  screenshots?: { src: string; alt: LocalizedText }[]
  github?: string
  liveUrl?: string
  caseStudy?: ProjectCaseStudy
}

// Sustituye o completa cada campo con datos confirmados.
export const webProjects: WebProject[] = [
  {
    id: 'aula-circular', color: '#eaa8b4', logo: logo('logo-aula-circular.png'),
    name: { es: 'Aula Circular', en: 'Aula Circular' },
    summary: {
      es: 'Plataforma web colaborativa para la gestión, reutilización e intercambio de recursos educativos, que facilita el acceso a materiales y documentación entre alumnado y profesorado dentro de una comunidad educativa.',
      en: 'A collaborative web platform for managing, reusing and exchanging educational resources, making materials and documentation accessible to students and teachers across an educational community.',
    },
    github: 'https://github.com/danielgomezdefigueroa-code/Aula-Circular',
    caseStudy: {
      subtitle: { es: 'Full Stack Development · 2026', en: 'Full Stack Development · 2026' },
      category: { es: 'Desarrollo web Full Stack', en: 'Full Stack Web Development' },
      year: '2026',
      projectType: { es: 'Proyecto colaborativo', en: 'Collaborative project' },
      role: { es: 'Full Stack Developer', en: 'Full Stack Developer' },
      area: { es: 'Biblioteca y Documentación', en: 'Library and Documentation' },
      context: { es: 'Desarrollo de Aplicaciones Web — MEDAC', en: 'Web Application Development — MEDAC' },
      status: { es: 'Integración final', en: 'Final integration' },
      description: [
        { es: 'Aula Circular es una aplicación web desarrollada en equipo que nace con el objetivo de fomentar la reutilización de recursos educativos, facilitar el intercambio de materiales y centralizar el acceso a la documentación académica.', en: 'Aula Circular is a team-developed web application created to promote the reuse of educational resources, facilitate the exchange of materials and centralize access to academic documentation.' },
        { es: 'La plataforma dispone de diferentes perfiles de usuario y funcionalidades adaptadas a sus permisos, permitiendo al alumnado consultar recursos, acceder a documentación y participar en intercambios, mientras que el profesorado dispone de herramientas adicionales de gestión y publicación.', en: 'The platform provides different user profiles and features tailored to their permissions. Students can browse resources, access documentation and participate in exchanges, while teachers have additional management and publishing tools.' },
        { es: 'El proyecto combina desarrollo frontend y backend, gestión de bases de datos relacionales, seguridad, accesibilidad y diseño responsive, siguiendo un flujo de trabajo colaborativo basado en Git y GitHub.', en: 'The project combines frontend and backend development, relational database management, security, accessibility and responsive design, following a collaborative workflow based on Git and GitHub.' },
      ],
      participation: [
        { es: 'Como desarrolladora Full Stack dentro del equipo de Biblioteca y Documentación, participé en el diseño, desarrollo, validación e integración de funcionalidades relacionadas con la gestión de recursos educativos y documentación académica.', en: 'As a Full Stack developer on the Library and Documentation team, I contributed to the design, development, validation and integration of features for managing educational resources and academic documentation.' },
        { es: 'Mi trabajo abarcó tanto la implementación de interfaces de usuario como el desarrollo de endpoints REST, el diseño de consultas y migraciones de bases de datos, la gestión de permisos y la realización de pruebas funcionales y de integración.', en: 'My work covered user interface implementation, REST endpoint development, database queries and migrations, permission management, and functional and integration testing.' },
        { es: 'También participé en la integración de las diferentes ramas del proyecto, la resolución de conflictos de código y la incorporación de mejoras de usabilidad, accesibilidad e identidad visual.', en: 'I also helped integrate project branches, resolve code conflicts and introduce usability, accessibility and visual identity improvements.' },
      ],
      contributions: [
        { title: { es: 'Biblioteca de recursos', en: 'Resource library' }, description: { es: 'Desarrollo del catálogo de recursos físicos, digitales y enlaces externos, incluyendo categorías, agrupación de ediciones y disponibilidad de ejemplares.', en: 'Development of the catalogue of physical and digital resources and external links, including categories, edition grouping and copy availability.' } },
        { title: { es: 'Gestión documental', en: 'Document management' }, description: { es: 'Implementación de funcionalidades de publicación, descarga, archivo y administración de documentos académicos.', en: 'Implementation of publishing, downloading, archiving and administration features for academic documents.' } },
        { title: { es: 'Control de versiones', en: 'Version control' }, description: { es: 'Gestión del histórico documental sin sobrescribir versiones anteriores, garantizando que el alumnado acceda únicamente a los documentos vigentes y autorizados.', en: 'Management of document history without overwriting earlier versions, ensuring students access only current and authorized documents.' } },
        { title: { es: 'Desarrollo de APIs REST', en: 'REST API development' }, description: { es: 'Implementación de endpoints, validación de datos, consultas individuales de recursos y gestión de respuestas HTTP.', en: 'Implementation of endpoints, data validation, individual resource queries and HTTP response handling.' } },
        { title: { es: 'Seguridad y permisos', en: 'Security and permissions' }, description: { es: 'Implementación y validación de controles de acceso basados en roles, sesiones, protección CSRF, permisos de usuario y validación de archivos.', en: 'Implementation and validation of role-based access controls, sessions, CSRF protection, user permissions and file validation.' } },
        { title: { es: 'Bases de datos', en: 'Databases' }, description: { es: 'Desarrollo de consultas SQL, migraciones y gestión de relaciones entre recursos, ejemplares, documentos, versiones y usuarios mediante PostgreSQL.', en: 'Development of SQL queries and migrations, and management of relationships between resources, copies, documents, versions and users with PostgreSQL.' } },
        { title: { es: 'Accesibilidad y responsive', en: 'Accessibility and responsive design' }, description: { es: 'Mejoras en la navegación mediante teclado, gestión del foco, mensajes de error, formularios y adaptación de las interfaces a dispositivos móviles.', en: 'Improvements to keyboard navigation, focus management, error messages, forms and adaptation of interfaces to mobile devices.' } },
        { title: { es: 'Testing y calidad del software', en: 'Testing and software quality' }, description: { es: 'Desarrollo y ejecución de pruebas funcionales, de integración y regresión para verificar permisos, control de versiones, cargas de archivos y disponibilidad de recursos.', en: 'Development and execution of functional, integration and regression tests for permissions, version control, file uploads and resource availability.' } },
        { title: { es: 'Trabajo colaborativo e integración', en: 'Collaboration and integration' }, description: { es: 'Gestión de ramas, resolución de conflictos, integración de funcionalidades y mantenimiento del código mediante Git y GitHub.', en: 'Branch management, conflict resolution, feature integration and code maintenance using Git and GitHub.' } },
        { title: { es: 'Identidad visual y usabilidad', en: 'Visual identity and usability' }, description: { es: 'Incorporación del logotipo y favicon de Aula Circular, mejoras en la navegación, organización del menú y actualización de los estilos de la aplicación.', en: 'Integration of the Aula Circular logo and favicon, navigation improvements, menu organization and application style updates.' } },
      ],
      technologyGroups: [
        { title: { es: 'Frontend', en: 'Frontend' }, items: ['HTML5', 'CSS3', 'JavaScript'] },
        { title: { es: 'Backend y bases de datos', en: 'Backend and databases' }, items: ['Node.js', 'Express.js', 'PostgreSQL', 'SQL', 'REST API'] },
        { title: { es: 'Seguridad y procesamiento de archivos', en: 'Security and file processing' }, items: ['Express Session', 'CSRF', 'Multer', 'Sharp', 'PDF-lib'] },
        { title: { es: 'Herramientas, colaboración y testing', en: 'Tools, collaboration and testing' }, items: ['Git', 'GitHub', 'npm', 'Visual Studio Code', 'Node.js Test Runner', 'Chrome DevTools'] },
      ],
      gallery: existingImages([
        screenshot('01-inicio', { es: 'Página principal', en: 'Home page' }, { es: 'Interfaz principal de Aula Circular y presentación de la plataforma, con su identidad visual y navegación.', en: 'Aula Circular’s main interface and platform introduction, featuring its visual identity and navigation.' }),
        screenshot('02-biblioteca', { es: 'Biblioteca de recursos', en: 'Resource library' }, { es: 'Catálogo de recursos educativos físicos, digitales y enlaces externos, organizado mediante categorías y disponibilidad.', en: 'Catalogue of physical and digital educational resources and external links, organized by category and availability.' }),
        screenshot('03-documentacion', { es: 'Documentación académica', en: 'Academic documentation' }, { es: 'Consulta y descarga de documentación académica publicada y autorizada para el alumnado.', en: 'Browsing and downloading published academic documentation authorized for students.' }),
        screenshot('04-panel-docente', { es: 'Panel de gestión docente', en: 'Teacher management panel' }, { es: 'Funcionalidades de gestión disponibles para el profesorado según sus responsabilidades y permisos.', en: 'Management features available to teachers according to their responsibilities and permissions.' }),
        screenshot('05-versiones', { es: 'Control de versiones documentales', en: 'Document version control' }, { es: 'Gestión del histórico de documentos y sus diferentes versiones, conservando la trazabilidad y el estado de publicación.', en: 'Management of document history and versions, preserving traceability and publication status.' }),
        screenshot('06-inventario', { es: 'Inventario y disponibilidad', en: 'Inventory and availability' }, { es: 'Organización de recursos, ediciones y ejemplares, permitiendo consultar su disponibilidad.', en: 'Organization of resources, editions and copies, enabling availability checks.' }),
        screenshot('07-publicacion', { es: 'Publicación documental', en: 'Document publishing' }, { es: 'Herramientas de gestión y publicación de documentos académicos.', en: 'Tools for managing and publishing academic documents.' }),
        screenshot('08-responsive', { es: 'Diseño responsive', en: 'Responsive design' }, { es: 'Adaptación de la interfaz a dispositivos móviles para facilitar el acceso a los recursos educativos.', en: 'Interface adaptation to mobile devices to make educational resources easier to access.' }),
      ]),
      technicalImages: [
        { title: { es: 'Validación de datos y archivos', en: 'Data and file validation' },  description: { es: 'Gestión de errores y validaciones destinadas a mejorar la seguridad, la integridad de los datos y la experiencia del usuario.', en: 'Error handling and validation intended to improve security, data integrity and user experience.' }},
        { title: { es: 'Seguridad y control de acceso', en: 'Security and access control' },  description: { es: 'Evidencia de la comprobación de permisos desde el servidor mediante respuestas HTTP ante operaciones restringidas.', en: 'Evidence of server-side permission checks through HTTP responses to restricted operations.' }},
        { title: { es: 'Pruebas automatizadas', en: 'Automated tests' },  description: { es: 'Ejecución de pruebas destinadas a comprobar el correcto funcionamiento de las funcionalidades y prevenir regresiones.', en: 'Execution of tests intended to verify that features work correctly and prevent regressions.' }},
        { title: { es: 'Diagrama entidad-relación', en: 'Entity-relationship diagram' },  description: { es: 'Representación de la estructura relacional de la base de datos PostgreSQL utilizada en Aula Circular, incluyendo las entidades del sistema y sus relaciones.', en: 'Representation of the PostgreSQL relational database structure used in Aula Circular, including system entities and their relationships.' }},
      ],      
    },
  },
  {
    id: 'framework', color: '#eaa8b4', logo: logo('logo-framework.png'),
    name: { es: 'FRAMEWORK — Production Management', en: 'FRAMEWORK — Production Management' },
    summary: { es: 'Información del proyecto pendiente de incorporar.', en: 'Project information coming soon.' },
  },
  {
    id: 'portfolio', color: '#b3caa0', logo: logo('logo-portfolio-vinilos.png'),
    name: { es: 'Portfolio interactivo de vinilos', en: 'Interactive vinyl portfolio' },
    summary: { es: 'Una habitación interactiva para explorar este portfolio mediante vinilos.', en: 'An interactive room for exploring this portfolio through vinyl records.' },
    description: { es: 'Portfolio personal de Raisa Ochoa desarrollado con React, TypeScript y Vite. Integra carátulas interactivas, un tocadiscos animado, iluminación ambiental y una lámpara que se puede encender y apagar. La escena utiliza fotografías y controles HTML sobre un plano de coordenadas compartido.', en: 'Raisa Ochoa’s personal portfolio, built with React, TypeScript and Vite. It features interactive record covers, an animated record player, ambient lighting and a lamp that can be switched on and off. The scene uses photographs and HTML controls on a shared coordinate plane.' },
    technologies: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'ResizeObserver'],
  },
]

export const webProjectLabels = {
  es: {
    detail: 'Ficha del proyecto', back: 'Volver a proyectos', catalogue: 'Colección completa',
    description: 'Descripción general', objectives: 'Objetivos', features: 'Funcionalidades principales',
    technologies: 'Tecnologías', responsibilities: 'Participación y responsabilidades',
    screenshots: 'Capturas de pantalla', github: 'Repositorio en GitHub', live: 'Ver aplicación',
    open: 'Abrir ficha', logoPending: 'Logotipo pendiente',
  },
  en: {
    detail: 'Project details', back: 'Back to projects', catalogue: 'Full collection',
    description: 'Overview', objectives: 'Objectives', features: 'Key features',
    technologies: 'Technologies', responsibilities: 'Role and responsibilities',
    screenshots: 'Screenshots', github: 'GitHub repository', live: 'View application',
    open: 'Open project', logoPending: 'Logo coming soon',
  },
} as const
