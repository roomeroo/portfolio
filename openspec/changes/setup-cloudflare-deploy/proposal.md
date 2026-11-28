# Proposal

## Why

The portfolio is not online yet, so it cannot help the job search. Deploying early to Cloudflare Pages (free) gives every later change a production URL and a preview URL per branch. It also gives the future contact form (`add-contact-form`) a place to run server code.

## What Changes

- Connect the GitHub repository to a Cloudflare Pages project. Pushes to `main` deploy to production, and other branches get preview deployments.
- Pin the Node version used by the build to match `package.json` engines (>= 22.12).
- Declare the production site URL in the Astro config. This is needed later for canonical URLs, the sitemap and Open Graph.
- Add a `public/_headers` file with security headers and long-lived caching for hashed assets.
- Add a custom, on-brand 404 page.
- Document deployment in the README.
- Out of scope: custom domain purchase/DNS (optional, can be added later without spec changes), the contact-form Function (that is `add-contact-section`), and analytics.

## Capabilities

### New Capabilities

- `deployment`: how the site is built and served in production and preview environments, including the headers and caching it serves.

### Modified Capabilities

- `site-shell`: adds a custom "not found" page.

## Impact

- New: `public/_headers`, `src/pages/404.astro`, `.node-version` (or `NODE_VERSION` env in Pages), README section.
- `astro.config.mjs`: `site` option.
- External: a Cloudflare account (free) and a Pages project linked to the GitHub repo. This is done by the owner in the dashboard.
