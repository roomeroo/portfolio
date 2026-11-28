# Design

## Context

Reuses `src/content/utils.ts` (`getPublished`, `assertLocalePairs`) and the i18n helpers from earlier changes.

## Goals / Non-Goals

**Goals:**
- Same authoring flow as projects: one Markdown file per entry and locale.

**Non-Goals:**
- A per-entry detail page (the description lives inline).

## Decisions

- **Layout**: `src/content/experience/<locale>/<slug>.md`. Schema: `kind: enum(['work','internship','education'])`, `organization`, `organizationUrl?: url`, `location`, `title`, `start: date`, `end?: date`, `stack: string[] = []`, `draft: boolean = false`. The Markdown body is the short description. Add `.refine(end >= start)`.
- **Formatting** with `Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' })` for dates. Durations come from a small helper with dictionary strings (`months`, `years`) using `Intl.PluralRules` for singular/plural. Alternative: a date library, which is not needed.
- **"Now" is the build time.** Durations of ongoing entries are therefore as fresh as the last deploy. This is acceptable because the site redeploys on every push. Do not add client JS to recompute it.
- **Visuals**: 1px `border-text-secondary/30` vertical line, accent dot for current entries, mono dates, kind label in secondary mono (`trabajo` / `prácticas` / `formación`, `work` / `internship` / `education`).
- **Initial entries** (all `draft: true`, the owner fills dates and descriptions): `properly-sl` (work), `rewe-digital` (internship, FCT/Erasmus, Cologne), `ce-iabd-alan-turing`, `cfgs-dam`, `cert-aplicaciones-web`. Use only facts already stated in `about.ts`. Everything else is marked `[placeholder]`.

## Risks / Trade-offs

- [The duration of an ongoing entry goes stale between deploys] → Minor. Mitigated by frequent deploys.
- [Overlap with the About facts list (experience/education)] → After real entries are published, the owner may shorten the About facts. Not enforced by spec.
