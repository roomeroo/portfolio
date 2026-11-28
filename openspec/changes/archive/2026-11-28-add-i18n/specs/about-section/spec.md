# Spec Delta

## MODIFIED Requirements

### Requirement: Section structure
The About section SHALL be identified by a localised anchor (`#sobre-mi` in Spanish, `#about` in English), start with the index label "// 01", and show a large display heading next to the body on md+ (single column below md), separated from the hero by a subtle top border.

#### Scenario: Anchor link
- **WHEN** a visitor opens `/#sobre-mi`
- **THEN** the page scrolls to the About section

#### Scenario: English anchor
- **WHEN** a visitor opens `/en/#about`
- **THEN** the page scrolls to the English About section
