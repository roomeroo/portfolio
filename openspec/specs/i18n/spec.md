# i18n Specification

## Purpose

Makes the whole portfolio available in Spanish and English, with predictable URLs, a language switcher and a rule that no page ships with missing translations.

## Requirements

### Requirement: Locale URL structure
Spanish SHALL be the default locale, served without a prefix (`/`, `/proyectos/...`). English SHALL be served under `/en/` (`/en/`, `/en/projects/...`). No other locales exist.

#### Scenario: Spanish home
- **WHEN** a visitor opens `/`
- **THEN** the home page renders in Spanish

#### Scenario: English home
- **WHEN** a visitor opens `/en/`
- **THEN** the home page renders in English

#### Scenario: No automatic redirect
- **WHEN** a visitor whose browser prefers English opens `/`
- **THEN** they get the Spanish page (no redirect) and can switch with the language switcher

### Requirement: Language switcher
The top bar SHALL include a mono "es / en" switcher. The active locale is highlighted, and the other locale links to the equivalent page in that locale, preserving the current page (not always the home page).

#### Scenario: Switch on home
- **WHEN** a visitor on `/` clicks "en"
- **THEN** they land on `/en/`

#### Scenario: Switch on a detail page
- **WHEN** a visitor on `/proyectos/foo` clicks "en"
- **THEN** they land on `/en/projects/foo`

#### Scenario: Accessible labelling
- **WHEN** a screen reader reaches the switcher
- **THEN** each link announces its language name (e.g. "English", "Español") and the active one is marked as current

### Requirement: Full translation of UI and content
Every user-visible string (navigation, headings, labels, buttons, alt texts, aria-labels, captions, marquee text items, status panel, 404) SHALL exist in both locales, and pages SHALL render only strings of their own locale.

#### Scenario: English page has no Spanish UI
- **WHEN** the English home renders
- **THEN** no Spanish UI string appears (proper nouns such as company and programme names are allowed)

### Requirement: Build fails on missing translations
The build SHALL fail if a UI string or a content entry exists in one locale but not the other.

#### Scenario: Missing key
- **WHEN** a dictionary key exists in `es` but not in `en`
- **THEN** type-checking or the build reports an error naming the key

### Requirement: Alternate language links
Every page SHALL declare `hreflang` alternates for `es`, `en` and `x-default` (pointing to Spanish), using absolute production URLs.

#### Scenario: Head links
- **WHEN** `/en/` is inspected
- **THEN** the head contains `<link rel="alternate" hreflang="es" href=".../">`, `hreflang="en"` to `.../en/`, and `x-default` to `.../`
