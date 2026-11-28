# Proposal

## Why

The owner's real production experience is the main credibility signal behind the data-analyst positioning: full-stack work at Properly SL, plus an internship at REWE digital in Cologne (FCT/Erasmus). Today it is only one sentence in About. A timeline of work and education makes the career path scannable in seconds.

## What Changes

- New home section "// 03 Experiencia" / "Experience": a vertical timeline that mixes work, internship and education entries, newest first.
- An experience content collection (bilingual, validated, draft-aware), reusing the pattern from `add-projects-section`.
- Durations are computed from dates and localised (e.g. "6 meses" / "6 months"). Ongoing entries show "actualidad" / "present".
- Initial entries, all draft until the owner confirms dates and details: Properly SL (full-stack, JMIX + Spring Boot), REWE digital (Cologne; internship, FCT/Erasmus; role and dates provided by the owner), CE Inteligencia Artificial y Big Data (CPIFP Alan Turing, ongoing), CFGS DAM, and Certificado de Aplicaciones Web.
- Out of scope: a downloadable timeline, company logos fetched from third parties, LinkedIn sync.

## Capabilities

### New Capabilities

- `experience`: the work and education timeline on the home page.

### Modified Capabilities

_None._ (`content-drafts` applies as-is.)

## Impact

- `src/content.config.ts` (new `experience` collection), `src/content/experience/{es,en}/*.md`, `src/components/Experience.astro`, dictionary keys, and a duration/date formatting helper.
- Depends on `add-i18n` and `add-projects-section` (for the shared content helpers).
