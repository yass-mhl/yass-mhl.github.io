# portfolio-labo

Mon portfolio, pensé comme un laboratoire : chaque projet est une **expérience** avec sa page, sa démo jouable dans le navigateur (à venir) et un **blog** technique à côté.

- Site 100 % statique généré avec [Astro](https://astro.build) : pas de serveur, pas de base de données, pas de traqueur.
- Aucun JavaScript côté client hors démos.
- Français par défaut, anglais sous `/en/`.
- Déployé sur GitHub Pages par GitHub Actions.

## Démarrer

```sh
npm install
npm run dev       # http://localhost:4321
npm run lint      # Prettier + astro check (types et front matter)
npm run format    # corrige la mise en forme
npm run build     # génère dist/
npm run preview   # sert dist/ en local
```

Node 22.12 ou plus (voir `.nvmrc`).

## Organisation

```
src/
├── site.config.ts          # nom, liens GitHub/LinkedIn, image de partage par défaut
├── content.config.ts       # schémas du front matter (validés au build)
├── content/
│   ├── experiments/{fr,en}/<slug>.md   → /lab/<slug>/ et /en/lab/<slug>/
│   └── posts/{fr,en}/<slug>.md         → /blog/<slug>/ et /en/blog/<slug>/
├── components/             # cartes, voyants d'état, emplacement de démo, listes
├── layouts/Base.astro      # <head> (SEO, OpenGraph, hreflang), en-tête, pied de page
├── views/                  # une vue par type de page, partagée entre FR et EN
├── pages/                  # routes : fichiers minces qui appellent les vues
│   └── en/                 # les mêmes routes pour l'anglais
├── lib/                    # i18n (textes d'interface, URLs), accès au contenu, RSS
└── styles/global.css       # thème « labo » : fond sombre, accent ambre
public/
├── demos/<slug>/           # fichiers de démo produits par les dépôts des projets
└── og/                     # images de partage 1200×630
```

**Langues :** un fichier dans `fr/` et un fichier de même nom dans `en/` sont des traductions l'un de l'autre. Une page sans traduction existe quand même : le sélecteur de langue renvoie alors vers l'accueil de l'autre langue. Les textes d'interface sont dans `src/lib/i18n.ts`.

## Ajouter une expérience

1. Créer `src/content/experiments/fr/<slug>.md` (et si besoin `en/<slug>.md`) :

   ```md
   ---
   title: 'Mon projet'
   code: EXP-005 # numéro affiché sur la carte
   summary: 'Une phrase, 200 caractères max.'
   status: wip # stable | wip | archived
   stack: [C, Unix]
   repo: https://github.com/<user>/<repo> # optionnel
   category: systems # product | security | systems | graphics (section de l'accueil)
   demo: cast # none | wasm | quine | cast | browser
   order: 5 # position sur l'accueil
   og: og/mon-projet.png # optionnel, image de partage dans public/
   featured: false # true = carte pleine largeur sur l'accueil
   cover: # optionnel : capture affichée à la place de l'extrait
     src: demos/<slug>/capture.webp
     alt: 'Description de la capture'
   teaser: | # optionnel : extrait affiché dans une fenêtre terminal
     $ ./mon-projet --help
     usage: mon-projet [options]
   ---

   Le texte de la page, en Markdown.
   ```

   Une capture, un GIF ou une vidéo marche déjà sans démo : déposer le fichier dans `public/demos/<slug>/` et l'insérer dans le texte, par exemple `![Démo](/demos/<slug>/demo.gif)`.

2. `npm run dev` : la carte apparaît sur l'accueil et la page sur `/lab/<slug>/`.

Un champ manquant ou mal formé fait échouer `npm run lint` avec un message explicite.

## Écrire un article

Créer `src/content/posts/fr/<slug>.md` :

```md
---
title: 'Titre'
description: 'Résumé affiché dans les listes et les aperçus LinkedIn (200 caractères max).'
date: 2026-12-15
updated: 2026-12-20 # optionnel
tags: [reseau, c] # minuscules, chiffres, tirets
draft: true # visible en dev seulement ; retirer pour publier
---
```

Les pages de tags, le flux RSS (`/rss.xml`, `/en/rss.xml`) et le sitemap sont générés automatiquement.

## Démos

Chaque page d'expérience affiche aujourd'hui un emplacement « démo en préparation » selon le champ `demo`. Le site **ne compile jamais les projets** : chaque dépôt produit ses fichiers, qu'on copie dans `public/demos/<slug>/`. Il reste ensuite à brancher le lecteur dans `src/components/DemoSlot.astro`.

| `demo`    | Projet             | Fichiers attendus dans `public/demos/<slug>/`                                                                                                                                                                                                                                               |
| --------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `wasm`    | B                  | `b.js` + `b.wasm`, compilés avec Emscripten (`-sMODULARIZE -sINVOKE_RUN=0 -sEXIT_RUNTIME=0 -sFORCE_FILESYSTEM`). Entrée/sortie par le système de fichiers mémoire (`in.b` → `out.s`). Créer une instance neuve à chaque compilation, car les globales du parser ne sont pas remises à zéro. |
| `quine`   | dr-quine           | `quines.json` : `[{ "name", "lang", "source", "output" }]`, avec une sortie réelle vérifiée par `diff` dans la CI du dépôt dr-quine.                                                                                                                                                        |
| `cast`    | Taskmaster, réseau | Sessions `*.cast` (format asciicast v2) enregistrées avec `asciinema rec`. Pour `ft_nmap`, enregistrer uniquement contre une machine qu'on a le droit de scanner (sa VM, ou `scanme.nmap.org`).                                                                                             |
| `browser` | ft_otp, Arachnida  | Rien à copier : la démo est écrite en JS/TS dans `src/demos/<slug>.ts` et tourne dans la page.                                                                                                                                                                                              |

## Déploiement (GitHub Pages)

1. Pousser le dépôt sur GitHub.
2. **Settings → Pages → Source : GitHub Actions.**
3. Chaque push sur `main` lance `.github/workflows/ci.yml` : lint, build, déploiement. Les PR sont seulement vérifiées.

L'URL et le préfixe sont détectés automatiquement par la CI (`SITE_URL` / `BASE_PATH`, voir `astro.config.mjs`) : un dépôt nommé `<user>.github.io` est servi à la racine, un autre dépôt sous `/<nom-du-depot>/`. Pour un domaine personnel, l'ajouter dans Settings → Pages ; aucun changement de code n'est nécessaire.

Aucun secret n'est requis.

## Personnaliser

- Nom, liens GitHub/LinkedIn : `src/site.config.ts`.
- Image de partage par défaut : `public/og/default.png` (1200×630), générée depuis `design/og-default.svg` avec `node -e "require('sharp')('design/og-default.svg').png().toFile('public/og/default.png')"` (sharp est déjà installé par Astro).
- Couleurs : variables en haut de `src/styles/global.css`.
