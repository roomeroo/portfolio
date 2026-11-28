// Fuente única de los datos de perfil. El top bar, About y StatusPanel leen de aquí,
// así el título y la ubicación no se contradicen entre secciones.
export const profile = {
	role: 'data analyst & full-stack developer',
	location: 'málaga, españa',
	tagline: 'Creo software simple para resolver problemas complejos.',
	// Temas que rotan en el panel de estado; el primero es el valor por defecto
	// (sin JS o con movimiento reducido).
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

	// Versiones cortas para el panel de estado (hay poco ancho).
	status: {
		role: 'data · full-stack',
		location: 'málaga',
	},
};
