---
title: "sequel: plataforma interactiva de SQL"
summary: "SPA en React para practicar SQL en el navegador, sin backend, con SQLite en WebAssembly."
category: frontend
year: 2026
date: 2026-07-21
role: "Diseño y desarrollo completo"
stack: [React, TypeScript, Vite, sql.js, WebAssembly, CodeMirror, IndexedDB]
repoUrl: https://github.com/roomeroo/sql-learning-platform
featured: true
order: 2
---

## Problema

Preparar las oposiciones TAI exige practicar mucho SQL, y las herramientas habituales piden instalar un gestor, crear una cuenta o tener conexión a un servidor.

## Enfoque

Todo se ejecuta en el cliente: SQLite compilado a WebAssembly con sql.js, y los datos persisten en IndexedDB. No hay backend, ni cuentas, ni llamadas de red.

- **Playground** con editor CodeMirror 6, consultas guardadas y un menú que inserta cláusulas de ejemplo.
- **Editor visual de esquema** al estilo phpMyAdmin, con tablas arrastrables y relaciones en notación de pata de gallo.
- **Pestaña de datos** para ver y editar filas como en una hoja de cálculo.
- **Temario de 16 lecciones** con ejemplos ejecutables y ejercicios que se autocorrigen, incluida normalización (1FN, 2FN y 3FN).
- **Unos 200 ejercicios** ordenados por dificultad, con tres pistas progresivas y solución.

## Resultado

Una plataforma de estudio completa que funciona sin servidor y se puede desplegar como sitio estático. Incluye buscador global con atajo de teclado y seguimiento del progreso.
