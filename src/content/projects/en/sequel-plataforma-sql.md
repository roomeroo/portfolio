---
title: "sequel: interactive SQL platform"
summary: "React SPA to practise SQL in the browser, with no backend, using SQLite in WebAssembly."
category: frontend
year: 2026
date: 2026-07-21
role: "Design and full development"
stack: [React, TypeScript, Vite, sql.js, WebAssembly, CodeMirror, IndexedDB]
repoUrl: https://github.com/roomeroo/sql-learning-platform
featured: true
order: 2
---

## Problem

Preparing for the Spanish TAI public-sector exams takes a lot of SQL practice, and the usual tools require installing a database manager, creating an account or reaching a server.

## Approach

Everything runs on the client: SQLite compiled to WebAssembly with sql.js, with data persisted in IndexedDB. There is no backend, no accounts and no network calls.

- **Playground** with a CodeMirror 6 editor, saved queries and a menu that inserts sample clauses.
- **Visual schema editor** in the style of phpMyAdmin, with draggable tables and relations in crow's foot notation.
- **Data tab** to browse and edit rows like a spreadsheet.
- **16-lesson syllabus** with runnable examples and self-checking exercises, including normalisation (1NF, 2NF and 3NF).
- **About 200 exercises** ordered by difficulty, with three progressive hints and a solution.

## Result

A complete study platform that works without a server and can be deployed as a static site. It includes a global search with a keyboard shortcut and progress tracking.
