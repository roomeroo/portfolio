# Proposal

## Why

A portfolio that does not appear when someone searches the owner's name, or that shares as a bare link on LinkedIn, loses most of its value. The owner also wants to know whether anyone visits, but without cookie banners and at zero cost.

## What Changes

- Per-page, per-locale meta description, canonical URL, Open Graph and Twitter card tags.
- Branded Open Graph images (1200×630) per locale for the home page, plus per-project images (cover, or the default).
- JSON-LD `Person` structured data on the home page (name, job title, sameAs LinkedIn/GitHub).
- A sitemap with es/en alternates, and `robots.txt` pointing to it. Utility pages (404) are `noindex` and left out of the sitemap.
- Cloudflare Web Analytics (free, cookieless) loaded only on the production deployment.
- A Content-Security-Policy header covering the site's real third-party origins (the analytics beacon). `add-contact-form` later extends it with Turnstile.
- Out of scope: paid SEO tools, Google Analytics or any cookie-based tracking, a blog/RSS.

## Capabilities

### New Capabilities

- `seo-metadata`: search and social-sharing metadata, structured data, sitemap and robots.
- `web-analytics`: privacy-friendly visit measurement.

### Modified Capabilities

- `deployment`: adds a Content-Security-Policy to the served headers.

## Impact

- `BaseLayout.astro` (new SEO props), new `src/components/Seo.astro`, `scripts/generate-og.mjs` (sharp, like the favicons) or static PNGs in `public/og/`, `public/robots.txt` (or a generated one), `@astrojs/sitemap` integration (new dependency, free), and `public/_headers`.
- Env var `PUBLIC_CF_BEACON_TOKEN` (build-time, production only).
