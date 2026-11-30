## 1. Scramble

- [x] 1.1 Generalise `scramble.ts` so it animates any `[data-scramble]` element, with `data-scramble-on="visible"` for a one-time reveal on first intersection; keep the hero behaviour unchanged

## 2. Section

- [x] 2.1 Create `Contact.astro` ("// 05", localised anchor, CTA heading with the scroll-triggered scramble, direct email/LinkedIn/GitHub links from the profile data, two-column layout from md up)
- [x] 2.2 Insert it as the last section of the home view (after Certificates)
- [x] 2.3 Add the es/en dictionary keys (heading, intro, link labels, footer)
- [x] 2.4 Add a copy-to-clipboard button to the email row (slides in on hover/focus, with confirmation)

## 3. Footer

- [x] 3.1 Create `Footer.astro` (year, back-to-top link) and add it to `BaseLayout` with the `#top` target

## 4. Verify

- [x] 4.1 With JS disabled: the section, links and footer work, and the heading is readable
- [ ] 4.2 Reduced motion: no scramble and no smooth scroll
- [ ] 4.3 Hero name still scrambles on load and re-breaks lines on width change
- [ ] 4.4 Manual check at <640px, 768px and 1024px+, keyboard-only navigation, in es and en
- [x] 4.5 `npm run check` and `npm run build` pass
