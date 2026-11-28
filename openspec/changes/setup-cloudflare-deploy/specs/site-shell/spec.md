# Spec Delta

## ADDED Requirements

### Requirement: Custom not-found page
Unknown URLs SHALL return HTTP 404 with an on-brand page that uses the site theme, shows a short message in the site's voice (e.g. mono "// 404" label and a playful line), and offers a link back to the home page.

#### Scenario: Broken link
- **WHEN** a visitor opens `/does-not-exist`
- **THEN** the response status is 404 and the page shows the themed message with a link to `/`
