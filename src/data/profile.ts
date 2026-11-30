import type { Locale } from '../i18n/ui';

// Fuente única de los datos de perfil. El top bar, About y StatusPanel leen de aquí,
// así el título y la ubicación no se contradicen entre secciones.
export interface Profile {
	role: string;
	location: string;
	tagline: string;
	// Temas que rotan en el panel de estado; el primero es el valor por defecto
	// (sin JS o con movimiento reducido).
	learningTopics: string[];
	focus: string;
	available: boolean;
	// Enlaces de contacto: los usan el top bar y la sección de contacto.
	contact: {
		email: string;
		linkedin: string;
		github: string;
	};
	// Versiones cortas para el panel de estado (hay poco ancho).
	status: {
		role: string;
		location: string;
	};
}

export const profile = {
	es: {
		role: 'data analyst & full-stack developer',
		location: 'málaga, españa',
		tagline: 'Creo software simple para resolver problemas complejos.',
		learningTopics: [
			'machine learning',
			'big data',
			'apache spark',
			'deep learning',
			'estadística',
			'data engineering',
		],
		focus: 'machine learning & big data',
		available: true,
		contact: {
			email: 'adrian.romero.dev@gmail.com',
			linkedin: 'https://www.linkedin.com/in/adrian-romero-maldonado/',
			github: 'https://github.com/roomeroo',
		},
		status: {
			role: 'data · full-stack',
			location: 'málaga',
		},
	},
	en: {
		role: 'data analyst & full-stack developer',
		location: 'málaga, spain',
		tagline: 'I build simple software to solve complex problems.',
		learningTopics: [
			'machine learning',
			'big data',
			'apache spark',
			'deep learning',
			'statistics',
			'data engineering',
		],
		focus: 'machine learning & big data',
		available: true,
		contact: {
			email: 'adrian.romero.dev@gmail.com',
			linkedin: 'https://www.linkedin.com/in/adrian-romero-maldonado/',
			github: 'https://github.com/roomeroo',
		},
		status: {
			role: 'data · full-stack',
			location: 'málaga',
		},
	},
} satisfies Record<Locale, Profile>;
