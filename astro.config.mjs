// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// URL de producción (Cloudflare Pages). Se usa para URLs absolutas:
	// canonical, sitemap y Open Graph (import.meta.env.SITE).
	site: 'https://adrian-romero.pages.dev',
	vite: {
		plugins: [tailwindcss()],
	},
});
