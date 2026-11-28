# Design

## Context

The site is static on Cloudflare Pages (`setup-cloudflare-deploy`) and bilingual (`add-i18n`). The owner decided to ship the contact section with direct links first and to add the form later in `add-contact-form`. The section must be built so the form can be inserted without changing its structure.

## Goals / Non-Goals

**Goals:**
- A clear closing call to action that works with no JavaScript and no server code.
- A layout that leaves a slot for the future form, so `add-contact-form` only adds to it.

**Non-Goals:**
- Any form, endpoint, bot protection or email delivery (see `add-contact-form`).

## Decisions

- **Section layout**: "// 05" label, localised anchor (`#contacto` / `#contact`), large display CTA heading in accent, then a list of big direct links (mono labels, the visible handle or address next to each). From md up, use a two-column grid: heading and intro on the left, links on the right. The right column is where `add-contact-form` later puts the form, with the links moving under it.
- **Email link** uses the same address as the top bar, read from the profile data (`src/data/profile.ts`, created in `reposition-data-profile`), so there is only one source.
- **Scroll-triggered scramble**: generalise `scramble.ts` to animate every `[data-scramble]` element. A `data-scramble-on="visible"` attribute defers the animation to the first intersection (IntersectionObserver, `threshold: 0.5`, disconnect after it fires). Reduced motion shows the text directly. The hero name keeps its current behaviour (on load, re-run when the width changes).
- **Footer**: `Footer.astro` in `BaseLayout`, so it is present on detail pages and the 404 too. The year comes from `new Date().getFullYear()` at build time. The back-to-top link targets `#top` (an element at the start of `<body>` with `tabindex="-1"`). Smooth scroll uses `scroll-behavior: smooth` behind `@media (prefers-reduced-motion: no-preference)`.

## Risks / Trade-offs

- [The year goes stale between deploys] → Minor. The site redeploys on every push.
- [Generalising the scramble may break the hero] → Keep the hero's width-based line breaking as a separate code path. Check the hero manually after the change.
