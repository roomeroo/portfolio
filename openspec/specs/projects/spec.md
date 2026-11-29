# projects Specification

## Purpose

Showcases the owner's projects, with data projects first, as cards on the home page and as bilingual case-study pages that explain the problem, the approach and the result.

## Requirements

### Requirement: Projects section on the home page
The home page SHALL include a projects section after About, with the index label "// 02", a display heading ("Proyectos" / "Projects") and a localised anchor (`#proyectos` / `#projects`).

#### Scenario: Section position
- **WHEN** the home page renders with at least one published project
- **THEN** the projects section appears directly after the About section

#### Scenario: No published projects
- **WHEN** every project is a draft
- **THEN** the section is not rendered in production builds and no empty heading is shown

### Requirement: Project card content
Each card SHALL show the project title, a one-line summary, a category label (one of data, full-stack, backend, frontend, ai), the year, up to five stack items as mono chips, and an optional cover image. The whole card SHALL link to the project's detail page.

#### Scenario: Card click
- **WHEN** a visitor clicks a card on `/`
- **THEN** they navigate to `/proyectos/<slug>`

#### Scenario: Long stack list
- **WHEN** a project declares eight technologies
- **THEN** the card shows five chips and a "+3" indicator

### Requirement: Project ordering
Featured projects SHALL appear first, ordered by their explicit order value. The remaining projects follow by date, newest first.

#### Scenario: Featured first
- **WHEN** an older project is marked featured
- **THEN** it appears before newer non-featured projects

### Requirement: Responsive grid
Cards SHALL be laid out in one column below md and two columns from md up. A featured project MAY span both columns from lg up.

#### Scenario: Mobile
- **WHEN** the viewport is narrower than 768px
- **THEN** cards stack in a single column

### Requirement: Lively card interaction
On hover or keyboard focus, a card SHALL give clear accent feedback (e.g. accent border and a small arrow nudge). Motion SHALL be removed under prefers-reduced-motion, while the colour feedback remains.

#### Scenario: Keyboard focus
- **WHEN** a keyboard user tabs onto a card
- **THEN** it shows the same accent feedback as on hover plus the focus outline

### Requirement: Project detail page
Each published project SHALL have a detail page in each locale (`/proyectos/<slug>`, `/en/projects/<slug>`) showing: title, summary, metadata (role, year, category, full stack), links to repository and live demo when provided (opening in a new tab), an optional cover image, and the case-study body. The body is structured as problem, approach and result, and may include images and code blocks.

#### Scenario: Detail page content
- **WHEN** a visitor opens a project's detail page
- **THEN** they see the title, metadata, the available links and the case-study body

#### Scenario: Missing demo
- **WHEN** a project has no demo URL
- **THEN** no demo link is shown (no dead or disabled link)

#### Scenario: Back navigation
- **WHEN** a visitor clicks "← volver a proyectos" / "← back to projects"
- **THEN** they return to the home page at the projects anchor in the same locale

### Requirement: Detail page language counterpart
A project's detail page SHALL exist in both locales with the same slug. The language switcher on a detail page SHALL lead to the counterpart page.

#### Scenario: Switch language on detail
- **WHEN** a visitor on `/proyectos/dashboard-ventas` switches to English
- **THEN** they land on `/en/projects/dashboard-ventas`

### Requirement: Validated project metadata
Project entries SHALL be validated at build time. A missing required field (title, summary, category, year, stack), an unknown category, or a malformed URL SHALL fail the build with a message naming the entry.

#### Scenario: Invalid category
- **WHEN** an entry declares category "blockchain"
- **THEN** the build fails and names the offending file
