---
title: 'dr-quine'
code: EXP-002
summary: 'Des quines : des programmes qui affichent leur propre code source, sans jamais lire leur fichier.'
status: wip
stack: [C, autoréférence]
demo: quine
category: systems
order: 9
teaser: |
  $ ./quine > out.c
  $ diff quine.c out.c && echo identique
  identique
---

Un quine est un programme dont la sortie est exactement son propre code source. Interdiction de tricher en ouvrant le fichier : le programme doit contenir une description de lui-même et savoir se reconstruire à partir d’elle.

## Le principe

Le programme est coupé en deux : des **données** (une chaîne qui décrit le code) et du **code** qui imprime ces données deux fois, une fois comme code et une fois comme chaîne, en gérant l’échappement des guillemets et des retours à la ligne.

<!--
  À compléter : les variantes réalisées, la difficulté propre à chacune, un extrait commenté.
-->
