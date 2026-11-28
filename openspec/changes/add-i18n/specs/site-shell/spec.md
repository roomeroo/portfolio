# Spec Delta

## MODIFIED Requirements

### Requirement: Document language and title
Every page SHALL declare its content language on the root element according to its locale and SHALL set a page title.

#### Scenario: Home page metadata
- **WHEN** a visitor loads `/`
- **THEN** the document has `lang="es"` and the title "Adrián Romero"

#### Scenario: English home metadata
- **WHEN** a visitor loads `/en/`
- **THEN** the document has `lang="en"` and the title "Adrián Romero"
