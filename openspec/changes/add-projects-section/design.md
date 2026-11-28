# Design

## Context

After `add-i18n` there are typed dictionaries, `localizePath`, a route map and a locale-aware home view. No content collections exist yet. Astro 7 content collections are defined in `src/content.config.ts` with loaders. Check the current docs for the exact `glob` loader and `getCollection` APIs.

## Goals / Non-Goals

**Goals:**
- A content pattern that the experience and certificates sections copy with minimal change.
- Markdown bodies, so the owner writes case studies without touching components.

**Non-Goals:**
- MDX or interactive components inside case studies (can be added later).
- Client-side filtering.

## Decisions

- **File layout**: `src/content/projects/<locale>/<slug>.md`, loaded with the `glob` loader (`pattern: '**/*.md'`). Locale and slug come from the entry id (`es/dashboard-ventas`). Alternative: one file with both languages in frontmatter. Rejected, because a Markdown body cannot be bilingual in one file.
- **Schema (zod)**: `title`, `summary` (≤ 140 chars), `category: enum(['data','full-stack','backend','frontend','ai'])`, `year: number`, `date: date`, `role: string`, `stack: string[] (min 1)`, `repoUrl?: url`, `demoUrl?: url`, `cover?: image()`, `coverAlt?: string` (required if `cover`), `featured: boolean = false`, `order?: number`, `draft: boolean = false`.
- **Shared helper `src/content/utils.ts`**: `getPublished(collection, locale)` filters by locale prefix and by `import.meta.env.PROD ? !draft : true`. Every listing and every `getStaticPaths` uses this helper, which is the single enforcement point for `content-drafts`. A `assertLocalePairs(collection)` check throws at build time if a slug exists in only one locale (this fulfils the i18n "build fails on missing translations" rule for content).
- **Routes**: `src/pages/proyectos/[slug].astro` and `src/pages/en/projects/[slug].astro`, both thin wrappers over a `ProjectDetail` view. Add `projects: { es: 'proyectos', en: 'projects' }` to the route map, and the switcher uses it.
- **Card visuals**: mono category label in accent, chips with `border-text-secondary/30`, arrow `→` that translates 4px on hover (`motion-safe:` utilities). The whole card is a single `<a>` with the title inside a heading, to keep one tab stop.
- **Case-study typography**: style the Markdown body with a small set of scoped styles (headings in Archivo, mono code blocks, accent links) instead of adding `@tailwindcss/typography`, to avoid a dependency and keep the brand look.
- **Placeholders**: `[placeholder] Análisis de ventas` (category data, featured) and `[placeholder] App full-stack` (category full-stack), in es and en, `draft: true`.

## Risks / Trade-offs

- [A production build with only drafts hides the whole section] → Intended (spec). The owner sees everything in dev.
- [Large cover images] → Always rendered through `astro:assets` `<Image>` with explicit widths and lazy loading below the fold.
