---
title: 'Mini-toolkit réseau'
code: EXP-004
summary: 'ft_ping, ft_traceroute et ft_nmap : des outils réseau réécrits au plus près des paquets, avec sockets raw et ICMP.'
status: wip
stack: [C, sockets raw, ICMP, TCP/IP]
demo: cast
category: systems
order: 10
teaser: |
  0        8        16                31
  ┌────────┬────────┬─────────────────┐
  │ type 8 │ code 0 │    checksum     │
  ├────────┴────────┼─────────────────┤
  │   identifier    │    sequence     │
  ├─────────────────┴─────────────────┤
  │            payload …              │
  └───────────────────────────────────┘
---

Trois outils réseau classiques, réécrits en C au niveau des sockets raw : on construit et on lit soi-même les paquets au lieu de laisser le système le faire.

## Les outils

- **ft_ping** : envoie des requêtes ICMP Echo et mesure les temps de réponse.
- **ft_traceroute** : découvre le chemin jusqu’à une machine en jouant sur le TTL des paquets.
- **ft_nmap** : scanne les ports d’une machine.

> Les démos de cette page sont des sessions enregistrées puis rejouées : aucun trafic réseau n’est émis depuis votre navigateur. Les scans ont été faits uniquement sur des machines que j’étais autorisé à scanner.

<!-- À compléter : structure des en-têtes IP/ICMP, gestion des timeouts, types de scans, ce que tu as appris. -->
