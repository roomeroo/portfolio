## 1. Single source of profile copy

- [x] 1.1 Create `src/data/profile.ts` with role, location, tagline, learning, timezone and availability
- [x] 1.2 Use `profile` in the top bar of `src/pages/index.astro` (role line) and for the tagline
- [x] 1.3 Move the hard-coded education paragraph from `About.astro` into `about.ts` as structured data (no `set:html`)

## 2. Data-first copy

- [x] 2.1 Rewrite `about.lead`, `about.paragraphs` and `about.facts` around "data analyst & full-stack developer" (add role and focus facts)
- [x] 2.2 Owner reviews and approves the lead, paragraphs and facts (record the final copy in this file). The tagline is already decided: it stays unchanged
  - Approved by the owner on 2026-11-27, no changes. Final copy (source: `src/data/about.ts`):
    - Lead: "Data analyst & full-stack developer. Me estoy especializando en Inteligencia Artificial y Big Data, y tengo experiencia real construyendo software full-stack en producción."
    - Paragraph 1 (education, unchanged): "He terminado 2º de DAM y el Certificado de Aplicaciones Web. Ahora empiezo el [Curso de Especialización en Inteligencia Artificial y Big Data](https://fpalanturing.es/ce-iabd/) en CPIFP Alan Turing."
    - Paragraph 2: "Ya he trabajado 6 meses en Properly SL como desarrollador full-stack, con JMIX y Spring Boot en producción. Esa base me permite llevar un análisis de punta a punta: desde los datos hasta la aplicación que los muestra."
    - Paragraph 3: "Mi foco ahora son los datos: Python, SQL y machine learning. Como interés secundario, me sigue tirando el bajo nivel y quiero profundizar en C y Go."
    - Paragraph 4: "Sigo en Málaga, aunque no me importaría mudarme. Busco mi próxima oportunidad como data analyst, y estoy abierto a colaborar en hackathons y proyectos."
    - Facts: rol = data analyst & full-stack developer; ubicación = málaga, españa (abierto a mudanza); formación = técnico superior dam + cert. aplicaciones web; experiencia = 6 meses — properly sl (full-stack, jmix + spring boot); stack actual = python, sql · angular, spring boot; enfoque = análisis de datos · ia & big data; también me interesa = c, go; estado = buscando nueva oportunidad

## 3. Marquee pool

- [x] 3.1 Owner confirms the technology list proposed in design.md (confirmed 2026-11-27; the final list is in design.md)
- [x] 3.2 Update `src/data/marqueeItems.ts` with the confirmed list from design.md (add data items, spring boot, angular and a chart icon; remove kotlin and react; drop commented-out entries)

## 4. Live status panel

- [x] 4.1 Extend `StatusPanel.astro` with role, location, learning and local time lines, plus a blinking caret; remove the "how to delete" comment
- [x] 4.2 Add `src/scripts/status-clock.ts` (Europe/Madrid, aligned to the minute, paused when the tab is hidden)
- [x] 4.3 Disable the caret blink under `prefers-reduced-motion`

## 5. Verify

- [x] 5.1 Search the repo for "backend developer" and "Full-stack developer" and confirm no contradictory titles remain
- [x] 5.2 Manual check at <640px, 768px and 1024px+ (the status panel fits without overlapping the name)
- [x] 5.3 `npm run check` and `npm run build` pass
