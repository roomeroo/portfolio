# Tasks

## 1. Profile data

- [x] 1.1 In `src/data/profile.ts` replace `learning` with `learningTopics` (machine learning, big data, apache spark, deep learning, estadística, data engineering) and `focus: 'machine learning & big data'`, and remove `timezone`. Verify by grepping for `profile.learning` and `profile.timezone`: the only hits are the call sites that tasks 1.2 and 2.x update.
- [x] 1.2 Point the "enfoque" fact in `src/data/about.ts` at `profile.focus`. Verify that the About section in the dev server reads "análisis de datos · machine learning & big data".
- [ ] 1.3 Owner reviews/approves the six learning topics (they must be things the owner really is learning). Verify that the owner confirms the list or gives replacements, and that `learningTopics` is updated to match.

## 2. Status panel markup

- [x] 2.1 In `src/components/StatusPanel.astro` remove the "hora local" row, `clockOptions`/`buildTime` and the `status-clock` import, and delete `src/scripts/status-clock.ts`. Verify that the panel shows exactly disponible, rol, ubicación, aprendiendo, and that grep finds no `status-clock` or `data-status-clock`.
- [x] 2.2 Render the "aprendiendo" value as an sr-only full topic list plus an `aria-hidden` wrapper holding `[data-status-typewriter]` (server-rendered with the first topic, topics in a JSON `data-topics` attribute) and the moved caret span. Add a `min-width` in `ch` from the longest topic and `white-space: nowrap`. Verify with JS disabled: the line reads "aprendiendo machine learning ▍", and the accessibility tree exposes only the full comma-separated list.

## 3. Typewriter script

- [x] 3.1 Create `src/scripts/status-typewriter.ts`: a type → hold → erase → next loop using one `setTimeout` chain and `Array.from` per topic, wrapping to the first topic after the last. Import it from StatusPanel. Verify in the browser that "machine learning" is typed, held, erased and followed by "big data", that "estadística" types correctly, and that after "data engineering" the loop returns to "machine learning".
- [ ] 3.2 Add reduced-motion early exit and `visibilitychange` pause/resume. Verify with DevTools "prefers-reduced-motion: reduce" emulation that the text stays "machine learning" with a static caret. Also switch tabs for a few seconds and come back: the animation continues from where it was, with no burst of catch-up frames.
- [ ] 3.3 Check layout stability. Verify by watching a full cycle at 1024px and 1440px: the panel border and the surrounding hero content do not move.

## 4. Integration

- [ ] 4.1 Manual check at mobile (<640px) and md (768px): the panel stays hidden and nothing else changes. At lg (1024px+): the panel shows four lines with the animated last line.
- [x] 4.2 Run `npm run check` and `npm run build`, and verify both finish with no errors.

## Workflow follow-up

- Archive the change after review. The main `status-panel` spec loses "Live local time" and gains the rotating-topic requirements. `about-section` updates its focus scenario.
