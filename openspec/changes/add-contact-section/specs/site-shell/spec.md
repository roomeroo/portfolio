# Spec Delta

## ADDED Requirements

### Requirement: Site footer
Every page SHALL end with a footer showing "© <current year> Adrián Romero", a localised "hecho con Astro" / "built with Astro" note, and a back-to-top link. The back-to-top link scrolls smoothly unless the visitor prefers reduced motion.

#### Scenario: Back to top
- **WHEN** a visitor activates the back-to-top link
- **THEN** the page returns to the top and focus moves to the start of the page

#### Scenario: Year
- **WHEN** the site is built in 2027
- **THEN** the footer reads "© 2027 Adrián Romero"
