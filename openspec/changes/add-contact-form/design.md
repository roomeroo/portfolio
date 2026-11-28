# Design

## Context

The site is static on Cloudflare Pages (`setup-cloudflare-deploy`) with no adapter. Pages Functions placed in `functions/` at the repo root are deployed alongside `dist/`, and their free tier (shared with Workers: 100k requests/day) is ample. The production URL is `https://adrian-romero.pages.dev`, and the owner does **not** have a custom domain. `add-contact-section` already renders the "// 05" section with direct links and leaves a column for the form.

## Goals / Non-Goals

**Goals:**
- Zero cost, no database, no custom domain required.
- Progressive enhancement: the form works with and without JS.

**Non-Goals:**
- Message persistence, an admin UI, auto-replies.

## Decisions

- **Endpoint as a Pages Function** (`functions/api/contact.ts` exporting `onRequestPost` and `onRequest` → 405), typed with `@cloudflare/workers-types`. Alternative: the Astro Cloudflare adapter with an API route. Rejected, because it would turn the whole site into SSR for one endpoint.
- **Email delivery: Resend (free tier: 3,000 emails/month, 100/day)** through its HTTP API with `fetch`. Without a verified domain, Resend can send from `onboarding@resend.dev` to the account owner's own address, which is exactly this use case. Alternatives considered:
  - Cloudflare Email Routing `send_email` binding: Cloudflare-native and free, but it requires a domain whose DNS is on Cloudflare and a Worker binding. Use it if the owner adds a domain later. Keep delivery behind a `sendEmail(env, msg)` function so the switch is local.
  - Third-party form services (Formspree, Web3Forms): free tiers with branding/limits, and the data passes through another processor. Rejected.
- **Turnstile**: widget script `https://challenges.cloudflare.com/turnstile/v0/api.js` loaded only on the home page, `render=explicit` when JS is enabled. Server verification POSTs to `https://challenges.cloudflare.com/turnstile/v0/siteverify` with `TURNSTILE_SECRET_KEY` and `CF-Connecting-IP`. Turnstile works without a custom domain (hostnames `adrian-romero.pages.dev`, its preview subdomains and `localhost`). Local dev uses Cloudflare's documented test keys.
- **Shared validation**: `src/lib/contact-schema.ts` (plain TS, no zod at runtime in the Function, to keep it small) is imported by both the client script and the Function, so the limits cannot drift.
- **Response mode**: `Accept: application/json` (sent by the JS submit) → JSON. Otherwise → 303 redirect to static result pages `/contacto/enviado` and `/contacto/error` (`/en/contact/sent` and `/en/contact/error`). These need zero JS. Alternative: redirect back to `/?status=ok#contacto` and read the query string. Rejected, because showing the status would require JS, which defeats the no-JS path.
- **Env vars** (Pages → Settings → Variables): `TURNSTILE_SECRET_KEY` (secret), `RESEND_API_KEY` (secret), `CONTACT_TO_EMAIL` (secret, the owner's address), `PUBLIC_TURNSTILE_SITE_KEY` (build-time, public). If `PUBLIC_TURNSTILE_SITE_KEY` is missing at build time, the form is not rendered and the section shows only the direct links. A half-configured deploy therefore never shows a broken form.
- **Local dev**: `npm run build && npx wrangler pages dev dist` runs the static site plus Functions, with a `.dev.vars` file (git-ignored) for secrets. Add the npm script `dev:functions`.
- **CSP**: add `https://challenges.cloudflare.com` to `script-src` and `frame-src` in the policy that `add-seo-and-analytics` defines. If that change has not landed yet, do not add a CSP here. Leave it to `add-seo-and-analytics`, which then has to include Turnstile.
- **Result pages and SEO**: the four result pages use `BaseLayout` with `noindex`, and they are added to the sitemap `filter` exclusions if the sitemap exists.

## Risks / Trade-offs

- [Resend's free tier or terms change] → Delivery is isolated in `sendEmail`. Swap to the Email Routing binding or another provider without touching the form.
- [Spam that passes Turnstile] → Honeypot, server validation, and optionally a free Cloudflare rate-limiting rule on `/api/contact` (dashboard).
- [GDPR: a personal data processor (Resend, US)] → The privacy note states the purpose and that nothing is stored. Data is only relayed by email.
- [The Turnstile script affects page weight] → Lazy-load it when the contact section approaches the viewport (IntersectionObserver).

## Migration Plan

Deploy the Function with secrets set first. Then ship the form. If the endpoint misbehaves, removing `PUBLIC_TURNSTILE_SITE_KEY` and redeploying hides the form and leaves the direct links.
