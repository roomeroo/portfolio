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

export const about = {
	title: 'Sobre mí',
	lead: `${profile.role.charAt(0).toUpperCase()}${profile.role.slice(1)}. Me estoy especializando en Inteligencia Artificial y Big Data, y tengo experiencia real construyendo software full-stack en producción.`,
	education: {
		before: 'He terminado 2º de DAM y el Certificado de Aplicaciones Web. Ahora empiezo el ',
		link: {
			text: 'Curso de Especialización en Inteligencia Artificial y Big Data',
			url: 'https://fpalanturing.es/ce-iabd/',
		},
		after: ' en CPIFP Alan Turing.',
	} satisfies AboutLinkedParagraph,
	paragraphs: [
		'Ya he trabajado 6 meses en Properly SL como desarrollador full-stack, con JMIX y Spring Boot en producción. Esa base me permite llevar un análisis de punta a punta: desde los datos hasta la aplicación que los muestra.',
		'Mi foco ahora son los datos: Python, SQL y machine learning. Como interés secundario, me sigue tirando el bajo nivel y quiero profundizar en C y Go.',
		'Sigo en Málaga, aunque no me importaría mudarme. Busco mi próxima oportunidad como data analyst, y estoy abierto a colaborar en hackathons y proyectos.',
	],
	facts: [
		{ label: 'rol', value: profile.role },
		{ label: 'ubicación', value: `${profile.location} (abierto a mudanza)` },
		{ label: 'formación', value: 'técnico superior dam + cert. aplicaciones web' },
		{ label: 'experiencia', value: '6 meses — properly sl (full-stack, jmix + spring boot)' },
		{ label: 'stack actual', value: 'python, sql · angular, spring boot' },
		{ label: 'enfoque', value: `análisis de datos · ${profile.focus}` },
		{ label: 'también me interesa', value: 'c, go' },
		{ label: 'estado', value: 'buscando nueva oportunidad' },
	] satisfies AboutFact[],
};
