# Proposal

## Why

The owner is moving into data and AI, and certificates (data analysis, cloud, AI courses) are verifiable evidence of that transition while the project portfolio grows. There is currently nowhere to show them.

## What Changes

- New home section "// 04 Certificados" / "Certificates": a compact grid of certificate cards.
- A certificates content collection (bilingual, validated, draft-aware) using the established content pattern.
- Each card links to the issuer's verification page when available.
- 2 placeholder certificates, both draft.
- Out of scope: hosting certificate PDFs, badges fetched from third-party APIs (Credly, etc.), and a detail page per certificate.

## Capabilities

### New Capabilities

- `certificates`: the certificates grid on the home page.

### Modified Capabilities

_None._

## Impact

- `src/content.config.ts` (new `certificates` collection), `src/content/certificates/{es,en}/*.md` (or a data loader), `src/components/Certificates.astro`, dictionary keys, and optional issuer logos in `src/assets/certificates/`.
- Depends on `add-i18n` and `add-projects-section`.
