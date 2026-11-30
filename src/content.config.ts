import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un archivo por idioma: src/content/projects/<locale>/<slug>.md (id: "es/<slug>").
const projects = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: ({ image }) =>
		z
			.object({
				title: z.string(),
				summary: z.string().max(140),
				category: z.enum(['data', 'full-stack', 'backend', 'frontend', 'ai']),
				year: z.number().int(),
				date: z.coerce.date(),
				role: z.string(),
				stack: z.array(z.string()).min(1),
				repoUrl: z.url().optional(),
				demoUrl: z.url().optional(),
				cover: image().optional(),
				coverAlt: z.string().optional(),
				images: z.array(z.object({ src: image(), alt: z.string() })).default([]),
				featured: z.boolean().default(false),
				order: z.number().optional(),
				draft: z.boolean().default(false),
			})
			.refine((d) => !d.cover || d.coverAlt, {
				message: 'coverAlt es obligatorio cuando hay cover',
				path: ['coverAlt'],
			}),
});

// Un archivo por idioma: src/content/experience/<locale>/<slug>.md. El cuerpo es la descripción corta.
const experience = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
	schema: z
		.object({
			kind: z.enum(['work', 'internship', 'education']),
			organization: z.string(),
			organizationUrl: z.url().optional(),
			location: z.string(),
			title: z.string(),
			start: z.coerce.date(),
			end: z.coerce.date().optional(),
			stack: z.array(z.string()).default([]),
			draft: z.boolean().default(false),
		})
		.refine((d) => !d.end || d.end >= d.start, {
			message: 'end no puede ser anterior a start',
			path: ['end'],
		}),
});

// Un archivo por idioma: src/content/certificates/<locale>/<slug>.md. Solo frontmatter.
const certificates = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/certificates' }),
	schema: ({ image }) =>
		z
			.object({
				name: z.string(),
				issuer: z.string(),
				issued: z.coerce.date(),
				expires: z.coerce.date().optional(),
				credentialId: z.string().optional(),
				url: z.url().optional(),
				skills: z.array(z.string()).default([]),
				logo: image().optional(),
				logoAlt: z.string().optional(),
				draft: z.boolean().default(false),
			})
			.refine((d) => !d.logo || d.logoAlt, {
				message: 'logoAlt es obligatorio cuando hay logo',
				path: ['logoAlt'],
			}),
});

export const collections = { projects, experience, certificates };
