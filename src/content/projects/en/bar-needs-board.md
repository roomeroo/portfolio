---
title: "Bar Needs Board"
summary: "Mobile-style ordering app for a bar, built with Next.js and Supabase, multi-user and isolated by RLS."
category: full-stack
year: 2026
date: 2026-07-26
role: "Design and full development"
stack: [Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL]
repoUrl: https://github.com/roomeroo/bar-inventory-app
featured: true
order: 3
---

## Problem

A bar needs to note quickly which items must be ordered, build the order list and keep a history. It is not meant to track stock on hand.

## Approach

A mobile-style app built with Next.js 16 (App Router), React 19 and Tailwind CSS 4. It talks to Supabase directly from the browser with `supabase-js`.

- **Per-account isolation:** any number of users can sign up, and each one's catalogue, orders and history stay separate. This is enforced by Row Level Security in Postgres, not only by app code.
- **Real time:** changes sync through Supabase Realtime.
- **Versioned SQL migrations** so anyone can deploy their own copy with their own Supabase project.

## Result

A self-hostable full-stack application with authentication, database-level security and live sync.
