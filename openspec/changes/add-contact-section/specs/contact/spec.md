# Spec Delta

## Purpose

Gives visitors a clear, bilingual closing call to action with direct, always-available ways to contact the owner.

## ADDED Requirements

### Requirement: Contact section on the home page
The home page SHALL end with a contact section labelled "// 05", with a localised anchor (`#contacto` / `#contact`) and a large display call-to-action heading ("¿Hablamos?" / "Let's talk?"). The heading SHALL reuse the scramble reveal when it scrolls into view (once, skipped under reduced motion).

#### Scenario: Section position
- **WHEN** the home page renders
- **THEN** the contact section is the last section before the footer

#### Scenario: Scroll reveal
- **WHEN** the heading enters the viewport for the first time
- **THEN** it plays the scramble animation once

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the heading is shown directly without the scramble

### Requirement: Direct contact links
The section SHALL list email (mailto), LinkedIn and GitHub links as large, clearly labelled targets. They SHALL work without JavaScript, and external links SHALL open in a new tab with `rel="noopener noreferrer"`. The email address SHALL be the same one used in the top bar.

#### Scenario: Email
- **WHEN** a visitor activates the email link
- **THEN** their mail client opens with the owner's address

#### Scenario: No JavaScript
- **WHEN** JavaScript is disabled
- **THEN** every link in the section still works
