# Design

## Context

The site is static on Cloudflare Pages and bilingual (`add-i18n`). The contact section (`add-contact-section`) already exists with a list of direct links, and the top bar lives in `Home.astro`. `public/_headers` currently only sets long-lived caching for `/_astro/*`. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A stable, same-origin CV download that the owner updates by replacing a file.
- Visitors never receive an outdated CV after the owner replaces it.

**Non-Goals:**
- Linking to an external file host (Google Drive or similar).
- Generating the PDF from site content.

## Decisions

- **Hosting**: PDFs live in `public/cv/` and are served by Cloudflare Pages from the site's own domain. Alternative: a shared Google Drive link, which updates without a deploy but depends on an external service, is public, cannot use the `download` attribute (cross-origin) and may show interstitial pages. Updating a PDF here means replacing the file and pushing, which already triggers a deploy.
- **Existence check**: `src/lib/cv.ts` exposes `getCvHref(locale)`, which checks `public/cv/adrian-romero-cv-<locale>.pdf` with `existsSync` at build time and returns the href or `null`. Components render the link only when it is not null, so a missing file never produces a broken link.
- **Component**: a single `CvLink.astro` used by the top bar and the contact section, with the `download` attribute (descriptive filename) and an accessible description announcing a PDF. In the contact section it is added to the existing links list.
- **Caching**: add a `/cv/*` rule to `public/_headers` with `Cache-Control: public, max-age=0, must-revalidate`, so browsers and the CDN revalidate on every request and a replaced PDF is served right away. PDFs are small, so the cost is negligible. Alternative: versioned filenames, rejected because the link in the spec has a fixed name.

## Risks / Trade-offs

- [A visitor has the old CV cached] → The `/cv/*` revalidation header. Verify it in the deployed response headers.
- [The build runs without one of the PDFs] → The link is hidden for that locale by design; check `dist/` after adding the files.
- [The CV contains personal data and is public] → The owner reviews the content before adding the PDFs to the repo.
