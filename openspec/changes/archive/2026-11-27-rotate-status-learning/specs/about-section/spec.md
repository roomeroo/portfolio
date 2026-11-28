# Spec Delta

## MODIFIED Requirements

### Requirement: Quick facts list
The section SHALL show a two-column definition list of label/value facts in mono type, covering at least: role, location, education, experience, current stack, focus/learning, and status.

#### Scenario: Facts rendered
- **WHEN** the section renders
- **THEN** each fact shows its label in secondary text and its value in primary text

#### Scenario: Data focus fact
- **WHEN** the facts list renders
- **THEN** one fact states the data focus as "enfoque: análisis de datos · machine learning & big data" (it no longer says "ia")
