# Proposal

## Why

`add-contact-section` ships the closing call to action with direct links only. A form lets recruiters write without opening an email client, and it also shows real back-end skill (a serverless endpoint with validation and bot protection). It must cost nothing, so it runs on a Cloudflare Pages Function. The owner deferred it to a later change (decision of 2026-11-27) so that the rest of the site can go live without accounts or secrets.

## What Changes

- A contact form (name, email, message) inside the existing "// 05" contact section, in the slot left by `add-contact-section`. The direct links stay visible as the fallback.
- The form is protected by Cloudflare Turnstile (free) and a honeypot field. It is sent to a Pages Function at `/api/contact`, which validates the input and emails the message to the owner through Resend (free tier).
- Progressive enhancement: the form works without JavaScript (full-page POST, then a redirect to a static result page). With JS it submits inline and shows the result without leaving the page.
- A short privacy note under the form.
- Static, `noindex` result pages: `/contacto/enviado`, `/contacto/error`, `/en/contact/sent`, `/en/contact/error`.
- If a Content-Security-Policy already exists (`add-seo-and-analytics`), it is extended with the Turnstile origin.
- Out of scope: storing messages (no database), auto-replies to the sender, newsletter, chat widgets.

## Capabilities

### New Capabilities

- `contact-api`: the server endpoint that validates, protects and delivers contact messages.

### Modified Capabilities

- `contact`: adds the form, its states, the no-JS path and the privacy note.
- `deployment`: the CSP allows the Turnstile origin.
- `seo-metadata`: the contact result pages are `noindex` and left out of the sitemap.

## Impact

- New `functions/api/contact.ts` (Pages Function), `src/lib/contact-schema.ts`, `src/scripts/contact-form.ts`, result pages under `src/pages/contacto/` and `src/pages/en/contact/`, changes to `src/components/Contact.astro`, dictionary keys.
- New env vars/secrets in Cloudflare Pages: `TURNSTILE_SECRET_KEY`, `PUBLIC_TURNSTILE_SITE_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`.
- External free services: Cloudflare Turnstile and Resend (free tier). See design.md.
- `public/_headers`: Turnstile origin in the CSP.
- Dev dependencies: `wrangler` and `@cloudflare/workers-types`, to run and type Functions locally.
- Depends on `setup-cloudflare-deploy`, `add-i18n` and `add-contact-section`. Best applied after `add-seo-and-analytics`, so the CSP exists and is only extended.
