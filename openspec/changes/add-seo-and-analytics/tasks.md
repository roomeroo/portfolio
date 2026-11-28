## 1. Metadata

- [ ] 1.1 Add the SEO props to `BaseLayout` and create `Seo.astro` (description, canonical, OG, Twitter, robots)
- [ ] 1.2 Add the localised default descriptions to the dictionaries; pass project title, summary and cover on detail pages
- [ ] 1.3 Add the `Person` JSON-LD to the home view using the profile data (role per locale, sameAs links)
- [ ] 1.4 Mark the 404 page `noindex`

## 2. OG images

- [ ] 2.1 Create `scripts/generate-og.mjs` and the `npm run og` script; generate `public/og/home-es.png` and `home-en.png`
- [ ] 2.2 Visual check of the images; switch to Satori only if the text rendering is poor

## 3. Sitemap and robots

- [ ] 3.1 Read the `@astrojs/sitemap` docs, install it, and configure i18n and the filter
- [ ] 3.2 Add `public/robots.txt` with the sitemap URL

## 4. Preview handling and analytics

- [ ] 4.1 Add a build flag `isProductionDeploy` (`CF_PAGES_BRANCH === 'main'`) used for robots meta, analytics and the `X-Robots-Tag` post-build step
- [ ] 4.2 Owner enables Web Analytics in Cloudflare and sets `PUBLIC_CF_BEACON_TOKEN` for the Production environment only
- [ ] 4.3 Render the beacon script conditionally (deferred)

## 5. CSP

- [ ] 5.1 Check Astro 7 CSP support; implement the policy from design.md as Report-Only
- [ ] 5.2 On a preview deploy, exercise every feature and fix the violations; then switch to an enforced `Content-Security-Policy`

## 6. Verify

- [ ] 6.1 Validate OG tags with a share-preview tool and JSON-LD with a structured-data validator
- [ ] 6.2 Check that `dist/sitemap-index.xml` has no drafts or utility pages and includes the es/en alternates
- [ ] 6.3 Confirm no analytics in dev or preview, and the beacon present in production
- [ ] 6.4 `npm run check` and `npm run build` pass
