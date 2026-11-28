# site-shell Specification

## Purpose

Defines the common page frame of the portfolio: document metadata, visual theme, typography, favicons, spacing and global accessibility behaviour shared by every page.

## Requirements

### Requirement: Static site output
The site SHALL be generated as static HTML/CSS/JS at build time so it can be served from a static host without a running server.

#### Scenario: Production build
- **WHEN** `npm run build` is executed
- **THEN** a static site is written to `dist/` and the command exits without errors

### Requirement: Document language and title
Every page SHALL declare its content language on the root element according to its locale and SHALL set a page title.

#### Scenario: Home page metadata
- **WHEN** a visitor loads `/`
- **THEN** the document has `lang="es"` and the title "Adrián Romero"

#### Scenario: English home metadata
- **WHEN** a visitor loads `/en/`
- **THEN** the document has `lang="en"` and the title "Adrián Romero"

### Requirement: Visual theme
The site SHALL use a dark theme with background `#161513`, primary text `#ffffff`, secondary text `#9CA3AF`, accent `#D72A20` and an accent-text variant `#F23A2F` for small red text (AA contrast), exposed as reusable theme tokens.

#### Scenario: Theme applied
- **WHEN** any page renders
- **THEN** the body background is `#161513`, body text is white, large accent elements use `#D72A20` and small red text uses `#F23A2F`

### Requirement: Typography
The site SHALL self-host its fonts (no third-party font CDN) and use Archivo for display headings, IBM Plex Sans for body text, JetBrains Mono for labels/metadata and Caveat for handwritten annotations.

#### Scenario: Fonts load locally
- **WHEN** a page loads
- **THEN** all font files are served from the site's own origin

### Requirement: Favicons
The site SHALL provide PNG favicons at 16, 32, 48 and 180 (apple-touch) pixels, generated from the owner's "AR" monogram drawn in the background colour on the accent colour.

#### Scenario: Favicon regeneration
- **WHEN** `npm run favicons` is executed
- **THEN** `public/favicon-{16,32,48,180,192,512}x{same}.png` are regenerated from `src/assets/logo-ar.png`

### Requirement: Responsive page padding
The page body SHALL apply horizontal and vertical padding that grows with the viewport across the sm, md and lg breakpoints.

#### Scenario: Mobile padding
- **WHEN** the viewport is narrower than 640px
- **THEN** content keeps a visible side margin and never touches the screen edge

### Requirement: Visible keyboard focus
Links, buttons and elements with `role="button"` SHALL show a 2px accent outline when focused via keyboard.

#### Scenario: Tab navigation
- **WHEN** a keyboard user tabs onto a link
- **THEN** an accent-coloured outline is drawn around it with a visible offset
