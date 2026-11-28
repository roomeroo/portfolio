# Design

## Context

Astro builds a fully static site (no adapter). Cloudflare Pages serves `dist/` and supports `_headers` files and, later, a `functions/` directory for server code. It also serves `404.html` automatically for unknown paths.

## Goals / Non-Goals

**Goals:**
- Zero-cost hosting with production and preview environments.
- Keep the project adapter-free (pure static), so local `npm run build` equals production.

**Non-Goals:**
- Custom domain setup (the owner can add one later in the dashboard; only `site` changes).
- CI tests beyond the build itself.

## Decisions

- **Git integration in the Pages dashboard** (build command `npm run build`, output `dist`), instead of a GitHub Actions + `wrangler pages deploy` workflow. Git integration is free, gives automatic previews, and needs no secrets in GitHub. Alternative: Actions, which adds config and secrets for no benefit here.
- **No `@astrojs/cloudflare` adapter.** The site stays static. The future contact endpoint uses Pages Functions (`functions/` at the repo root), which work alongside static output without an adapter. Alternative: the adapter with SSR, which is unnecessary and adds runtime constraints.
- **`site` value**: set `site` in `astro.config.mjs` to the production URL (`https://adrian-romero.pages.dev`; project name chosen by the owner on 2026-11-27). It is read from `import.meta.env.SITE` wherever absolute URLs are needed.
- **Node version** with a `.node-version` file containing `22` (respected by Pages build image v2+). The `NODE_VERSION` env var is the fallback if needed.
- **`public/_headers`**:
  ```
  /*
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    X-Frame-Options: DENY
    Permissions-Policy: camera=(), microphone=(), geolocation=()
  /_astro/*
    Cache-Control: public, max-age=31536000, immutable
  ```
  A Content-Security-Policy is deliberately deferred to `add-seo-and-analytics` (analytics beacon) and extended by `add-contact-form` (Turnstile).
- **404 page**: `src/pages/404.astro` using `BaseLayout`. It reuses the scramble effect on the "404" heading for consistency.

## Risks / Trade-offs

- [Pages vs Workers: Cloudflare is steering new projects to Workers with static assets] → Pages remains supported and free. The site has no adapter, so moving to Workers static assets later is a config change, not a code change.
- [Preview URLs are public] → Acceptable: there is no secret content. Placeholder content is draft and excluded from all builds.

## Open Questions

_None._ The Pages project name is `adrian-romero` (resolved 2026-11-27).
