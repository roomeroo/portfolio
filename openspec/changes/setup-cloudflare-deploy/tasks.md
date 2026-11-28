## 1. Project config

- [x] 1.1 Add `.node-version` with `22`
- [x] 1.2 Set `site` in `astro.config.mjs` to `https://adrian-romero.pages.dev` (project name chosen by the owner)
- [x] 1.3 Add `public/_headers` with the security and cache rules from design.md

## 2. Not-found page

- [x] 2.1 Create `src/pages/404.astro` with BaseLayout, a "// 404" label, a scrambled "404" heading and a link home
- [x] 2.2 Confirm `dist/404.html` is produced by the build

## 3. Cloudflare setup (owner, in the dashboard)

- [ ] 3.1 Create the Pages project `adrian-romero` from the GitHub repo: build command `npm run build`, output `dist`, production branch `main`
- [ ] 3.2 Verify the first production deploy and one preview deploy from a test branch

## 4. Docs and verify

- [x] 4.1 Add a "Despliegue" section to README.md (production and preview URLs, how to roll back from the dashboard)
- [ ] 4.2 Check the response headers on the deployed site (`curl -I`)
- [x] 4.3 `npm run check` and `npm run build` pass
