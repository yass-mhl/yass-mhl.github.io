---
title: 'Taskmaster'
code: EXP-003
summary: 'Un superviseur de processus : configuration, signaux, redémarrages automatiques et shell de contrôle.'
status: wip
stack: [processus, signaux, Unix]
demo: cast
category: systems
order: 8
teaser: |
  config ──▶ spawn ──▶ RUNNING
                ▲            │
                │  restart   │ SIGCHLD
                └────────────┘ exit ≠ 0
---

Taskmaster lance des programmes décrits dans un fichier de configuration, les surveille et les relance quand ils meurent. Un shell de contrôle permet de les démarrer, les arrêter ou les redémarrer à la main.

## Ce qu’il gère

- **Configuration** : programmes à lancer, nombre d’instances, politique de redémarrage.
- **Signaux** : arrêt propre des processus supervisés.
- **Redémarrages** : relance automatique selon la politique choisie.
- **Shell de contrôle** : commandes interactives pour piloter les processus.

<!-- À compléter : architecture, cas limites (processus zombies, rechargement de config…), ce que tu as appris. -->
