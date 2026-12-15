---
title: 'Pourquoi ce portfolio est un site statique'
description: 'Pas de serveur, pas de base de données : ce que le statique apporte à un portfolio, en vitesse comme en surface d’attaque.'
date: 2026-12-15
tags: [astro, web, securite]
---

Je développe en Rails au quotidien, et le premier réflexe aurait été de monter une application. Mais un portfolio ne fait que **publier** : il n’a ni utilisateurs, ni formulaires, ni données à stocker.

## Moins de code qui tourne, moins de surface d’attaque

Un site statique, ce sont des fichiers HTML servis tels quels. Pas de processus serveur à maintenir, pas de dépendances à patcher en production, pas d’injection possible dans une base qui n’existe pas. Côté sécurité, le meilleur code est celui qui ne s’exécute pas.

## Astro, et du JavaScript seulement là où il sert

Le site est généré avec [Astro](https://astro.build). Par défaut, aucune ligne de JavaScript n’est envoyée au navigateur. Les seules pages qui en chargeront sont celles des démos interactives, et uniquement le code de la démo concernée.

Le contenu est en Markdown, avec un front matter validé par un schéma au moment du build :

```ts
const posts = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});
```

Une date mal écrite ou un champ oublié fait échouer le build, au lieu de produire une page cassée en silence.

## La suite

Chaque projet du labo aura sa démo jouable : un compilateur B qui tourne en WebAssembly, des quines face à leur reflet, et des sessions terminal rejouées pour les outils système et réseau.
