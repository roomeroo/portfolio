# Design

## Context

Single page `src/pages/index.astro` with copy spread across components and `src/data/*.ts` (consolidated by `reposition-data-profile`). Astro ships built-in i18n routing.

## Goals / Non-Goals

**Goals:**
- Type-safe dictionaries, so a missing translation is a compile error.
- One page implementation rendered for both locales (no duplicated markup).

**Non-Goals:**
- Runtime locale detection or cookies.
- A CMS or translation service.

## Decisions

- **Astro i18n config**: `i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } }`. Check the current Astro 7 docs for exact option names before coding.
- **Shared page component**: move the home markup to `src/views/Home.astro` (or `src/components/pages/Home.astro`) taking a `locale` prop. `src/pages/index.astro` and `src/pages/en/index.astro` are thin wrappers. Alternative: `[...locale]` dynamic route with `getStaticPaths`. This is equally valid, but harder to read for two locales.
- **Dictionaries**: `src/i18n/ui.ts` exports `ui = { es: {...}, en: {...} } as const`, with `en` typed `satisfies Record<keyof typeof ui.es, string>` so missing keys fail `astro check`. A helper `useTranslations(locale)` returns `t(key)`. Also `getLocale(Astro.currentLocale)` and `localizePath(path, locale)`.
- **Structured content** (`profile`, `about`, `marqueeItems`): each data module exports `{ es, en }` objects of the same TS type. Text marquee items get `{ es, en }` labels, and tech names repeat the same value.
- **Localised route segments**: a route map in `src/i18n/routes.ts` (`projects: { es: 'proyectos', en: 'projects' }`, and so on) used by `localizePath` and the switcher. Later sections add their entries here.
- **Switcher**: computes the counterpart URL at build time from the current route and the route map. No JS.
- **hreflang** in `BaseLayout`, built from `Astro.site` plus the counterpart path. BaseLayout receives `locale` and `alternates` props.

## Risks / Trade-offs

- [Two sources to keep in sync for long prose] → Type checking enforces presence, not quality. The owner reviews the English copy.
- [The scramble measures text width per locale] → Same name in both locales, so there is no impact. Re-check if the tagline is ever scrambled.
