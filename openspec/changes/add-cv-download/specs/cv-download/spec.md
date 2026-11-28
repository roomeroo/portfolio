# Spec Delta

## Purpose

Lets visitors download the owner's CV as a PDF in the language of the page they are reading, and never exposes a missing or placeholder CV.

## ADDED Requirements

### Requirement: Localised CV link
The top bar and the contact section SHALL show a CV link labelled "descargar cv (pdf)" / "download cv (pdf)" pointing to the PDF of the page's locale (`/cv/adrian-romero-cv-es.pdf` or `/cv/adrian-romero-cv-en.pdf`).

#### Scenario: Spanish page
- **WHEN** a visitor on `/` clicks the CV link
- **THEN** the Spanish PDF is downloaded

#### Scenario: English page
- **WHEN** a visitor on `/en/` clicks the CV link
- **THEN** the English PDF is downloaded

### Requirement: Download behaviour
The link SHALL suggest a descriptive filename via the `download` attribute (e.g. "Adrian-Romero-CV-ES.pdf") and SHALL announce the file type to assistive technologies.

#### Scenario: Screen reader
- **WHEN** a screen reader reaches the link
- **THEN** it announces that it is a PDF download

### Requirement: Hidden when the file is missing
If the PDF for a locale is not present at build time, that locale's pages SHALL NOT render the CV link anywhere.

#### Scenario: Only Spanish CV available
- **WHEN** only the Spanish PDF exists
- **THEN** Spanish pages show the link and English pages show no CV link
