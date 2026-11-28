# about-section Specification

## Purpose

Defines the "Sobre mí" section of the home page: who the owner is, their education, experience summary and a quick-facts list.

## Requirements

### Requirement: Section structure
The About section SHALL be identified by a localised anchor (`#sobre-mi` in Spanish, `#about` in English), start with the index label "// 01", and show a large display heading next to the body on md+ (single column below md), separated from the hero by a subtle top border.

#### Scenario: Anchor link
- **WHEN** a visitor opens `/#sobre-mi`
- **THEN** the page scrolls to the About section

#### Scenario: English anchor
- **WHEN** a visitor opens `/en/#about`
- **THEN** the page scrolls to the English About section

### Requirement: Lead and paragraphs
The section SHALL show a semibold lead sentence followed by body paragraphs, including one that links to the owner's current education programme (opening in a new tab).

#### Scenario: Education link
- **WHEN** a visitor clicks the education programme name
- **THEN** the programme page opens in a new tab

### Requirement: Quick facts list
The section SHALL show a two-column definition list of label/value facts in mono type, covering at least: role, location, education, experience, current stack, focus/learning, and status.

#### Scenario: Facts rendered
- **WHEN** the section renders
- **THEN** each fact shows its label in secondary text and its value in primary text

#### Scenario: Data focus fact
- **WHEN** the facts list renders
- **THEN** one fact states the data focus as "enfoque: análisis de datos · machine learning & big data" (it no longer says "ia")

### Requirement: Content is data-driven
All of the section's copy, including the education paragraph and its link, SHALL come from a single content source separate from the markup, so it can be edited (and later translated) without touching layout.

#### Scenario: Editing a fact
- **WHEN** the owner changes a fact value in the content source
- **THEN** the rendered section reflects it after rebuild with no markup change

#### Scenario: No hard-coded copy
- **WHEN** the section component is inspected
- **THEN** it contains no user-visible sentences, only references to the content source

### Requirement: Data-first narrative
The lead sentence SHALL present the owner as a data analyst with full-stack experience. The paragraphs SHALL mention the AI & Big Data specialisation, the real production experience, and openness to relocation, opportunities, hackathons and projects.

#### Scenario: Lead wording
- **WHEN** the About section renders
- **THEN** the lead starts with the data-analyst role and mentions full-stack experience as a complement
