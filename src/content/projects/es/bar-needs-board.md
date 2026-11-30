---
title: "Bar Needs Board"
summary: "App móvil para pedidos de un bar, con Next.js y Supabase, multiusuario y aislada con RLS."
category: full-stack
year: 2026
date: 2026-07-26
role: "Diseño y desarrollo completo"
stack: [Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL]
repoUrl: https://github.com/roomeroo/bar-inventory-app
featured: true
order: 3
---

## Problema

En un bar hace falta apuntar rápido qué artículos hay que pedir, montar la lista del pedido y conservar el historial. No se trata de llevar un inventario de existencias.

## Enfoque

Una app con aspecto móvil hecha con Next.js 16 (App Router), React 19 y Tailwind CSS 4. Accede directamente a Supabase desde el navegador con `supabase-js`.

- **Aislamiento por cuenta:** cualquier número de usuarios puede registrarse y el catálogo, los pedidos y el historial de cada uno quedan separados. Lo garantiza Row Level Security en Postgres, no solo el código de la app.
- **Tiempo real:** los cambios se sincronizan con Supabase Realtime.
- **Migraciones SQL versionadas** para que cualquiera pueda desplegar su copia con su propio proyecto de Supabase.

## Resultado

Una aplicación full-stack autoalojable, con autenticación, seguridad a nivel de base de datos y sincronización en vivo.
