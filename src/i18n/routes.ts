import type { Locale } from './ui';

// Primer segmento de ruta traducido por idioma. localizePath y el switcher lo usan
// para llevar /proyectos/foo <-> /en/projects/foo. Cada sección nueva añade aquí su entrada.
export const routes = {
	projects: { es: 'proyectos', en: 'projects' },
} as const satisfies Record<string, Record<Locale, string>>;

// Anclas de las secciones de la home (#sobre-mi / #about).
export const anchors = {
	about: { es: 'sobre-mi', en: 'about' },
	projects: { es: 'proyectos', en: 'projects' },
	experience: { es: 'experiencia', en: 'experience' },
	certificates: { es: 'certificados', en: 'certificates' },
	contact: { es: 'contacto', en: 'contact' },
} as const satisfies Record<string, Record<Locale, string>>;
