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

	// 404
	'notFound.message': "This page doesn't exist… or I haven't built it yet.",
	'notFound.note': 'lost, but in style :)',
	'notFound.back': 'back to home',
} as const satisfies Record<keyof typeof es, string>;

export const ui = { es, en } as const;
export type UiKey = keyof typeof es;
