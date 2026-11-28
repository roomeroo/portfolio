# Spec Delta

## ADDED Requirements

### Requirement: Contact result pages are not indexed
The contact result pages (`/contacto/enviado`, `/contacto/error`, `/en/contact/sent`, `/en/contact/error`) SHALL carry `noindex` and SHALL NOT appear in the sitemap.

#### Scenario: Sitemap
- **WHEN** the production sitemap is generated
- **THEN** it contains none of the contact result pages
