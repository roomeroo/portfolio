# Spec Delta

## ADDED Requirements

### Requirement: Content Security Policy
All HTML responses SHALL include a Content-Security-Policy that allows only the site's own origin plus the third-party origins the site actually uses (Cloudflare Web Analytics; `add-contact-form` later adds Cloudflare Turnstile), and that forbids framing (`frame-ancestors 'none'`) and plugins (`object-src 'none'`).

#### Scenario: Unexpected script
- **WHEN** a page tries to load a script from an unlisted origin
- **THEN** the browser blocks it

#### Scenario: Site still works
- **WHEN** the production site loads with the CSP active
- **THEN** the scramble, cursor, marquee, status clock and analytics all work with no CSP violations in the console
