# Spec Delta

## ADDED Requirements

### Requirement: CSP allows Turnstile
When a Content-Security-Policy is served, it SHALL allow Cloudflare Turnstile (`https://challenges.cloudflare.com`) for scripts and frames, and no other new origin.

#### Scenario: Form with CSP active
- **WHEN** the production site loads with the CSP active and the contact form is shown
- **THEN** the Turnstile challenge loads and the browser console shows no CSP violations
