## 1. Infrastructure

- [ ] 1.1 Read the current Astro docs on i18n routing and add the `i18n` config to `astro.config.mjs`
- [ ] 1.2 Create `src/i18n/ui.ts` (typed es/en dictionaries), `src/i18n/utils.ts` (`useTranslations`, `getLocale`, `localizePath`) and `src/i18n/routes.ts`
- [ ] 1.3 `BaseLayout.astro`: accept `locale` and `alternates`, set `<html lang>`, and emit hreflang es/en/x-default with absolute URLs

## 2. Shared home view

- [ ] 2.1 Move the home markup into a locale-aware view component; `src/pages/index.astro` and `src/pages/en/index.astro` render it
- [ ] 2.2 Replace every hard-coded string in the top bar, hero, photo alt/caption, About, StatusPanel, Marquee and 404 with dictionary or data lookups
- [ ] 2.3 Convert `profile`, `about` and `marqueeItems` data to `{ es, en }`
- [ ] 2.4 Localise the About anchor (`sobre-mi` / `about`)
- [ ] 2.5 Make the 404 page bilingual (Spanish text with an English line, or detect `/en/` from the path client-side; keep it simple)

## 3. Language switcher

- [ ] 3.1 Add the "es / en" switcher to the top bar with `hreflang`, `lang` and `aria-current` on the active locale
- [ ] 3.2 Owner reviews the English copy

## 4. Verify

- [ ] 4.1 Remove one `en` key temporarily and confirm `npm run check` fails, then restore it
- [ ] 4.2 Manual check of `/` and `/en/` at <640px, 768px and 1024px+ (the switcher fits in the mobile top bar)
- [ ] 4.3 `npm run check` and `npm run build` pass; `dist/en/index.html` exists
