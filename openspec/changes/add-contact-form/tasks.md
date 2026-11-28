## 1. Accounts and secrets (owner)

- [ ] 1.1 Owner creates a free Resend account with the destination email and creates an API key
- [ ] 1.2 Owner creates a Turnstile widget in Cloudflare for `adrian-romero.pages.dev` (and `localhost`) and gets the site and secret keys
- [ ] 1.3 Owner sets `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `PUBLIC_TURNSTILE_SITE_KEY` in Cloudflare Pages (production and preview)

## 2. Endpoint

- [ ] 2.1 Add the `wrangler` and `@cloudflare/workers-types` dev dependencies, the `dev:functions` script, and `.dev.vars` to `.gitignore`
- [ ] 2.2 Create the shared `src/lib/contact-schema.ts` (limits plus field validation)
- [ ] 2.3 Create `functions/api/contact.ts`: method check, honeypot, Turnstile verify, validation, `sendEmail` via Resend, JSON vs 303 response modes, no logging of contents
- [ ] 2.4 Create the static result pages `/contacto/enviado`, `/contacto/error`, `/en/contact/sent` and `/en/contact/error` (noindex, link back home)

## 3. Form

- [ ] 3.1 Add the form to `Contact.astro` in the slot left by `add-contact-section` (labels, honeypot, Turnstile container, aria-live region, privacy note); render it only when `PUBLIC_TURNSTILE_SITE_KEY` is set
- [ ] 3.2 Create `src/scripts/contact-form.ts`: lazy-load Turnstile, client validation with inline errors, fetch submit, sending/success/error states
- [ ] 3.3 Add all es/en dictionary keys (labels, errors, states, privacy note, result pages)

## 4. CSP and SEO

- [ ] 4.1 If the CSP from `add-seo-and-analytics` exists, add `https://challenges.cloudflare.com` to `script-src` and `frame-src`
- [ ] 4.2 If the sitemap exists, exclude the result pages from it

## 5. Verify

- [ ] 5.1 Locally with `wrangler pages dev` and Turnstile test keys: success, validation error, invalid token (403), honeypot, and provider error (bad API key → 502)
- [ ] 5.2 With JS disabled: submit, then land on the static success page
- [ ] 5.3 Build without `PUBLIC_TURNSTILE_SITE_KEY`: no form, only the direct links
- [ ] 5.4 Search `dist/` for secret values: none found
- [ ] 5.5 Preview deploy: send a real message, receive it with reply-to set correctly, and see no CSP violations
- [ ] 5.6 Manual check at <640px, 768px and 1024px+, keyboard-only submit, screen-reader announcement
- [ ] 5.7 `npm run check` and `npm run build` pass
