type AboutContent = {
  eyebrow: string
  title: string
  subtitle: string
  paragraphs: string[]
  facts: { title: string; content: string }[]
  cv: string
  contact: string
  portraitAlt: string
  caption: string
}

// Textos agrupados por idioma para facilitar su futura conexión al selector global.
export const aboutContent: Record<'es' | 'en', AboutContent> = {
  es: {
    eyebrow: 'TECNOLOGÍA Y CREATIVIDAD',
    title: '¡Hola, soy Raisa!',
    subtitle: 'Desarrolladora web y comunicadora audiovisual',
    paragraphs: [
      'Soy desarrolladora web y comunicadora audiovisual, con un especial interés por la conexión entre la tecnología, el diseño y la creatividad.',
      'Mi trayectoria me ha permitido explorar diferentes formas de crear, desde la fotografía y la producción audiovisual hasta el desarrollo de aplicaciones web. Disfruto transformando ideas en proyectos funcionales, resolviendo problemas y aprendiendo nuevas tecnologías.',
      'Me interesa especialmente el desarrollo Full Stack, la creación de experiencias digitales y la aplicación de la tecnología a entornos creativos.',
      'Actualmente, estoy orientando mi carrera profesional hacia el desarrollo de software, con muchas ganas de seguir aprendiendo, afrontar nuevos retos y formar parte de proyectos en los que pueda aportar tanto mis conocimientos técnicos como mi perspectiva creativa.',
      'Fuera del código, me apasionan el cine, la fotografía, la música, los conciertos, los viajes, la cultura y la naturaleza. Todas estas inquietudes forman parte de mi manera de entender la creatividad y de afrontar nuevos proyectos.',
    ],
    facts: [
      { title: 'Mi formación', content: 'Desarrollo de Aplicaciones Web y Comunicación Audiovisual.' },
      { title: 'Experiencia profesional', content: 'Junior Full Stack Developer Intern en EDUCA360.' },
      { title: 'Mi futuro profesional', content: 'Desarrollo de software, desarrollo Full Stack y tecnologías creativas.' },
      { title: 'Mis pasiones', content: 'Cine, fotografía, música, conciertos, viajes, cultura y naturaleza.' },
      { title: 'Mi filosofía', content: 'Curiosidad, creatividad, colaboración y aprendizaje continuo.' },
    ],
    cv: 'Ver mi CV',
    contact: 'Contactar',
    portraitAlt: 'Retrato de Raisa J Ochoa',
    caption: 'Raisa J Ochoa',
  },
  en: {
    eyebrow: 'TECHNOLOGY AND CREATIVITY',
    title: 'Hello, I’m Raisa!',
    subtitle: 'Web developer and audiovisual communicator',
    paragraphs: [
      'I am a web developer and audiovisual communicator with a special interest in the connection between technology, design and creativity.',
      'My journey has allowed me to explore different forms of creation, from photography and audiovisual production to web application development. I enjoy turning ideas into functional projects, solving problems and learning new technologies.',
      'I am especially interested in full stack development, creating digital experiences and applying technology in creative environments.',
      'I am currently focusing my career on software development, eager to keep learning, take on new challenges and contribute both my technical knowledge and creative perspective to projects.',
      'Outside of coding, I am passionate about film, photography, music, concerts, travel, culture and nature. These interests shape how I understand creativity and approach new projects.',
    ],
    facts: [
      { title: 'Education', content: 'Web Application Development and Audiovisual Communication.' },
      { title: 'Professional experience', content: 'Junior Full Stack Developer Intern at EDUCA360.' },
      { title: 'Professional goals', content: 'Software development, full stack development and creative technologies.' },
      { title: 'My passions', content: 'Film, photography, music, concerts, travel, culture and nature.' },
      { title: 'My philosophy', content: 'Curiosity, creativity, collaboration and continuous learning.' },
    ],
    cv: 'View my CV',
    contact: 'Get in touch',
    portraitAlt: 'Portrait of Raisa J Ochoa',
    caption: 'Raisa J Ochoa',
  },
}
