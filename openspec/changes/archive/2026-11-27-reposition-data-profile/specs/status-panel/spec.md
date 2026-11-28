# Spec Delta

## MODIFIED Requirements

### Requirement: Terminal-style availability panel
On viewports of at least 1024px the hero SHALL show a bordered mono panel headed "// status" with key/value lines: availability, role, location, currently learning and local time. Below 1024px it SHALL be hidden.

#### Scenario: Large screen
- **WHEN** the viewport is 1024px or wider
- **THEN** the panel appears in the top-right of the hero showing lines such as "disponible sí", "rol data · full-stack", "ubicación málaga", "aprendiendo ia & big data" and "hora local HH:MM"

#### Scenario: Small screen
- **WHEN** the viewport is narrower than 1024px
- **THEN** the panel is not displayed

## ADDED Requirements

### Requirement: Live local time
The panel SHALL show the current time in the owner's time zone (Europe/Madrid) as HH:MM and SHALL update it while the page is open. Before client scripts run, it SHALL show a sensible fallback (no empty value).

#### Scenario: Clock ticks
- **WHEN** the visitor keeps the page open across a minute boundary
- **THEN** the displayed time advances to the new minute

#### Scenario: Visitor in another time zone
- **WHEN** a visitor in New York opens the page
- **THEN** the time shown is the time in Madrid, not New York

### Requirement: Blinking caret
The panel SHALL end with a blinking terminal caret that does not blink when the visitor prefers reduced motion, and that is hidden from assistive technologies.

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the caret is shown statically
