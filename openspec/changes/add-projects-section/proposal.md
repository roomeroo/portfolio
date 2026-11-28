# Proposal

## Why

For a data-analyst job search, projects are the strongest proof. A recruiter wants to see real analyses, dashboards and the software behind them. The site has none today. This change adds a projects section with a case-study page per project. It also introduces the content-collection pattern (validated schema, bilingual entries, draft flag) that the experience and certificates sections reuse.

## What Changes

- New home section "// 02 Proyectos" / "Projects" with project cards.
- New detail pages `/proyectos/<slug>` and `/en/projects/<slug>` in case-study format.
- A project content collection with a validated schema. Each project has one Markdown file per locale.
- Draft support: placeholder entries ship as `draft: true` and never appear in production or preview builds.
- 2 placeholder projects (one data, one full-stack), both draft, to exercise the UI until the owner provides real ones.
- Out of scope: filtering or search, tags pages, comments, embedding live notebooks or dashboards (a link or image is enough).

## Capabilities

### New Capabilities

- `projects`: the projects listing on the home page and the per-project detail pages.
- `content-drafts`: the rule that content marked draft is never published, shared by every content collection.

### Modified Capabilities

_None._

## Impact

- New `src/content.config.ts` (collections), `src/content/projects/{es,en}/*.md`, `src/components/Projects.astro`, `src/components/ProjectCard.astro`, detail route files under `src/pages/proyectos/` and `src/pages/en/projects/`, i18n dictionary keys and a route map entry.
- No new dependencies (Astro content collections, `astro:assets`).
