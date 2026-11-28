# Spec Delta

## MODIFIED Requirements

### Requirement: Content is data-driven
All of the section's copy, including the education paragraph and its link, SHALL come from a single content source separate from the markup, so it can be edited (and later translated) without touching layout.

#### Scenario: Editing a fact
- **WHEN** the owner changes a fact value in the content source
- **THEN** the rendered section reflects it after rebuild with no markup change

#### Scenario: No hard-coded copy
- **WHEN** the section component is inspected
- **THEN** it contains no user-visible sentences, only references to the content source

### Requirement: Quick facts list
The section SHALL show a two-column definition list of label/value facts in mono type, covering at least: role, location, education, experience, current stack, focus/learning, and status.

#### Scenario: Facts rendered
- **WHEN** the section renders
- **THEN** each fact shows its label in secondary text and its value in primary text

#### Scenario: Data focus fact
- **WHEN** the facts list renders
- **THEN** one fact states the data/AI focus (e.g. "enfoque: análisis de datos · ia & big data")

## ADDED Requirements

### Requirement: Data-first narrative
The lead sentence SHALL present the owner as a data analyst with full-stack experience. The paragraphs SHALL mention the AI & Big Data specialisation, the real production experience, and openness to relocation, opportunities, hackathons and projects.

#### Scenario: Lead wording
- **WHEN** the About section renders
- **THEN** the lead starts with the data-analyst role and mentions full-stack experience as a complement
