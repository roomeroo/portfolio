## 1. Implementation

- [ ] 1.1 Create `src/lib/cv.ts` with `getCvHref(locale)`: checks at build time (`node:fs` `existsSync` on `public/cv/...`) and returns the href or `null`
- [ ] 1.2 Add a `CvLink.astro` component (download attribute, "(pdf)" label, aria description) and render it in the top bar and the contact section when the href is not null
- [ ] 1.3 Add the es/en dictionary keys
- [ ] 1.4 Add a `/cv/*` rule to `public/_headers` with `Cache-Control: public, max-age=0, must-revalidate`

## 2. Verify

- [ ] 2.1 Without PDFs: build and confirm no CV link in `dist/`
- [ ] 2.2 With a temporary test PDF for es only: the link appears only on Spanish pages; remove the test PDF afterwards
- [ ] 2.3 Manual check that the top bar still fits at <640px with the new link
- [ ] 2.4 `npm run check` and `npm run build` pass
- [ ] 2.5 After deploying, confirm the `/cv/*` response carries the revalidation header

## 3. Owner

- [ ] 3.1 Owner adds `public/cv/adrian-romero-cv-es.pdf` and `public/cv/adrian-romero-cv-en.pdf` (consistent with the data-analyst positioning)
