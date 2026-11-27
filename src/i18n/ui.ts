import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Locale } from '../data/profile';

export const langNames: Record<Locale, string> = { en: 'English', es: 'Español', ca: 'Català' };

// CV files per language: public/cv/cv-{lang}.pdf. Drop a file there to update it.
// A language whose PDF isn't there yet falls back to the Spanish one (checked at build time),
// and the button then says which language the PDF is in.
const hasCv = (l: Locale) => existsSync(join(process.cwd(), 'public', 'cv', `cv-${l}.pdf`));
const cvFor = (l: Locale): { href: string; lang: Locale } =>
  hasCv(l) ? { href: `/cv/cv-${l}.pdf`, lang: l } : { href: '/cv/cv-es.pdf', lang: 'es' };
export const cvFile = { en: cvFor('en'), es: cvFor('es'), ca: cvFor('ca') } satisfies Record<Locale, { href: string; lang: Locale }>;

// "Download CV (EN)": always names the PDF's language, which is the fallback's while a PDF is missing.
export const cvLabel = (l: Locale) => `${labels.cvLink[l]} (${cvFile[l].lang.toUpperCase()})`;

export const ui = {
  en: {
    metaDescription: 'Enzo Miquel Tarragó: Computer Engineering student at UPC working in machine learning, computer vision and vision-language models.',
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

// The pages in the tab bar. `path` is the URL segment after /{lang}/.
export type PageKey = 'home' | 'education' | 'experience' | 'projects';
export const pages: { key: PageKey; path: string; label: Record<Locale, string> }[] = [
  { key: 'home', path: '', label: { en: 'hey', es: 'hola', ca: 'hola' } },
  { key: 'education', path: 'education/', label: { en: 'education', es: 'formación', ca: 'formació' } },
  { key: 'experience', path: 'experience/', label: { en: 'experience', es: 'experiencia', ca: 'experiència' } },
  { key: 'projects', path: 'projects/', label: { en: 'projects', es: 'proyectos', ca: 'projectes' } },
];
export const pageHref = (lang: Locale, key: PageKey) => `/${lang}/${pages.find((p) => p.key === key)!.path}`;
export const projectHref = (lang: Locale, slug: string) => `/${lang}/projects/${slug}/`;

export const labels = {
  work: { en: 'Work', es: 'Experiencia', ca: 'Experiència' },
  projects: { en: 'Projects', es: 'Proyectos', ca: 'Projectes' },
  education: { en: 'Education', es: 'Formación', ca: 'Formació' },
  cvLink: { en: 'Download CV', es: 'Descargar CV', ca: 'Descarrega el CV' },
  dark: { en: 'Dark mode', es: 'Modo oscuro', ca: 'Mode fosc' },
  pages: { en: 'Pages', es: 'Páginas', ca: 'Pàgines' },
  light: { en: 'Light mode', es: 'Modo claro', ca: 'Mode clar' },
  educationTitle: { en: 'Education', es: 'Formación', ca: 'Formació' },
  experienceTitle: { en: 'Experience', es: 'Experiencia', ca: 'Experiència' },
  projectsTitle: { en: 'Projects', es: 'Proyectos', ca: 'Projectes' },
  more: { en: 'Also', es: 'Además', ca: 'A més' },
  back: { en: 'Projects', es: 'Proyectos', ca: 'Projectes' },
  code: { en: 'Code on GitHub', es: 'Código en GitHub', ca: 'Codi a GitHub' },
  home: { en: 'Home', es: 'Inicio', ca: 'Inici' },
} satisfies Record<string, Record<Locale, string>>;

// "Mar 2026 – Aug 2026", with "(expected)" for end dates still ahead.
const NOW = '2026-11';
export function term(e: { start: string; end?: string }, l: Locale): string {
  if (!e.end) return `${fmtMonth(e.start, l)} – ${ui[l].present}`;
  const end = e.end > NOW ? `${fmtMonth(e.end, l)} (${ui[l].expected})` : fmtMonth(e.end, l);
  return `${fmtMonth(e.start, l)} – ${end}`;
}
