import type { Locale } from '../i18n/ui';
import { profile } from './profile';

export interface AboutFact {
	label: string;
	value: string;
}

export interface AboutLink {
	text: string;
	url: string;
}

// Párrafo con un enlace en medio, sin HTML crudo: before + link + after.
export interface AboutLinkedParagraph {
	before: string;
	link: AboutLink;
	after: string;
}

export interface About {
	title: string;
	lead: string;
	education: AboutLinkedParagraph;
	paragraphs: string[];
	facts: AboutFact[];
}

const capitalize = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const COURSE_URL = 'https://fpalanturing.es/ce-iabd/';

export const about = {
	es: {
		title: 'Sobre mí',
		lead: `${capitalize(profile.es.role)}. Me estoy especializando en Inteligencia Artificial y Big Data, y tengo experiencia real construyendo software full-stack en producción.`,
		education: {
			before: 'He terminado 2º de DAM y el Certificado de Aplicaciones Web. Ahora estoy cursando el ',
			link: {
				text: 'Curso de Especialización en Inteligencia Artificial y Big Data',
				url: COURSE_URL,
			},
			after: ' en CPIFP Alan Turing.',
		},
		paragraphs: [
			'Ya he trabajado casi 6 meses en Properly SL como desarrollador full-stack, con JMIX y Spring Boot en producción, y he hecho unas prácticas Erasmus+ en REWE digital (Colonia). Esa base me permite llevar un análisis de punta a punta: desde los datos hasta la aplicación que los muestra.',
			'Mi foco ahora son los datos: Python, SQL y machine learning. Como interés secundario, me sigue tirando el bajo nivel y quiero profundizar en C y Go.',
			'Sigo en Málaga, aunque no me importaría mudarme. Busco mi próxima oportunidad como data analyst, y estoy abierto a colaborar en hackathons y proyectos.',
		],
		facts: [
			{ label: 'rol', value: profile.es.role },
			{ label: 'ubicación', value: `${profile.es.location} (abierto a mudanza)` },
			{ label: 'formación', value: 'técnico superior dam + cert. aplicaciones web' },
			{ label: 'experiencia', value: 'casi 6 meses — properly sl (full-stack, jmix + spring boot) + prácticas erasmus+ en rewe digital' },
			{ label: 'stack actual', value: 'python, sql · angular, spring boot' },
			{ label: 'enfoque', value: `análisis de datos · ${profile.es.focus}` },
			{ label: 'también me interesa', value: 'c, go' },
			{ label: 'estado', value: 'buscando nueva oportunidad' },
		],
	},
	en: {
		title: 'About me',
		lead: `${capitalize(profile.en.role)}. I'm specialising in Artificial Intelligence and Big Data, and I have real experience building full-stack software in production.`,
		education: {
			before: "I've completed the DAM vocational degree (Multiplatform Application Development) and the Web Applications Certificate. I'm now doing the ",
			link: {
				text: 'Specialisation Course in Artificial Intelligence and Big Data',
				url: COURSE_URL,
			},
			after: ' at CPIFP Alan Turing.',
		},
		paragraphs: [
			"I've already worked for almost 6 months at Properly SL as a full-stack developer, with JMIX and Spring Boot in production, and completed an Erasmus+ internship at REWE digital (Cologne). That foundation lets me take an analysis end to end: from the data to the application that presents it.",
			"My focus now is data: Python, SQL and machine learning. As a secondary interest, I'm still drawn to low-level programming and want to go deeper into C and Go.",
			"I'm based in Málaga, but I'd be happy to relocate. I'm looking for my next opportunity as a data analyst, and I'm open to collaborating on hackathons and projects.",
		],
		facts: [
			{ label: 'role', value: profile.en.role },
			{ label: 'location', value: `${profile.en.location} (open to relocation)` },
			{ label: 'education', value: 'dam higher technician + web applications cert.' },
			{ label: 'experience', value: 'almost 6 months — properly sl (full-stack, jmix + spring boot) + erasmus+ internship at rewe digital' },
			{ label: 'current stack', value: 'python, sql · angular, spring boot' },
			{ label: 'focus', value: `data analysis · ${profile.en.focus}` },
			{ label: 'also interested in', value: 'c, go' },
			{ label: 'status', value: 'looking for a new opportunity' },
		],
	},
} satisfies Record<Locale, About>;
