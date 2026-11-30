# Proposal

## Why

Recruiters and HR systems still ask for a PDF CV. Making it downloadable from the portfolio, in the visitor's language, removes a round-trip email and keeps the CV consistent with the site's positioning.

## What Changes

- A "descargar CV" / "download CV" link in the top bar and in the contact section.
- One PDF per locale. The link always points to the CV in the page's language.
- The link only appears when the CV file for that locale exists in the repo, so no placeholder CV is ever published.
- Out of scope: generating the PDF from site content (the owner supplies the PDFs), and tracking downloads beyond what analytics already shows.

## Capabilities

### New Capabilities

- `cv-download`: offering the owner's CV as a localised PDF download.

### Modified Capabilities

_None._

## Impact

- New `public/cv/` (owner-provided PDFs), a small build-time check for file existence, a `/cv/*` revalidation rule in `public/_headers` so a replaced CV is served immediately, top bar and contact section markup, and dictionary keys.
- Depends on `add-i18n` and `add-contact-section`.
