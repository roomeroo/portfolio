# Spec Delta

## Purpose

Defines how the portfolio is built and served on Cloudflare Pages at zero cost: production and preview environments, build settings, HTTP headers and caching.

## ADDED Requirements

### Requirement: Production deployment from main
Every push to the `main` branch SHALL trigger a build (`npm run build`, output `dist/`) and publish it to the production URL on Cloudflare Pages' free plan.

#### Scenario: Merge to main
- **WHEN** a commit lands on `main`
- **THEN** the production site serves that commit's build within minutes

#### Scenario: Failed build
- **WHEN** the build fails
- **THEN** production keeps serving the previous successful deployment

### Requirement: Preview deployments
Every push to a branch other than `main` SHALL produce a preview deployment at its own URL, without affecting production.

#### Scenario: Feature branch
- **WHEN** the owner pushes branch `feat/projects`
- **THEN** a preview URL serves that branch and production is unchanged

### Requirement: Reproducible build environment
The build SHALL run on a Node version that satisfies the `engines` field of `package.json`.

#### Scenario: Node version
- **WHEN** Cloudflare builds the project
- **THEN** it uses Node 22.12 or newer

### Requirement: Security headers
All responses SHALL include `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` and a `Permissions-Policy` that disables camera, microphone and geolocation.

#### Scenario: Header check
- **WHEN** a client requests any page
- **THEN** the response carries the listed headers

### Requirement: Asset caching
Fingerprinted build assets (under `/_astro/`) SHALL be served with `Cache-Control: public, max-age=31536000, immutable`. HTML SHALL NOT be cached long-term, so new deployments are visible immediately.

#### Scenario: Redeploy
- **WHEN** a new version is deployed
- **THEN** a returning visitor gets the new HTML on the next load, while unchanged hashed assets come from cache

### Requirement: Canonical site URL
The build SHALL know the production base URL, so absolute URLs (canonical, sitemap, Open Graph) point to production.

#### Scenario: Absolute URL generation
- **WHEN** a page needs its absolute URL
- **THEN** it is built from the configured production URL, not from localhost or a preview host
