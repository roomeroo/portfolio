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

export const collections = { projects };
