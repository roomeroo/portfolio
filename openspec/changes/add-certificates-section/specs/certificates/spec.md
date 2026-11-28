# Spec Delta

## Purpose

Displays the owner's verifiable certificates and courses, with a focus on data and AI, as a compact bilingual grid linking to each issuer's verification page.

## ADDED Requirements

### Requirement: Certificates section on the home page
The home page SHALL include a certificates section after Experience, with the index label "// 04", a display heading ("Certificados" / "Certificates") and a localised anchor (`#certificados` / `#certificates`). It SHALL NOT render when there are no published certificates.

#### Scenario: Section hidden
- **WHEN** every certificate is a draft and the site is built
- **THEN** no certificates heading appears

### Requirement: Certificate card content
Each card SHALL show the certificate name, the issuer, the issue date (month and year, localised), an optional expiry date, an optional credential ID, up to four skill chips and an optional issuer logo with alt text.

#### Scenario: Card details
- **WHEN** a published certificate with issuer "Google" and date 2026-03 renders in Spanish
- **THEN** the card shows the name, "Google" and "mar. 2026"

#### Scenario: Expired certificate
- **WHEN** a certificate's expiry date is before the build date
- **THEN** the card shows it as expired ("caducado" / "expired") instead of hiding it

### Requirement: Verification link
When a certificate has a verification URL, the card SHALL link to it in a new tab with `rel="noopener noreferrer"` and an accessible label such as "Verificar <name>" / "Verify <name>". Without a URL, the card SHALL NOT be a link.

#### Scenario: Verify link
- **WHEN** a visitor activates a card with a verification URL
- **THEN** the issuer's verification page opens in a new tab

### Requirement: Ordering and layout
Certificates SHALL be ordered by issue date, newest first, and laid out in 1 column below sm, 2 from sm, and 3 from lg. Hover and focus feedback SHALL match project cards.

#### Scenario: Desktop grid
- **WHEN** the viewport is 1024px or wider
- **THEN** certificates are shown three per row

### Requirement: Validated certificate metadata
Entries SHALL be validated at build time (name, issuer and issue date are required; URLs must be valid; logo requires alt text). Invalid entries SHALL fail the build naming the entry.

#### Scenario: Logo without alt
- **WHEN** an entry has a logo but no alt text
- **THEN** the build fails naming the file
