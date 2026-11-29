# content-drafts Specification

## Purpose

Guarantees that placeholder or unfinished content (projects, experience, certificates) can live in the repository without ever being published as if it were real.

## Requirements

### Requirement: Drafts excluded from builds
Any content entry marked as draft SHALL be excluded from `npm run build` output (production and preview deployments): it SHALL NOT appear in listings, detail pages, sitemaps or any generated URL.

#### Scenario: Draft project in production
- **WHEN** a project is marked draft and the site is built
- **THEN** no page, card or link for that project exists in `dist/`

### Requirement: Drafts visible in development
During local development, draft entries SHALL be rendered and clearly marked with a visible "draft" badge, so the owner can preview layout with placeholder content.

#### Scenario: Dev server
- **WHEN** the owner runs the dev server with a draft project
- **THEN** the card and detail page are shown with a "draft" badge

### Requirement: Placeholders are drafts
Placeholder content created before the owner provides real data SHALL be marked draft and SHALL be identifiable as placeholder (e.g. titles or bodies prefixed with "[placeholder]").

#### Scenario: Placeholder audit
- **WHEN** the repository is searched for "[placeholder]"
- **THEN** every match belongs to an entry marked draft
