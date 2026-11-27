export interface AboutFact {
	label: string;
	value: string;
}

export interface AboutEducation {
	text: string;
	institution: string;
	url: string;
}

export const about = {
	title: 'Sobre mí',
	lead: 'Full-stack developer. Técnico Superior en DAM y en Desarrollo de Aplicaciones Web, con experiencia real en producción y ahora especializándome en Inteligencia Artificial y Big Data.',
	education: {
		text: 'Curso de Especialización en Inteligencia Artificial y Big Data',
		institution: 'CPIFP Alan Turing',
		url: 'https://fpalanturing.es/ce-iabd/',
	} satisfies AboutEducation,
	paragraphs: [
		'Ya he trabajado 6 meses en Properly SL como desarrollador full-stack, con JMIX y Spring Boot en producción.',
		'En el día a día uso Angular y Spring Boot, pero lo que más me interesa es el backend: quiero seguir profundizando en lenguajes como C y Go.',
		'Sigo en Málaga, aunque no me importaría mudarme. Busco mi próxima oportunidad como desarrollador, y estoy abierto a colaborar en hackathons y proyectos.',
	],
	facts: [
		{ label: 'ubicación', value: 'málaga, españa (abierto a mudanza)' },
		{ label: 'formación', value: 'técnico superior dam + cert. aplicaciones web' },
		{ label: 'experiencia', value: '6 meses — properly sl (full-stack, jmix + spring boot)' },
		{ label: 'stack actual', value: 'angular, spring boot' },
		{ label: 'me interesa', value: 'backend — c, go' },
		{ label: 'estado', value: 'buscando nueva oportunidad' },
	] satisfies AboutFact[],
};
