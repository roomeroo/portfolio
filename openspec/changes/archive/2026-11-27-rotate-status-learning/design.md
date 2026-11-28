# Design

## Context

- `StatusPanel.astro` renders three lines from a `lines` array, followed by a hard-coded "hora local" `<dt>/<dd>` with a `<time data-status-clock>` and the blinking `.status-caret` span. Caret CSS (blink + reduced-motion override) lives in the component's `<style>`.
- `src/scripts/status-clock.ts` is used only by this panel. `profile.timezone` is used only by the panel and that script.
- `profile.learning` ("ia & big data") is read by the panel and by `about.ts` ("enfoque" fact).
- Existing scripts (`scramble.ts`, `cursor.ts`) set the pattern: small vanilla TS modules, `matchMedia('(prefers-reduced-motion: reduce)')` checked at start, imported from a component `<script>`.
- Requirements: see `specs/status-panel/spec.md` and `specs/about-section/spec.md`.

## Goals / Non-Goals

**Goals:**
- A self-contained typewriter script with no dependencies that does no work while the tab is hidden.
- Zero layout shift while topics change length.
- One data source for the topics, so `add-i18n` can move it into locale dictionaries without touching the script.

**Non-Goals:**
- Shared typewriter utility for other sections (only one user today).
- Randomised order or per-topic timing.

## Decisions

### Data shape in `profile.ts`
Replace `learning: string` with:
- `learningTopics: string[]` (the six topics, in display order; first one is the fallback).
- `focus: 'machine learning & big data'`, used by About's "enfoque" fact.

Remove `timezone`.
*Alternative*: derive About's focus from `learningTopics.slice(0, 2).join(' & ')`. Rejected: it ties About copy to list order and breaks if the owner reorders topics.

### Markup
The "aprendiendo" `<dd>` contains:
- `<span class="sr-only">` with the full list joined by ", " (what assistive tech reads).
- `<span aria-hidden="true">` wrapper holding `<span data-status-typewriter data-topics='[...json...]'>{learningTopics[0]}</span>` plus the existing caret span, moved here from the removed time line.

Topics go to the script as JSON in a `data-` attribute (Astro escapes it). The script never touches the sr-only text, so screen readers never get partial words. This avoids `aria-live`, which would re-announce every frame.
*Alternative*: `define:vars` on the script. Rejected because it turns the script into an inline, non-bundled script and loses TS/imports.

### Layout stability
The `<dd>` gets an inline `min-width` of `${longestTopic.length}ch` (computed at build time from `learningTopics`) plus room for the caret, and `white-space: nowrap`. JetBrains Mono is monospaced, so `ch` is exact. Height is constant because the text stays on one line.
*Alternative*: reserve width with an invisible copy of the longest topic. Works too, but adds DOM. `ch` is simpler in a mono font.

### Animation loop (`src/scripts/status-typewriter.ts`)
A small state machine driven by one `setTimeout` chain: `typing → holding → erasing → next topic`. It changes `textContent` one character at a time (use `Array.from(topic)` so "í" in "estadística" counts as one character). Suggested timings, tuned during apply: ~80 ms per typed char, ~45 ms per erased char, ~1.8 s hold when full, ~350 ms pause when empty.
- Reduced motion (checked at start): exit early and leave the server-rendered first topic. The caret is already static through the existing CSS override.
- `visibilitychange`: clear the timer when hidden, resume from the current state when visible.
- While typing/erasing, the caret keeps blinking. Optionally the caret could stay solid while typing, as real terminals do; that is a visual detail left to apply.
*Alternative*: CSS-only typing (`steps()` + width animation). Rejected: it cannot loop through different strings of different lengths cleanly, and it does not handle multi-byte characters.

### Removal of the clock
Delete `status-clock.ts`, the `buildTime`/`clockOptions` code and the "hora local" row. No other module imports them (verified with grep).

### No new dependencies
Everything is vanilla TS and CSS. Nothing changes for Cloudflare Pages.

## Risks / Trade-offs

- [Constant motion can distract] → It sits only in a small panel at lg+, holds each word ~2 s, respects reduced motion and pauses in hidden tabs.
- [`ch`-based min-width wrong if the font fails to load] → The fallback mono stack is also monospaced, and `nowrap` keeps the height fixed. Worst case is a few pixels of slack.
- [Topics become stale/untrue] → They live in `profile.ts` next to the other owner-editable data. The owner reviews the initial list (see tasks).
- [i18n later] → Topics are mostly English technical terms. Only "estadística" needs a translation ("statistics"). `add-i18n` task 2.2 already covers StatusPanel strings.

## Migration Plan

Pure front-end change in one deploy. Roll back by reverting the commit.
