## 1. Collection

- [ ] 1.1 Add the `experience` collection and schema (with the end ≥ start refinement) to `src/content.config.ts`
- [ ] 1.2 Create the five initial entries in es and en with `draft: true`, using only the known facts and marking the rest "[placeholder]"

## 2. Formatting helpers

- [ ] 2.1 Add date-range and duration formatting with Intl and dictionary keys (es/en, plural rules, "actualidad"/"present")

## 3. Section

- [ ] 3.1 Create `Experience.astro` ("// 03", localised anchor, timeline layout for md+ and mobile, current marker, chips, hidden when empty)
- [ ] 3.2 Insert it after Projects in the home view

## 4. Verify

- [ ] 4.1 Production build excludes drafts; the dev server shows them with the badge
- [ ] 4.2 Manual check at <640px, 768px and 1024px+, in es and en
- [ ] 4.3 `npm run check` and `npm run build` pass

## 5. Real content (owner)

- [ ] 5.1 Owner provides the role, dates, description and stack for Properly SL (work) and the REWE digital internship (FCT/Erasmus), and the dates for each programme; set `draft: false`
