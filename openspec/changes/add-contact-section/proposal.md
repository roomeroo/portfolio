# Proposal

## Why

The page ends after About and gives no closing call to action. Contact is only a small mailto in the top bar. Recruiters who scroll through projects and experience need an obvious, low-friction way to reach out at the end. This change adds that closing section with direct links only. It needs no backend, no accounts and no secrets. The contact form is a separate, later change (`add-contact-form`).

## What Changes

- New closing section "// 05 Contacto" / "Contact": a big call-to-action heading (e.g. "¿Hablamos?" / "Let's talk?") that plays the scramble reveal when it scrolls into view, plus large direct links (email, LinkedIn, GitHub).
- The scramble script is generalised so it can animate any `[data-scramble]` element, optionally on first intersection.
- A site footer: copyright with the current year, a back-to-top link, and a "hecho con Astro" / "built with Astro" note.
- Out of scope (owner decision, 2026-11-27): the contact form, its serverless endpoint, Turnstile and the email provider. They move to `add-contact-form`. Also out of scope: storing messages, auto-replies, newsletter, chat widgets.

## Capabilities

### New Capabilities

- `contact`: the closing contact section with its call to action and direct links.

### Modified Capabilities

- `site-shell`: adds the site footer.

## Impact

- New `src/components/Contact.astro`, `src/components/Footer.astro`, changes to `src/scripts/scramble.ts`, dictionary keys.
- No new dependencies, no environment variables, no third-party origins.
