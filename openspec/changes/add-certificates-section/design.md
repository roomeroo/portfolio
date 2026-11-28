# Design

## Context

Same content pattern and helpers as projects and experience. Certificates have little or no prose, so a body is not needed.

## Goals / Non-Goals

**Goals:**
- Minimal authoring effort: one small file per certificate and locale.

**Non-Goals:**
- Per-certificate pages.

## Decisions

- **Format**: `src/content/certificates/<locale>/<slug>.md` with frontmatter only, the same layout as the other collections for consistency. Alternative: a single `certificates.json` with `{ es, en }` fields, which is less consistent and makes the draft and pair checks diverge.
- **Schema**: `name`, `issuer`, `issued: date`, `expires?: date`, `credentialId?: string`, `url?: url`, `skills: string[] = []`, `logo?: image()`, `logoAlt?: string` (refine: required with `logo`), `draft: boolean = false`.
- **Card**: reuse the visual language of `ProjectCard` (border, accent hover, `motion-safe:` arrow). Extract the shared card styles into a small `Card.astro` wrapper if duplication appears. Do not abstract early.
- **Placeholders**: `[placeholder] Certificado de análisis de datos` and `[placeholder] Certificado cloud`, both draft.

## Risks / Trade-offs

- [Third-party logos and trademark use] → Logos are optional. Use the issuer's name text by default.
