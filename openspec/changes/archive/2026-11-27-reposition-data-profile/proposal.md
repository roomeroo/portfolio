# Proposal

## Why

The site currently contradicts itself: the top bar says "backend developer", the About lead says "Full-stack developer", and the marquee lists technologies the owner does not use (kotlin, react) and no data tools at all. The owner is now targeting **data analyst** roles, backed by real full-stack experience and an ongoing AI & Big Data specialisation. Recruiters must read one consistent story in the first five seconds, before any new section is built on top.

## What Changes

- One role title used everywhere: **"data analyst & full-stack developer"**. The top bar reads "data analyst & full-stack developer · málaga, españa".
- The tagline stays as it is: "Creo software simple para resolver problemas complejos." (owner decision, 2026-11-27). It only moves into the shared profile data.
- The About lead, paragraphs and facts are rewritten around data first, with full-stack as proof of execution. The "backend: C y Go" interest is reframed as a secondary interest.
- The hand-written education paragraph in the About markup moves into the content source. All About copy lives in one place, which unblocks i18n.
- The marquee pool is updated to the list the owner confirmed (see design.md): data tools are added (python, sql, pandas, numpy, jupyter, machine learning, big data) and kotlin and react are removed. aws, kubernetes and c++ stay. Power BI is not added.
- The status panel is enriched into a "live" terminal card: availability, role, location, what they are learning now, and the owner's local time (Europe/Madrid), which ticks live with a blinking caret.
- Out of scope: new sections, i18n, visual redesign, changes to cursor/scramble behaviour.

## Capabilities

### New Capabilities

_None._

### Modified Capabilities

- `hero`: the role line changes to the data-first positioning, and the role title must be consistent across the site. The tagline is unchanged.
- `about-section`: the lead and facts must reflect the data-first positioning, and all copy (including the education paragraph) must come from the content source.
- `tech-marquee`: the item pool must reflect the owner's real stack, including data tools.
- `status-panel`: the panel grows from one availability line into a multi-line live status card.

## Impact

- `src/pages/index.astro` (top bar, tagline), `src/components/About.astro`, `src/data/about.ts`, `src/data/marqueeItems.ts`, `src/components/StatusPanel.astro`, and a new small client script for the clock.
- No new dependencies.
