## 1. Content collection

- [x] 1.1 Read the current Astro content collections docs; create `src/content.config.ts` with the `projects` collection and the schema from design.md
- [x] 1.2 Create `src/content/utils.ts` with `getPublished` (draft filter) and `assertLocalePairs`
- [x] 1.3 Add two placeholder projects in `src/content/projects/{es,en}/` with `draft: true` and the "[placeholder]" prefix

## 2. Home section

- [x] 2.1 Create `ProjectCard.astro` (title, summary, category, year, ≤5 chips plus "+N", optional cover, draft badge in dev)
- [x] 2.2 Create `Projects.astro` ("// 02", heading, localised anchor, grid, ordering rule, hidden when empty)
- [x] 2.3 Insert the section after About in the home view; add the dictionary keys in es and en

## 3. Detail pages

- [x] 3.1 Create the `ProjectDetail` view (metadata, repo/demo links, cover, styled Markdown body, back link)
- [x] 3.2 Add the `src/pages/proyectos/[slug].astro` and `src/pages/en/projects/[slug].astro` routes using `getPublished`
- [x] 3.3 Add the `projects` route-map entry; verify the language switcher on detail pages and the hreflang alternates

## 4. Verify

- [x] 4.1 `npm run build`: confirm no placeholder project appears in `dist/` (search for "[placeholder]")
- [x] 4.2 Dev server: placeholders are visible with the draft badge
- [x] 4.3 Break the schema on purpose (bad category) and confirm the build fails naming the file, then revert
- [x] 4.4 Manual check at <640px, 768px and 1024px+, keyboard navigation and reduced motion
- [x] 4.5 `npm run check` and `npm run build` pass

## 5. Real content (owner)

- [ ] 5.1 Owner provides real projects (ideally at least 2 data projects): text in es and en, stack, links, cover image. Replace the placeholders and set `draft: false`
