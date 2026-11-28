# Design

## Context

`site` is set (`setup-cloudflare-deploy`), and hreflang alternates already exist (`add-i18n`). `BaseLayout` takes `title`, `locale` and `alternates`. The only third-party origin at this point is the Cloudflare beacon. The contact form with Turnstile is a later change (`add-contact-form`), which extends the CSP and the sitemap filter.

## Goals / Non-Goals

**Goals:**
- One `Seo.astro` component fed by props, so each page declares its title, description, image and noindex.

**Non-Goals:**
- Dynamic OG image generation at request time.

## Decisions

- **SEO props**: `BaseLayout` gets `description`, `image?`, `noindex?` and `type?` ('website' | 'article'). `Seo.astro` renders canonical, OG, Twitter and robots tags. Defaults come from the i18n dictionary.
- **OG images**: `scripts/generate-og.mjs` with sharp. It composes an SVG (name in Archivo, role in JetBrains Mono, accent band, monogram) for es and en into `public/og/home-{es,en}.png`, run via `npm run og`, the same approach as the favicons. Fonts must be embedded or converted to paths: load the `.woff2` from `@fontsource` and pass it to sharp/librsvg via `fontfile`, or pre-render text with a fallback. Alternative: Satori (`satori` + `@resvg/resvg-js`), which has better text rendering but adds two dependencies. Pick Satori only if sharp's text rendering looks poor.
- **Sitemap**: the `@astrojs/sitemap` integration with its `i18n` option (`defaultLocale: 'es'`, `locales: { es: 'es-ES', en: 'en' }`) and a `filter` that excludes 404 (`add-contact-form` later adds `/contacto/*` and `/en/contact/*`). Drafts are already absent from the build. `public/robots.txt` contains `Sitemap: <site>/sitemap-index.xml`.
- **Preview noindex**: Pages exposes `CF_PAGES_BRANCH` at build time. If it is not `main`, append an `X-Robots-Tag: noindex` rule to the `_headers` output (a tiny post-build script), and also render `<meta name="robots" content="noindex">` from `import.meta.env`. The same flag gates analytics.
- **Analytics**: render `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"…"}'>` only when `PUBLIC_CF_BEACON_TOKEN` is set and the build is production on `main`. Alternative: the one-click "enable Web Analytics" in the Pages dashboard (auto-injects). Rejected, because it is invisible in code and also injects into previews.
- **CSP**: check whether Astro 7 offers built-in CSP support (hash-based, for inline scripts and styles) and use it if so. Otherwise, set the header in `_headers`: `default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://cloudflareinsights.com; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'`. Then verify that Astro emits no inline `<script>`. If it does, add hashes or configure scripts to be external. Ship as `Content-Security-Policy-Report-Only` on a preview first, then enforce.

## Risks / Trade-offs

- [The CSP breaks inline scripts or `set:html` SVGs] → Report-only phase on a preview. Inline SVG markup is not script, so it is unaffected.
- [Text rendering in generated OG images] → Visual check. Fall back to Satori.
- [`CF_PAGES_BRANCH` semantics change] → Also gate on `PUBLIC_CF_BEACON_TOKEN`, which is only set for the Production environment in the dashboard.
