// Interface text in both languages. English is the main language.
export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'skip': 'Skip to content',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.main': 'Main',
    'nav.language': 'Language',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'footer.thanks': 'Thanks for stopping by.',
    'footer.invite': "Let's make something thoughtful.",
    'footer.email': 'Email',
    'footer.rights': 'All rights reserved.',
    'home.label': 'home',
    'motion': 'Reduce motion',
    'hero.title': "I'm Keira, a UX/UI Designer interested in creating meaningful digital experiences.",
    'hero.cta': 'Check out my work',
    'latest.title': 'Latest work',
    'readMore': 'Read more',
    'readMoreAbout': 'Read more about',
    'contact.title': "Let's talk",
    'contact.button': 'Contact',
    'work.title': 'Work',
    'work.projects': 'Projects',
    'case.discipline': 'Discipline',
    'case.timeline': 'Timeline',
    'case.role': 'Role',
    'case.context': 'Context',
    'case.back': '← Back to Work',
    'page.backHome': '← Back to Home',
    'case.more': 'More projects',
    'case.moreNav': 'More work',
    'about.title': 'About',
    'about.cv': 'Download CV (PDF)',
    'about.places': 'Places that shaped me',
    'contactPage.title': 'Contact',
    'contactPage.email': 'Email',
    'notFound.title': "This page doesn't exist",
    'notFound.home': 'Go to the home page',
    'notFound.or': 'or',
    'notFound.work': 'see my work',
    'placeholder': 'Placeholder until the project is ready.',
    'comingSoon': 'Coming in January 2027',
  },
  es: {
    'skip': 'Saltar al contenido',
    'nav.work': 'Trabajo',
    'nav.about': 'Sobre mí',
    'nav.contact': 'Contacto',
    'nav.main': 'Principal',
    'nav.language': 'Idioma',
    'nav.menu': 'Menú',
    'nav.close': 'Cerrar',
    'footer.thanks': 'Gracias por pasarte.',
    'footer.invite': 'Creemos algo con sentido.',
    'footer.email': 'Correo',
    'footer.rights': 'Todos los derechos reservados.',
    'home.label': 'inicio',
    'motion': 'Reducir movimiento',
    'hero.title': 'Soy Keira, diseñadora UX/UI interesada en crear experiencias digitales con sentido.',
    'hero.cta': 'Descubre mi trabajo',
    'latest.title': 'Último proyecto',
    'readMore': 'Leer más',
    'readMoreAbout': 'Leer más sobre',
    'contact.title': 'Hablemos',
    'contact.button': 'Contacto',
    'work.title': 'Trabajo',
    'work.projects': 'Proyectos',
    'case.discipline': 'Disciplina',
    'case.timeline': 'Periodo',
    'case.role': 'Rol',
    'case.context': 'Contexto',
    'case.back': '← Volver a Trabajo',
    'page.backHome': '← Volver al inicio',
    'case.more': 'Más proyectos',
    'case.moreNav': 'Más trabajo',
    'about.title': 'Sobre mí',
    'about.cv': 'Descargar CV (PDF)',
    'about.places': 'Lugares que me han formado',
    'contactPage.title': 'Contacto',
    'contactPage.email': 'Correo',
    'notFound.title': 'Esta página no existe',
    'notFound.home': 'Ir a la página de inicio',
    'notFound.or': 'o',
    'notFound.work': 'ver mi trabajo',
    'placeholder': 'Espacio reservado hasta que el proyecto esté listo.',
    'comingSoon': 'Llega en enero de 2027',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

// '/work' -> '/es/work' for Spanish, unchanged for English.
export function localizePath(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return path === '/' ? '/es/' : `/es${path}`;
}

// The same page in the other language: '/es/work/shark/' <-> '/work/shark/'.
export function switchLangPath(pathname: string, target: Lang): string {
  const base = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  return localizePath(base, target);
}

export function getLangFromUrl(url: URL): Lang {
  return url.pathname === '/es' || url.pathname.startsWith('/es/') ? 'es' : 'en';
}
