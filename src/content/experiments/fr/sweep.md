---
title: 'Sweep'
code: EXP-005
summary: 'Une app Mac native en SwiftUI pour faire le ménage, surveiller la mémoire et vérifier la sécurité de son Mac. Rien n’est supprimé sans passer par la Corbeille.'
status: stable
stack: [Swift, SwiftUI, macOS, Core Animation]
category: product
demo: none
order: 1
featured: true
og: og/sweep.jpg
cover:
  src: demos/sweep/memoire-cpu.webp
  alt: 'Le module Mémoire & CPU de Sweep : mémoire utilisée, processeur en direct et apps ouvertes qui dorment.'
---

Sweep est un nettoyeur de Mac que j’ai écrit pour mon propre usage : une app native, en Swift et SwiftUI, qui montre ce qui encombre le disque et la mémoire, puis laisse décider. Environ 8 600 lignes de Swift, sept modules.

## Ce qu’elle fait

- **Fichiers oubliés** : chaque fichier de Téléchargements et du Bureau reçoit un score à partir d’indices (installeur d’une app déjà installée, archive déjà extraite, doublon détecté par SHA-256, jamais ouvert d’après Spotlight…). Un mode tri rapide présente une carte par fichier : ← garder, → corbeille, ⌘Z pour annuler.
- **Système et outils dev** : caches, logs, DerivedData, simulateurs, caches npm/Yarn/Homebrew/Cargo, `node_modules` des projets inactifs.
- **Désinstallateur** : la taille réelle de chaque app, restes dans `~/Library` compris, et les traces des apps déjà supprimées.
- **Mémoire & CPU** : mémoire et processeur en direct, apps regroupées avec leurs processus auxiliaires, apps ouvertes qui dorment et agents en arrière-plan cassés.
- **Explorateur** : une carte en anneaux du dossier personnel pour trouver ce qui prend de la place.
- **Docker** : conteneurs arrêtés, images orphelines, volumes inutilisés et cache de build.

## Le module Sécurité

![Le module Sécurité de Sweep : bilan des protections de macOS](/demos/sweep/securite.webp)

Il fait le bilan des protections de macOS (Gatekeeper, protection de l’intégrité du système, FileVault, pare-feu, mises à jour de sécurité, XProtect, profils de gestion), vérifie localement la signature de chaque app, liste les extensions de navigateur et système, et repère les tâches de fond suspectes et les adwares connus.

Ce n’est volontairement pas un antivirus : XProtect fait déjà ce travail. Sweep rend visible ce que macOS vérifie, et ce qui mérite un second regard.

## Des choix prudents

- **Tout part à la Corbeille.** Les seules suppressions définitives sont celles de Docker, qui n’a pas de corbeille, et « Vider la corbeille » : toutes deux demandent une confirmation.
- **Les processus système sont verrouillés** : impossible de quitter par erreur un processus dont macOS a besoin.
- **Un mode ligne de commande** montre ce que l’algorithme trouve, sans interface et sans rien supprimer :

```sh
swift run Sweep --report ~/Downloads   # fichiers oubliés et leur score
swift run Sweep --apps                 # apps, leurs restes, les restes orphelins
swift run Sweep --docker               # ce que Docker peut libérer
```

- **Un mode capture** photographie chaque écran en PNG pour vérifier le rendu sans écran : les images de cette page en viennent.

Le code source est privé pour l’instant.
