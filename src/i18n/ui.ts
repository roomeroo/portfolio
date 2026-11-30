// Diccionarios de la interfaz. `en` debe tener exactamente las mismas claves que `es`:
// si falta (o sobra) una, `astro check` falla nombrando la clave.

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

// Nombre de cada idioma en su propio idioma (lo anuncia el switcher).
export const localeNames: Record<Locale, string> = {
	es: 'Español',
	en: 'English',
};

const es = {
	// Top bar
	'nav.cta': '¡No dudes en contactar conmigo!',
	'nav.language': 'Idioma',

	// Hero
	'hero.greeting': 'hola, soy',
	'hero.photoAlt': 'Foto de Adrián Romero',
	'hero.photoCaption': 'soy yo, hola :)',

	// Panel de estado
	'status.available': 'disponible',
	'status.yes': 'sí',
	'status.no': 'no',
	'status.role': 'rol',
	'status.location': 'ubicación',
	'status.learning': 'aprendiendo',

	// Proyectos
	'projects.title': 'Proyectos',
	'projects.back': '← volver a proyectos',
	'projects.draft': 'borrador',
	'projects.role': 'rol',
	'projects.year': 'año',
	'projects.category': 'categoría',
	'projects.stack': 'stack',
	'projects.repo': 'repositorio',
	'projects.demo': 'demo',
	'projects.cover': 'portada',
	'carousel.prev': 'Imagen anterior',
	'carousel.next': 'Imagen siguiente',
	'carousel.enlarge': 'Ampliar',
	'carousel.close': 'Cerrar',
	'category.data': 'datos',
	'category.full-stack': 'full-stack',
	'category.backend': 'backend',
	'category.frontend': 'frontend',
	'category.ai': 'ia',

	// Experiencia
	'experience.title': 'Experiencia',
	'experience.present': 'actualidad',
	'experience.draft': 'borrador',
	'experience.kind.work': 'trabajo',
	'experience.kind.internship': 'prácticas',
	'experience.kind.education': 'formación',
	'experience.stack': 'tecnologías',
	'duration.year.one': '{n} año',
	'duration.year.other': '{n} años',
	'duration.month.one': '{n} mes',
	'duration.month.other': '{n} meses',

	// Certificados
	'certificates.title': 'Certificados',
	'certificates.draft': 'borrador',
	'certificates.issued': 'emitido',
	'certificates.expires': 'caduca',
	'certificates.expired': 'caducado',
	'certificates.credential': 'id',
	'certificates.skills': 'competencias',
	'certificates.verify': 'Verificar {name}',
	'certificates.verifyLabel': 'verificar',

	// Contacto
	'contact.heading': '¿Hablamos?',
	'contact.intro': 'Si tienes un proyecto, una oferta o simplemente una pregunta, escríbeme: respondo a todo.',
	'contact.links': 'Enlaces de contacto',
	'contact.email': 'email',
	'contact.copy': 'copiar email',
	'contact.copied': 'copiado',
	'contact.linkedin': 'linkedin',
	'contact.github': 'github',

	// Footer
	'footer.backToTop': 'volver arriba ↑',

	// 404
	'notFound.message': 'Esta página no existe… o todavía no la he programado.',
	'notFound.note': 'perdido, pero con estilo :)',
	'notFound.back': 'volver al inicio',
} as const;

const en = {
	// Top bar
	'nav.cta': 'Feel free to get in touch!',
	'nav.language': 'Language',

	// Hero
	'hero.greeting': "hi, i'm",
	'hero.photoAlt': 'Photo of Adrián Romero',
	'hero.photoCaption': "that's me, hi :)",

	// Status panel
	'status.available': 'available',
	'status.yes': 'yes',
	'status.no': 'no',
	'status.role': 'role',
	'status.location': 'location',
	'status.learning': 'learning',

	// Projects
	'projects.title': 'Projects',
	'projects.back': '← back to projects',
	'projects.draft': 'draft',
	'projects.role': 'role',
	'projects.year': 'year',
	'projects.category': 'category',
	'projects.stack': 'stack',
	'projects.repo': 'repository',
	'projects.demo': 'demo',
	'projects.cover': 'cover',
	'carousel.prev': 'Previous image',
	'carousel.next': 'Next image',
	'carousel.enlarge': 'Enlarge',
	'carousel.close': 'Close',
	'category.data': 'data',
	'category.full-stack': 'full-stack',
	'category.backend': 'backend',
	'category.frontend': 'frontend',
	'category.ai': 'ai',

	// Experience
	'experience.title': 'Experience',
	'experience.present': 'present',
	'experience.draft': 'draft',
	'experience.kind.work': 'work',
	'experience.kind.internship': 'internship',
	'experience.kind.education': 'education',
	'experience.stack': 'stack',
	'duration.year.one': '{n} yr',
	'duration.year.other': '{n} yrs',
	'duration.month.one': '{n} mo',
	'duration.month.other': '{n} mos',

	// Certificates
	'certificates.title': 'Certificates',
	'certificates.draft': 'draft',
	'certificates.issued': 'issued',
	'certificates.expires': 'expires',
	'certificates.expired': 'expired',
	'certificates.credential': 'id',
	'certificates.skills': 'skills',
	'certificates.verify': 'Verify {name}',
	'certificates.verifyLabel': 'verify',

	// Contact
	'contact.heading': "Let's talk?",
	'contact.intro': 'Got a project, a job offer or just a question? Write to me: I answer everything.',
	'contact.links': 'Contact links',
	'contact.email': 'email',
	'contact.copy': 'copy email',
	'contact.copied': 'copied',
	'contact.linkedin': 'linkedin',
	'contact.github': 'github',

	// Footer
	'footer.backToTop': 'back to top ↑',

	// 404
	'notFound.message': "This page doesn't exist… or I haven't built it yet.",
	'notFound.note': 'lost, but in style :)',
	'notFound.back': 'back to home',
} as const satisfies Record<keyof typeof es, string>;

export const ui = { es, en } as const;
export type UiKey = keyof typeof es;
