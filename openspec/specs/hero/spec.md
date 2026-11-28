# hero Specification

## Purpose

Defines the first screen of the home page: the top bar with role and contact links, the animated name, the photo, the tagline and the layout that fills the first viewport.

## Requirements

### Requirement: Hero fills the first viewport
The hero block (top bar, name, photo, tagline and the marquee at its bottom) SHALL occupy at least the full dynamic viewport height minus the page's vertical padding, with the marquee pinned to the bottom of that area.

#### Scenario: Tall desktop viewport
- **WHEN** the home page loads on a desktop viewport
- **THEN** the marquee sits at the bottom edge of the first screen and the About section starts below the fold

### Requirement: Top bar with role and contact links
The top bar SHALL show the owner's role and location in secondary text, a call-to-contact message with a pulsing accent dot, and links to email (mailto), LinkedIn and GitHub. External links SHALL open in a new tab with `rel="noopener noreferrer"`.

#### Scenario: Contact links
- **WHEN** a visitor clicks "linkedin" or "github"
- **THEN** the profile opens in a new tab

#### Scenario: Reduced motion on the availability dot
- **WHEN** the visitor prefers reduced motion
- **THEN** the dot does not pulse

#### Scenario: Current copy
- **WHEN** the top bar renders
- **THEN** the role line reads "data analyst & full-stack developer · málaga, españa" and the message reads "¡No dudes en contactar conmigo!"

### Requirement: Animated name heading
The page's only `h1` SHALL contain the owner's name in uppercase accent display type. After fonts load, the name SHALL reveal with a character "scramble" animation (random symbols resolving to the real letters at random frames per character).

#### Scenario: First load
- **WHEN** the page loads and fonts are ready
- **THEN** each letter cycles through random symbols and settles on the real character within roughly half a second

#### Scenario: Reduced motion
- **WHEN** the visitor prefers reduced motion
- **THEN** the name is shown directly without the scramble

#### Scenario: Screen readers
- **WHEN** a screen reader reads the heading
- **THEN** it announces the real name and never the random symbols

### Requirement: Name line breaking
The name SHALL be split into lines by whole words so that, from the md breakpoint up, no line exceeds 50% of the viewport width (the photo sits in the other half); below md a line may use the full heading width. The layout SHALL be recalculated and re-animated only when the viewport width changes.

#### Scenario: Desktop layout
- **WHEN** the viewport is at least 768px wide
- **THEN** "ADRIÁN" and "ROMERO" render on separate lines that fit the left half, with the photo beside them

#### Scenario: Mobile address-bar resize
- **WHEN** only the viewport height changes (mobile browser chrome showing/hiding)
- **THEN** the name is not recalculated nor re-animated

### Requirement: Photo with handwritten caption
The hero SHALL show a square, slightly rotated photo of the owner with an accent border and a handwritten caption "soy yo, hola :)". Below md the photo sits under the name; from md up it sits to the right of the viewport midpoint, aligned with the bottom of the name.

#### Scenario: Photo alt text
- **WHEN** a screen reader reaches the photo
- **THEN** it announces "Foto de Adrián Romero"

### Requirement: Tagline
Below the name the hero SHALL show a one-sentence tagline, currently "Creo software simple para resolver problemas complejos."

#### Scenario: Tagline visible
- **WHEN** the hero renders
- **THEN** the tagline appears below the name in semibold body type

### Requirement: Consistent role title
The role title SHALL be identical wherever it appears on the site (top bar, About lead, status panel, and later metadata).

#### Scenario: No contradictory titles
- **WHEN** a visitor reads the top bar, the About section and the status panel
- **THEN** none of them describes the owner as "backend developer" or solely as "full-stack developer"
