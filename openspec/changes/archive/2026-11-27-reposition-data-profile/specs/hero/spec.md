# Spec Delta

## MODIFIED Requirements

### Requirement: Top bar with role and contact links
The top bar SHALL show the owner's role and location in secondary text, a call-to-contact message with a pulsing accent dot, and links to email (mailto), LinkedIn and GitHub. External links SHALL open in a new tab with `rel="noopener noreferrer"`.

#### Scenario: Contact links
- **WHEN** a visitor clicks "linkedin" or "github"
- **THEN** the profile opens in a new tab

#### Scenario: Reduced motion on the availability dot
- **WHEN** the visitor prefers reduced motion
- **THEN** the dot does not pulse

#### Scenario: Current copy
- **WHEN** the top bar renders
- **THEN** the role line reads "data analyst & full-stack developer · málaga, españa" and the message reads "¡No dudes en contactar conmigo!"

## ADDED Requirements

### Requirement: Consistent role title
The role title SHALL be identical wherever it appears on the site (top bar, About lead, status panel, and later metadata).

#### Scenario: No contradictory titles
- **WHEN** a visitor reads the top bar, the About section and the status panel
- **THEN** none of them describes the owner as "backend developer" or solely as "full-stack developer"
