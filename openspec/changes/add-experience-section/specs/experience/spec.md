# Spec Delta

## Purpose

Shows the owner's professional and educational path as a scannable, bilingual timeline, so visitors quickly see real production experience and the current AI & Big Data specialisation.

## ADDED Requirements

### Requirement: Experience section on the home page
The home page SHALL include an experience section after Projects, with the index label "// 03", a display heading ("Experiencia" / "Experience") and a localised anchor (`#experiencia` / `#experience`). It SHALL NOT render when there are no published entries.

#### Scenario: Section position
- **WHEN** the home page renders with published experience entries
- **THEN** the section appears after Projects (or after About if Projects is hidden)

### Requirement: Timeline entries
Each entry SHALL show: organisation, location, role or programme title, a kind label (work, internship or education: "trabajo" / "prácticas" / "formación", "work" / "internship" / "education"), the date range (month and year), a computed duration, a short description (1–3 sentences or bullets), and optional technology chips. Organisation names SHALL link to the organisation's site when a URL is provided.

#### Scenario: Work entry
- **WHEN** the Properly SL entry is published
- **THEN** it shows "Properly SL", the full-stack role, its date range, its duration and chips such as "jmix" and "spring boot"

#### Scenario: Internship entry
- **WHEN** the REWE digital entry is published
- **THEN** it shows the "prácticas" / "internship" kind label and "Colonia, Alemania" / "Cologne, Germany" as location

### Requirement: Ongoing entries
An entry without an end date SHALL display "actualidad" / "present" as its end and SHALL compute its duration up to the build date. It SHALL be visually marked as current (accent dot).

#### Scenario: Current studies
- **WHEN** the AI & Big Data programme has no end date
- **THEN** it reads "… — actualidad" and has the accent "current" marker

### Requirement: Localised dates and durations
Month names and durations SHALL follow the page locale (e.g. "sept. 2025 — mar. 2026 · 6 meses" / "Sep 2025 — Mar 2026 · 6 months"). Durations under one year are shown in months. Longer ones are shown in years and months.

#### Scenario: English formatting
- **WHEN** the English home renders an entry that lasted 14 months
- **THEN** it reads "1 yr 2 mos" (or an equivalent concise English form)

### Requirement: Ordering
Entries SHALL be ordered by start date, newest first. Ongoing entries come before finished entries that started at the same time.

#### Scenario: Mixed kinds
- **WHEN** an education entry started after a work entry
- **THEN** the education entry appears above it

### Requirement: Responsive timeline layout
From md up, the date column SHALL sit to the left of a vertical line with the entry details on the right. Below md, the date SHALL appear above each entry's details in a single column.

#### Scenario: Mobile
- **WHEN** the viewport is narrower than 768px
- **THEN** each entry is a single column with the date shown first

### Requirement: Validated experience metadata
Entries SHALL be validated at build time: `kind` must be work, internship or education, start date is required, the end date (when present) must not be before the start date, and URLs must be valid. Violations SHALL fail the build naming the entry.

#### Scenario: End before start
- **WHEN** an entry's end date precedes its start date
- **THEN** the build fails naming the file
