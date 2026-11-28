import { routes } from './routes';
import { defaultLocale, locales, ui, type Locale, type UiKey } from './ui';

export { defaultLocale, locales, localeNames, type Locale } from './ui';

function isLocale(value: string | undefined): value is Locale {
	return (locales as readonly string[]).includes(value ?? '');
}

// Normaliza Astro.currentLocale (string | undefined) a un Locale válido.
export function getLocale(current: string | undefined): Locale {
	return isLocale(current) ? current : defaultLocale;
}

export function useTranslations(locale: Locale) {
	return function t(key: UiKey): string {
		return ui[locale][key];
	};
}

// Traduce una ruta de cualquier idioma a la equivalente en `locale`.
// Ej.: localizePath('/proyectos/foo', 'en') -> '/en/projects/foo'
//      localizePath('/en/', 'es') -> '/'
export function localizePath(path: string, locale: Locale): string {
	const trailingSlash = path.length > 1 && path.endsWith('/');
	const segments = path.split('/').filter(Boolean);

	// Quita el prefijo de idioma (el idioma por defecto no lleva prefijo).
	if (isLocale(segments[0]) && segments[0] !== defaultLocale) {
		segments.shift();
	}

	// Traduce el primer segmento (la sección) si está en el mapa de rutas.
	if (segments.length > 0) {
		const entry = Object.values(routes).find((route) =>
			(Object.values(route) as string[]).includes(segments[0]),
		);
		if (entry) segments[0] = entry[locale];
	}

	if (locale !== defaultLocale) segments.unshift(locale);
	if (segments.length === 0) return '/';

	// La raíz de un idioma con prefijo siempre acaba en barra (/en/), como la genera el build.
	const isLocaleRoot = segments.length === 1 && locale !== defaultLocale;
	return `/${segments.join('/')}${trailingSlash || isLocaleRoot ? '/' : ''}`;
}

// Ruta equivalente de la página actual en cada idioma (para hreflang y el switcher).
export function getAlternates(path: string): Record<Locale, string> {
	return Object.fromEntries(
		locales.map((locale) => [locale, localizePath(path, locale)]),
	) as Record<Locale, string>;
}
