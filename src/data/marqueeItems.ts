import type { MarqueeItem } from '../components/Marquee.astro';
import type { Locale } from '../i18n/ui';

// Cada etiqueta existe en ambos idiomas. Los nombres de tecnologías no se traducen: same().
type LocalizedLabel = Record<Locale, string>;
type LocalizedItem =
	| { type: 'text'; label: LocalizedLabel }
	| { type: 'icon'; label: LocalizedLabel; svg: string };

const same = (label: string): LocalizedLabel => ({ es: label, en: label });

const items: LocalizedItem[] = [
	{ type: 'text', label: { es: 'málaga, españa', en: 'málaga, spain' } },

	// Datos
	{ type: 'text', label: same('python') },
	{ type: 'text', label: same('sql') },
	{ type: 'text', label: same('pandas') },
	{ type: 'text', label: same('numpy') },
	{ type: 'text', label: same('jupyter') },
	{ type: 'text', label: same('machine learning') },
	{ type: 'text', label: same('big data') },
	{ type: 'text', label: { es: 'datos > opiniones', en: 'data > opinions' } },

	// Web / back-end
	{ type: 'text', label: same('java') },
	{ type: 'text', label: same('spring boot') },
	{ type: 'text', label: same('angular') },
	{ type: 'text', label: same('typescript') },
	{ type: 'text', label: same('c++') },
	{ type: 'text', label: same('go') },
	{ type: 'text', label: same('postgresql') },
	{ type: 'text', label: same('docker') },
	{ type: 'text', label: same('aws') },
	{ type: 'text', label: { es: 'clean code, siempre', en: 'clean code, always' } },
	{ type: 'text', label: same('ci/cd') },
	{ type: 'text', label: same('kubernetes') },
	{ type: 'text', label: same('git commit -m "fix"') },
	{ type: 'text', label: same('open to work') },
	{ type: 'text', label: { es: 'console.log("aquí llegamos")', en: 'console.log("made it here")' } },
	{ type: 'text', label: same('segmentation fault...') },
	{ type: 'text', label: { es: 'claude, ¿qué hago?', en: 'claude, what do i do?' } },
	{ type: 'text', label: { es: 'documentación: sí', en: 'documentation: yes' } },
	{ type: 'text', label: same('caffeine driven development') },
	{ type: 'text', label: { es: 'es por la caché', en: 'it’s the cache' } },
	{ type: 'text', label: same('git push --force') },

	{
		type: 'icon',
		label: { es: 'datos', en: 'data' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chart-bar"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6" /><path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10" /><path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14" /><path d="M4 20h14" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'código', en: 'code' },
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'ubicación', en: 'location' },
		svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'cerradura', en: 'lock' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-lock"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6" /><path d="M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0" /><path d="M8 11v-4a4 4 0 1 1 8 0v4" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'bbdd', en: 'database' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-database"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0" /><path d="M4 6v6a8 3 0 0 0 16 0v-6" /><path d="M4 12v6a8 3 0 0 0 16 0v-6" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'IA', en: 'AI' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-sparkles-2"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M14 6a9.3 9.3 0 0 0 1.516 -.546c.911 -.438 1.494 -1.015 1.937 -1.932c.207 -.428 .382 -.928 .547 -1.522c.165 .595 .34 1.095 .547 1.521c.443 .918 1.026 1.495 1.937 1.933c.426 .205 .925 .38 1.516 .546a9.3 9.3 0 0 0 -1.516 .547c-.911 .438 -1.494 1.015 -1.937 1.932a9 9 0 0 0 -.547 1.521c-.165 -.594 -.34 -1.095 -.547 -1.521c-.443 -.918 -1.026 -1.494 -1.937 -1.932a9 9 0 0 0 -1.516 -.547" /><path d="M3 14a21 21 0 0 0 1.652 -.532c2.542 -.953 3.853 -2.238 4.816 -4.806a20 20 0 0 0 .532 -1.662a20 20 0 0 0 .532 1.662c.963 2.567 2.275 3.853 4.816 4.806q .75 .28 1.652 .532a21 21 0 0 0 -1.652 .532c-2.542 .953 -3.854 2.238 -4.816 4.806a20 20 0 0 0 -.532 1.662a20 20 0 0 0 -.532 -1.662c-.963 -2.568 -2.275 -3.853 -4.816 -4.806a21 21 0 0 0 -1.652 -.532" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'peligro', en: 'danger' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 9v4" /><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0" /><path d="M12 16h.01" /></svg>`,
	},
	{
		type: 'icon',
		label: { es: 'equipo', en: 'team' },
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-users-group"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /><path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M17 10h2a2 2 0 0 1 2 2v1" /><path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M3 13v-1a2 2 0 0 1 2 -2h2" /></svg>`,
	}
];

function forLocale(locale: Locale): MarqueeItem[] {
	return items.map((item) =>
		item.type === 'text'
			? { type: 'text', label: item.label[locale] }
			: { type: 'icon', label: item.label[locale], svg: item.svg },
	);
}

export const marqueeItems = {
	es: forLocale('es'),
	en: forLocale('en'),
} satisfies Record<Locale, MarqueeItem[]>;
