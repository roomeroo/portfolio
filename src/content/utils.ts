import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/utils';

type CollectionName = 'projects' | 'experience' | 'certificates';

// Slug sin el prefijo de idioma: "es/dashboard-ventas" -> "dashboard-ventas".
export const entrySlug = (id: string) => id.split('/').slice(1).join('/');

// Único punto de filtrado de borradores: en producción (build) se excluyen; en dev se muestran.
export async function getPublished<C extends CollectionName>(
	collection: C,
	locale: Locale,
): Promise<CollectionEntry<C>[]> {
	const entries = await getCollection(collection, (entry) => {
		const data = entry.data as { draft?: boolean };
		return entry.id.startsWith(`${locale}/`) && (import.meta.env.PROD ? !data.draft : true);
	});
	return entries as CollectionEntry<C>[];
}

// Falla el build si un slug existe en un solo idioma.
export async function assertLocalePairs(collection: CollectionName, locales: readonly Locale[]) {
	const all = await getCollection(collection);
	const bySlug = new Map<string, Set<string>>();
	for (const entry of all) {
		const slug = entrySlug(entry.id);
		bySlug.set(slug, (bySlug.get(slug) ?? new Set()).add(entry.id.split('/')[0]));
	}
	for (const [slug, present] of bySlug) {
		const missing = locales.filter((l) => !present.has(l));
		if (missing.length) {
			throw new Error(
				`[${collection}] "${slug}" no tiene traducción en: ${missing.join(', ')}`,
			);
		}
	}
}
