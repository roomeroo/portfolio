---
title: "Seismic activity observatory"
summary: "Big Data pipeline with Kafka, PostgreSQL and FastAPI, plus an Angular dashboard with a map."
category: data
year: 2026
date: 2026-11-18
role: "End-to-end development: ingestion, modelling and dashboard"
stack: [Python, Kafka, PostgreSQL, FastAPI, Angular, Leaflet, Docker]
repoUrl: https://github.com/roomeroo/observatorio-sismico
images:
  - src: ../../../assets/projects/observatorio-panel.png
    alt: "Live dashboard with the seismic event map, filters and a comparison of the last 24 h against the 2025 average"
  - src: ../../../assets/projects/observatorio-evento.png
    alt: "Detail card for a single seismic event"
  - src: ../../../assets/projects/observatorio-graficos.png
    alt: "Charts of events by country and by subregion"
featured: true
order: 1
---

## Problem

Where is seismic activity recorded, and how does it compare with an equivalent historical period? The task was to combine a live USGS feed, the 2025 history and a country catalogue, with data that repeats, arrives late or is incomplete.

## Approach

A five-service Docker pipeline started with `docker compose up`: a producer polls the feed every 60 s and publishes to Kafka, a consumer validates and stores in PostgreSQL, and a FastAPI service feeds an Angular dashboard built with Leaflet.

- **Idempotency:** each event is stored by version `(id, updated)`, so an older revision never replaces the current one. The Kafka offset is committed only after the transaction.
- **Quality:** invalid records go to quarantine before being stored. An unknown value is never turned into 0.
- **Geographic integration:** point-in-polygon with Shapely and `STRtree`, with a deterministic rule for borders and marine events.
- **Provenance:** every poll, every discard with its reason and the original GeoJSON are kept.

## Result

18,302 historical events of magnitude 4 or higher were integrated, from 12 queries that can be reused offline. The repository documents the architecture and the quality decisions.
