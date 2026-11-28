# Design

## Context

Copy is split between `src/pages/index.astro` (role line, tagline), `src/components/About.astro` (one hard-coded paragraph) and `src/data/about.ts`. The marquee pool lives in `src/data/marqueeItems.ts`. `StatusPanel.astro` is a static two-line card that is visible only at `lg`.

## Goals / Non-Goals

**Goals:**
- A single source for every piece of profile copy. This is a prerequisite for `add-i18n`.
- A status panel that feels alive but costs almost nothing in JS.

**Non-Goals:**
- Translating anything (that is `add-i18n`).
- Changing the layout, breakpoints or animations of the hero.

## Decisions

- **Profile constants in `src/data/profile.ts`**: `role`, `location`, `tagline`, `learning`, `timezone`, `available`. The top bar, About and StatusPanel import from it. Alternative: repeat the strings in each component. Rejected, because that repetition caused the current contradictions.
- **Education paragraph as structured data**: store `before`, `link {text,url}` and `after` fragments (or a paragraph object with an inline link) in `about.ts`, rendered by About. Avoid `set:html` so no raw HTML lives in the data.
- **Clock with `Intl.DateTimeFormat`** using `{ timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: false }`. The server renders the build-time value as the fallback. The client updates it on a `setTimeout` aligned to the next minute boundary, then every 60 s, and pauses while `document.hidden`. Alternative: `setInterval(1000)`, which is wasteful. The script lives in `src/scripts/status-clock.ts` and follows the pattern of `cursor.ts`.
- **Caret** is a CSS `@keyframes` blink on a `▍` span with `aria-hidden`. It is disabled under `prefers-reduced-motion`.
- **Tagline (owner decision, 2026-11-27)**: unchanged, "Creo software simple para resolver problemas complejos." It moves into `profile.tagline` so i18n can translate it later.
- **Marquee list (confirmed by the owner, 2026-11-27)**:
  - Keep: java, typescript, c++, go, postgresql, docker, aws, ci/cd, kubernetes, "málaga, españa", all the humour lines and all the existing icons.
  - Add: spring boot, angular, python, sql, pandas, numpy, jupyter, machine learning, big data, "datos > opiniones", and a chart icon (tabler `chart-bar`, label "datos").
  - Remove: kotlin, react, and the commented-out `rewe digital` / `properly sl` entries (the experience section covers them).
  - Do not add: power bi (the owner does not use it).

## Risks / Trade-offs

- [Proposed copy may not match the owner's voice] → The tasks include an explicit owner-review step before merging.
- [The build-time clock fallback is stale on a cached static page] → It is immediately replaced on hydration. Without JS it still shows a plausible time.
