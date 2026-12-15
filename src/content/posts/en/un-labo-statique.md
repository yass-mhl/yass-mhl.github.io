---
title: 'Why this portfolio is a static site'
description: 'No server, no database: what going static brings to a portfolio, in speed as well as attack surface.'
date: 2026-12-15
tags: [astro, web, security]
---

I write Rails for a living, and my first reflex would have been to spin up an application. But a portfolio only **publishes**: it has no users, no forms, no data to store.

## Less running code, less attack surface

A static site is just HTML files served as they are. No server process to maintain, no dependencies to patch in production, no injection into a database that does not exist. Security-wise, the best code is the code that never runs.

## Astro, and JavaScript only where it helps

The site is generated with [Astro](https://astro.build). By default, not a single line of JavaScript is sent to the browser. The only pages that load any are the ones with interactive demos, and only the code for that demo.

Content is written in Markdown, with front matter validated against a schema at build time:

```ts
const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});
```

A badly written date or a missing field fails the build, instead of silently producing a broken page.

## What comes next

Every project in the lab will get its own playable demo: a B compiler running in WebAssembly, quines facing their own reflection, and replayed terminal sessions for the systems and network tools.
