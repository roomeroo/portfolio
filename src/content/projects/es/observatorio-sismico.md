---
title: "Observatorio de actividad sísmica"
summary: "Pipeline de Big Data con Kafka, PostgreSQL y FastAPI, y un panel Angular con mapa."
category: data
year: 2026
date: 2026-11-18
role: "Desarrollo completo: ingesta, modelado y panel"
stack: [Python, Kafka, PostgreSQL, FastAPI, Angular, Leaflet, Docker]
repoUrl: https://github.com/roomeroo/observatorio-sismico
images:
  - src: ../../../assets/projects/observatorio-panel.png
    alt: "Panel en vivo con el mapa de eventos sísmicos, filtros y comparación de las últimas 24 h con la media de 2025"
  - src: ../../../assets/projects/observatorio-evento.png
    alt: "Ficha con el detalle de un evento sísmico"
  - src: ../../../assets/projects/observatorio-graficos.png
    alt: "Gráficos de eventos por país y por subregión"
featured: true
order: 1
---

## Problema

¿Dónde se registra actividad sísmica y cómo se compara con un periodo histórico equivalente? Había que unir un feed en vivo del USGS, el histórico de 2025 y un catálogo de países, con datos que se repiten, llegan tarde o vienen incompletos.

## Enfoque

Un pipeline de cinco servicios Docker que arranca con `docker compose up`: un productor consulta el feed cada 60 s y publica en Kafka, un consumidor valida y guarda en PostgreSQL, y una API FastAPI alimenta un panel Angular con Leaflet.

- **Idempotencia:** cada evento se guarda por versión `(id, updated)`, de modo que una revisión antigua nunca sustituye a la actual. El offset de Kafka se confirma solo después de la transacción.
- **Calidad:** los registros inválidos van a cuarentena antes de guardarse. Un valor desconocido no se convierte en 0.
- **Integración geográfica:** punto en polígono con Shapely y `STRtree`, con una regla determinista para los bordes y los eventos marinos.
- **Procedencia:** se guarda cada sondeo, cada descarte con su motivo y el GeoJSON original.

## Resultado

Se integraron 18.302 eventos históricos de magnitud 4 o más, en 12 consultas reutilizables sin red. El repositorio documenta la arquitectura y las decisiones de calidad.
