## 1. Collection

- [x] 1.1 Add the `certificates` collection and schema (logo/logoAlt refinement) to `src/content.config.ts`
- [x] 1.2 Add two placeholder certificates in es and en with `draft: true`

## 2. Section

- [x] 2.1 Create `Certificates.astro` ("// 04", localised anchor, responsive grid, cards with optional link, expired state, hidden when empty)
- [x] 2.2 Insert it after Experience in the home view; add the dictionary keys

## 3. Verify

- [x] 3.1 Production build excludes drafts; the dev server shows them with the badge
- [ ] 3.2 Manual check at <640px, 768px and 1024px+, keyboard focus, in es and en
- [x] 3.3 `npm run check` and `npm run build` pass

## 4. Real content (owner)

- [x] 4.1 Owner provides the real certificates (name, issuer, date, verification URL, skills); replace the placeholders and set `draft: false`
