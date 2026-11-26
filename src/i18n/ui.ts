import type { Locale } from '../data/profile';

export const langNames: Record<Locale, string> = { en: 'English', es: 'Español', ca: 'Català' };

// CV files per language. Swap a file in public/cv/ to update it.
// No English PDF yet: the English page offers the Spanish one until cv-en.pdf exists.
export const cvFile: Record<Locale, { href: string; lang: Locale }> = {
  en: { href: '/cv/cv-es.pdf', lang: 'es' },
  es: { href: '/cv/cv-es.pdf', lang: 'es' },
  ca: { href: '/cv/cv-ca.pdf', lang: 'ca' },
};

export const ui = {
  en: {
    metaDescription: 'Enzo Miquel Tarragó: Computer Science student at UPC working in machine learning, computer vision and vision-language models.',
    skip: 'Skip to content',
    navAbout: 'Profile',
    navExperience: 'Experience',
    navEducation: 'Education',
    navProjects: 'Projects',
    navContact: 'Contact',
    language: 'Language',
    index: 'Index',
    entry: 'Entry',
    term: 'Term',
    present: 'present',
    downloadCv: 'Download CV',
    cvIn: 'PDF',
    contact: 'Contact',
    contactLead: 'Open to AI and Machine Learning engineering roles and internships. The quickest way to reach me is email.',
    email: 'Email',
    linkedin: 'LinkedIn',
    skills: 'Skills',
    spoken: 'Languages',
    viewCode: 'View the code',
    stack: 'Stack',
    lastUpdated: 'Updated November 2026',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    expected: 'expected',
  },
  es: {
    metaDescription: 'Enzo Miquel Tarragó: estudiante de Ingeniería Informática en la UPC especializado en machine learning, visión por computador y modelos de visión y lenguaje.',
    skip: 'Saltar al contenido',
    navAbout: 'Perfil',
    navExperience: 'Experiencia',
    navEducation: 'Formación',
    navProjects: 'Proyectos',
    navContact: 'Contacto',
    language: 'Idioma',
    index: 'Índice',
    entry: 'Entrada',
    term: 'Periodo',
    present: 'actualidad',
    downloadCv: 'Descargar CV',
    cvIn: 'PDF',
    contact: 'Contacto',
    contactLead: 'Abierto a posiciones y prácticas de ingeniería de IA y Machine Learning. La forma más rápida de contactarme es por correo.',
    email: 'Correo',
    linkedin: 'LinkedIn',
    skills: 'Conocimientos',
    spoken: 'Idiomas',
    viewCode: 'Ver el código',
    stack: 'Tecnologías',
    lastUpdated: 'Actualizado en noviembre de 2026',
    months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    expected: 'previsto',
  },
  ca: {
    metaDescription: 'Enzo Miquel Tarragó: estudiant d’Enginyeria Informàtica a la UPC especialitzat en machine learning, visió per computador i models de visió i llenguatge.',
    skip: 'Salta al contingut',
    navAbout: 'Perfil',
    navExperience: 'Experiència',
    navEducation: 'Formació',
    navProjects: 'Projectes',
    navContact: 'Contacte',
    language: 'Idioma',
    index: 'Índex',
    entry: 'Entrada',
    term: 'Període',
    present: 'actualitat',
    downloadCv: 'Descarrega el CV',
    cvIn: 'PDF',
    contact: 'Contacte',
    contactLead: 'Obert a posicions i pràctiques d’enginyeria d’IA i Machine Learning. La manera més ràpida de contactar-me és per correu.',
    email: 'Correu',
    linkedin: 'LinkedIn',
    skills: 'Coneixements',
    spoken: 'Idiomes',
    viewCode: 'Mira el codi',
    stack: 'Tecnologies',
    lastUpdated: 'Actualitzat el novembre de 2026',
    months: ['gen', 'febr', 'març', 'abr', 'maig', 'juny', 'jul', 'ag', 'set', 'oct', 'nov', 'des'],
    expected: 'previst',
  },
} as const;

export type UI = (typeof ui)[Locale];

export function fmtMonth(ym: string, l: Locale): string {
  const [y, m] = ym.split('-');
  return `${ui[l].months[Number(m) - 1]} ${y}`;
}
