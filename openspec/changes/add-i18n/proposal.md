# Proposal

## Why

The owner wants opportunities beyond Spain (open to relocation), and the site is Spanish-only. An English version doubles the audience. It must land **before** the new sections (projects, experience, certificates, contact), so each of them is built bilingual from the start instead of being retrofitted.

## What Changes

- Two locales: Spanish (default, no prefix: `/`) and English (`/en/`).
- A language switcher in the top bar that links to the same page in the other locale.
- All UI strings (top bar, hero, About, status panel, marquee jokes, 404) move to per-locale dictionaries. The profile and About content get an English version.
- `<html lang>`, `hreflang` alternates and the page title follow the active locale.
- Section anchors are localised (`#sobre-mi` / `#about`).
- Out of scope: automatic redirect based on browser language, translating the photo caption style (it is translated, not redesigned), and any locale beyond es/en.

## Capabilities

### New Capabilities

- `i18n`: locale routing, the language switcher, translated UI strings, and the completeness rule for every locale.

### Modified Capabilities

- `site-shell`: the document language and title depend on the active locale.
- `about-section`: the anchor is localised.

## Impact

- `astro.config.mjs` (`i18n` config), new `src/i18n/` (dictionaries and helpers), `src/pages/en/index.astro` (or a shared page component rendered by both routes), `BaseLayout.astro` (lang, alternates), all components with copy, `src/data/*`.
- No new dependencies (built-in Astro i18n routing).
