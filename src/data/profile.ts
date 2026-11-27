// Single source of truth for the portfolio content.
// Every fact comes from LinkedIn (linkedin.com/in/enzomiquel), the CV or the project repos.
// To add a project, append an entry to `projects` with its three translations.

export const locales = ['en', 'es', 'ca'] as const;
export type Locale = (typeof locales)[number];
export type T = Record<Locale, string>;

export const person = {
  name: 'Enzo Miquel Tarragó',
  email: 'enzomt2005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/enzomiquel',
  github: 'https://github.com/EnzoMT2005',
  greeting: { en: 'Hi, I’m Enzo', es: 'Hola, soy Enzo', ca: 'Hola, soc l’Enzo' } satisfies T,
  role: {
    en: 'Computer Engineering student · Machine Learning',
    es: 'Estudiante de Ingeniería Informática · Machine Learning',
    ca: 'Estudiant d’Enginyeria Informàtica · Machine Learning',
  } satisfies T,
  // Landing page: one or two sentences. *word* is set in italic, \n starts a new line.
  intro: {
    en: '4th-year Computer Engineering student at UPC (Barcelona),\ninto *AI*, machine learning and LLMs.',
    es: 'Estudiante de 4º de Ingeniería Informática en la UPC (Barcelona),\napasionado por la *IA*, el machine learning y los LLMs.',
    ca: 'Estudiant de 4t d’Enginyeria Informàtica a la UPC (Barcelona),\napassionat per la *IA*, el machine learning i els LLMs.',
  } satisfies T,
  // First-person bio. {mars} becomes a link to the Mars Mission Planner entry.
  bio: {
    en: 'I study Computer Engineering at UPC in Barcelona. I’ve done two internships in applied machine learning, in computer vision and vision-language models, and at NASA Space Apps 2026 my team built the {mars}.',
    es: 'Estudio Ingeniería Informática en la UPC, en Barcelona. He hecho dos prácticas en machine learning aplicado, en visión por computador y modelos de visión y lenguaje, y en el NASA Space Apps 2026 mi equipo construyó el {mars}.',
    ca: 'Estudio Enginyeria Informàtica a la UPC, a Barcelona. He fet dues pràctiques en machine learning aplicat, en visió per computador i models de visió i llenguatge, i al NASA Space Apps 2026 el meu equip va construir el {mars}.',
  } satisfies T,
  about: {
    en: 'Two internships in applied ML, in computer vision and vision-language models. Now on an AI exchange in Oslo, looking for AI and Machine Learning engineering roles.',
    es: 'Dos prácticas en ML aplicado, en visión por computador y modelos de visión y lenguaje. Ahora de intercambio en IA en Oslo, buscando posiciones de ingeniería de IA y Machine Learning.',
    ca: 'Dues pràctiques en ML aplicat, en visió per computador i models de visió i llenguatge. Ara d’intercanvi en IA a Oslo, buscant posicions d’enginyeria d’IA i Machine Learning.',
  } satisfies T,
};

export interface Entry {
  code: string;
  short: T; // label on the timeline
  title: T;
  org: string;
  orgUrl?: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, undefined = present
  place?: T;
  points: T[];
  tags?: string[];
}

export const experience: Entry[] = [
  {
    code: 'EXP-03',
    short: { en: 'Serimag', es: 'Serimag', ca: 'Serimag' },
    title: {
      en: 'Machine Learning Engineer Intern',
      es: 'Machine Learning Engineer en prácticas',
      ca: 'Machine Learning Engineer en pràctiques',
    },
    org: 'Serimag',
    start: '2026-03',
    end: '2026-08',
    place: { en: 'Barcelona · Hybrid', es: 'Barcelona · Híbrido', ca: 'Barcelona · Híbrid' },
    points: [
      {
        en: 'Built and optimised vision-language model (VLM) pipelines that extract structured information from complex banking and financial documents.',
        es: 'Construí y optimicé pipelines con modelos de visión y lenguaje (VLM) para extraer información estructurada de documentos complejos del sector bancario y financiero.',
        ca: 'Vaig construir i optimitzar pipelines amb models de visió i llenguatge (VLM) per extreure informació estructurada de documents complexos del sector bancari i financer.',
      },
      {
        en: 'Evaluated and compared models for document understanding, and iterated on prompting strategies to improve extraction accuracy.',
        es: 'Evalué y comparé modelos de comprensión de documentos e iteré estrategias de prompting para mejorar la precisión de la extracción.',
        ca: 'Vaig avaluar i comparar models de comprensió de documents i vaig iterar estratègies de prompting per millorar la precisió de l’extracció.',
      },
      {
        en: 'Validated model performance against production-grade benchmarks to make sure it held up at scale.',
        es: 'Validé el rendimiento de los modelos con benchmarks de nivel de producción para asegurar su fiabilidad a escala.',
        ca: 'Vaig validar el rendiment dels models amb benchmarks de nivell de producció per assegurar-ne la fiabilitat a escala.',
      },
    ],
    tags: ['VLM', 'Document AI', 'Prompting', 'Evaluation'],
  },
  {
    code: 'EXP-02',
    short: { en: 'AIS Vision Systems', es: 'AIS Vision Systems', ca: 'AIS Vision Systems' },
    title: {
      en: 'Intern, Computer Vision & Industrial Automation',
      es: 'Prácticas, Visión por Computador y Automatización Industrial',
      ca: 'Pràctiques, Visió per Computador i Automatització Industrial',
    },
    org: 'AIS Vision Systems',
    start: '2025-11',
    end: '2026-03',
    place: { en: 'Hybrid', es: 'Híbrido', ca: 'Híbrid' },
    points: [
      {
        en: 'Developed and integrated intelligent automation solutions for industrial environments.',
        es: 'Desarrollé e integré soluciones de automatización inteligente para entornos industriales.',
        ca: 'Vaig desenvolupar i integrar solucions d’automatització intel·ligent per a entorns industrials.',
      },
      {
        en: 'Trained and fine-tuned models and integrated them into systems with Node-RED and Python.',
        es: 'Entrené y ajusté modelos (fine-tuning) y los integré en sistemas con Node-RED y Python.',
        ca: 'Vaig entrenar i ajustar models (fine-tuning) i els vaig integrar en sistemes amb Node-RED i Python.',
      },
      {
        en: 'Optimised industrial workflows by implementing automated detection logic.',
        es: 'Optimicé flujos de trabajo industriales implementando lógica de detección automática.',
        ca: 'Vaig optimitzar fluxos de treball industrials implementant lògica de detecció automàtica.',
      },
    ],
    tags: ['Computer Vision', 'Fine-tuning', 'Python', 'Node-RED'],
  },
  {
    code: 'EXP-01',
    short: { en: 'Maths tutoring', es: 'Clases de matemáticas', ca: 'Classes de matemàtiques' },
    title: {
      en: 'Private Mathematics Tutor',
      es: 'Profesor particular de Matemáticas',
      ca: 'Professor particular de Matemàtiques',
    },
    org: 'Self-employed',
    start: '2023-09',
    end: '2025-11',
    place: { en: 'In person', es: 'Presencial', ca: 'Presencial' },
    points: [
      {
        en: 'Taught maths and physics to secondary and Batxillerat students, explaining technical ideas and logic clearly.',
        es: 'Di clases de matemáticas y física a estudiantes de ESO y Bachillerato, explicando conceptos técnicos y lógicos con claridad.',
        ca: 'Vaig fer classes de matemàtiques i física a estudiants d’ESO i Batxillerat, explicant conceptes tècnics i lògics amb claredat.',
      },
    ],
  },
];

export const orgLabels: Record<string, T> = {
  'Self-employed': { en: 'Self-employed', es: 'Autónomo', ca: 'Autònom' },
};

export const education: Entry[] = [
  {
    code: 'EDU-03',
    short: { en: 'Kristiania (Oslo)', es: 'Kristiania (Oslo)', ca: 'Kristiania (Oslo)' },
    title: {
      en: 'Exchange semester, Artificial Intelligence',
      es: 'Semestre de intercambio, Inteligencia Artificial',
      ca: 'Semestre d’intercanvi, Intel·ligència Artificial',
    },
    org: 'Kristiania University of Applied Sciences',
    start: '2026-08',
    end: '2026-12',
    place: { en: 'Oslo · Erasmus+', es: 'Oslo · Erasmus+', ca: 'Oslo · Erasmus+' },
    points: [
      {
        en: 'Erasmus+ exchange focused on artificial intelligence and large language models.',
        es: 'Intercambio Erasmus+ centrado en inteligencia artificial y grandes modelos de lenguaje.',
        ca: 'Intercanvi Erasmus+ centrat en intel·ligència artificial i grans models de llenguatge.',
      },
    ],
    tags: ['AI', 'LLMs'],
  },
  {
    code: 'EDU-02',
    short: { en: 'UPC, Computer Engineering', es: 'UPC, Ing. Informática', ca: 'UPC, Eng. Informàtica' },
    title: {
      en: 'Bachelor’s degree in Computer Engineering',
      es: 'Grado en Ingeniería Informática',
      ca: 'Grau en Enginyeria Informàtica',
    },
    org: 'Universitat Politècnica de Catalunya (UPC)',
    start: '2023-09',
    end: '2027-06',
    place: { en: 'Barcelona', es: 'Barcelona', ca: 'Barcelona' },
    points: [
      {
        en: 'Computing specialisation.',
        es: 'Especialidad en Computación.',
        ca: 'Especialitat en Computació.',
      },
      {
        en: 'Top grades: Programming 1 (9.0) and Data Structures & Algorithms (9.1).',
        es: 'Notas destacadas: Programación 1 (9,0) y Estructuras de Datos y Algoritmos (9,1).',
        ca: 'Notes destacades: Programació 1 (9,0) i Estructures de Dades i Algorismes (9,1).',
      },
    ],
    tags: ['C++', 'Java', 'PostgreSQL', 'UML'],
  },
  {
    code: 'EDU-01',
    short: { en: 'Batxillerat', es: 'Bachillerato', ca: 'Batxillerat' },
    title: {
      en: 'Batxillerat, Science & Technology track',
      es: 'Bachillerato científico-tecnológico',
      ca: 'Batxillerat científic-tecnològic',
    },
    org: 'FEP Sant Jaume',
    start: '2021-09',
    end: '2023-06',
    points: [
      {
        en: 'University entrance exam (PAU) with distinction: 9.25 / 10.',
        es: 'Distinción en la PAU con una nota de 9,25 / 10.',
        ca: 'Distinció a la PAU amb una nota de 9,25 / 10.',
      },
    ],
  },
];

export interface Project {
  code: string;
  slug: string;
  name: string;
  context: T;
  year: string;
  date: string; // YYYY-MM, placed on the timeline
  summary: T;
  points: T[];
  stack: string[];
  repo?: string;
  oneLiner: T; // one line under the title in the project list
  cover?: string; // file name in src/assets/
}

export const projects: Project[] = [
  {
    code: 'PRJ-01',
    slug: 'mars-mission-planner',
    name: 'Mars Mission Planner',
    context: {
      en: 'NASA Space Apps Challenge 2026 · Oslo',
      es: 'NASA Space Apps Challenge 2026 · Oslo',
      ca: 'NASA Space Apps Challenge 2026 · Oslo',
    },
    year: '2026',
    date: '2026-11',
    cover: 'jezero.png',
    oneLiner: {
      en: 'Safe walking routes across Jezero crater, built at NASA Space Apps.',
      es: 'Rutas seguras a pie por el cráter Jezero, hecho en el NASA Space Apps.',
      ca: 'Rutes segures a peu pel cràter Jezero, fet al NASA Space Apps.',
    },
    summary: {
      en: 'A tablet web app that plans Marswalks before the first step. An astronaut picks a start point and science targets in Jezero crater, sets safety limits (maximum slope, EVA hours, radiation dose), and gets three routes (Safe, Balanced and Fast) computed over a walkable cost map built from real HiRISE terrain data.',
      es: 'Una app web para tablet que planifica cada paseo marciano antes del primer paso. El astronauta elige un punto de partida y objetivos científicos en el cráter Jezero, fija límites de seguridad (pendiente máxima, horas de EVA, dosis de radiación) y obtiene tres rutas (Segura, Equilibrada y Rápida) calculadas sobre un mapa de coste transitable construido con datos reales de terreno HiRISE.',
      ca: 'Una app web per a tauleta que planifica cada passeig marcià abans del primer pas. L’astronauta tria un punt de sortida i objectius científics al cràter Jezero, fixa límits de seguretat (pendent màxim, hores d’EVA, dosi de radiació) i obté tres rutes (Segura, Equilibrada i Ràpida) calculades sobre un mapa de cost transitable construït amb dades reals de terreny HiRISE.',
    },
    points: [
      {
        en: 'Offline Python pipeline turns the HiRISE elevation model and orthoimage of Jezero (14.4 × 6.7 km at 1 m/px) into cost grids and map overlays.',
        es: 'Pipeline offline en Python que convierte el modelo de elevación y la ortoimagen HiRISE de Jezero (14,4 × 6,7 km a 1 m/px) en rejillas de coste y capas de mapa.',
        ca: 'Pipeline offline en Python que converteix el model d’elevació i l’ortoimatge HiRISE de Jezero (14,4 × 6,7 km a 1 m/px) en graelles de cost i capes de mapa.',
      },
      {
        en: 'FastAPI backend for route planning, multi-day missions, shared targets and suggested points of interest found from the terrain.',
        es: 'Backend en FastAPI para el cálculo de rutas, misiones de varios días, objetivos compartidos y puntos de interés sugeridos a partir del terreno.',
        ca: 'Backend en FastAPI per al càlcul de rutes, missions de diversos dies, objectius compartits i punts d’interès suggerits a partir del terreny.',
      },
      {
        en: 'React + TypeScript + Leaflet interface built for tablets, with targets at real Perseverance sample sites; deployed with Docker and packaged as an Android APK.',
        es: 'Interfaz en React + TypeScript + Leaflet pensada para tablet, con objetivos en lugares reales de muestreo del Perseverance; desplegada con Docker y empaquetada como APK de Android.',
        ca: 'Interfície en React + TypeScript + Leaflet pensada per a tauleta, amb objectius en llocs reals de mostreig del Perseverance; desplegada amb Docker i empaquetada com a APK d’Android.',
      },
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Leaflet', 'Docker', 'Android'],
    repo: 'https://github.com/NasaSpaceAppsOslo2026/Mars_Mission_Planner',
  },
];

export const skills: { group: T; items: string[] }[] = [
  {
    group: { en: 'Machine learning', es: 'Machine learning', ca: 'Machine learning' },
    items: ['Vision-language models', 'LLMs', 'Computer vision', 'Fine-tuning', 'Prompt engineering', 'Model evaluation'],
  },
  {
    group: { en: 'Programming', es: 'Programación', ca: 'Programació' },
    items: ['Python', 'C++', 'C', 'Java', 'TypeScript', 'SQL'],
  },
  {
    group: { en: 'Tools', es: 'Herramientas', ca: 'Eines' },
    items: ['Git', 'Linux', 'PostgreSQL', 'JDBC', 'FastAPI', 'Docker', 'Node-RED', 'UML'],
  },
];

export const spoken: { lang: T; level: T }[] = [
  { lang: { en: 'Catalan', es: 'Catalán', ca: 'Català' }, level: { en: 'Native', es: 'Nativo', ca: 'Natiu' } },
  { lang: { en: 'Spanish', es: 'Español', ca: 'Castellà' }, level: { en: 'Native', es: 'Nativo', ca: 'Natiu' } },
  { lang: { en: 'English', es: 'Inglés', ca: 'Anglès' }, level: { en: 'B2, certified', es: 'B2, certificado', ca: 'B2, certificat' } },
];
