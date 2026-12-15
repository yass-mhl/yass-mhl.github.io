---
title: 'Arachnida'
code: EXP-007
summary: 'Spider parcourt un site pour en récupérer les images, Scorpion en extrait les métadonnées EXIF : ce que des photos publiées en ligne peuvent révéler.'
status: stable
stack: [Python, scraping, EXIF, OSINT]
category: security
repo: https://github.com/yass-mhl/cybersecurity-piscine/tree/master/arachnida
demo: browser
order: 3
teaser: |
  $ ./spider -r -l 2 -p ./data/ <url>
  $ ./scorpion ./data/*.jpg
---

Deux outils complémentaires, issus de la piscine cybersécurité de 42, qui illustrent une étape classique de la reconnaissance (OSINT) : collecter ce qu’un site publie, puis regarder ce que les fichiers disent d’eux-mêmes.

## Spider : la collecte

Spider télécharge les images d’une page (JPG, PNG, GIF, BMP) et peut suivre les liens de façon récursive.

```sh
./spider [-rlp] URL
-r          télécharge récursivement à partir de l’URL
-r -l [N]   profondeur maximale (5 par défaut)
-p [PATH]   dossier de destination (./data/ par défaut)
```

## Scorpion : l’analyse

Scorpion lit les métadonnées de chaque image, notamment les données EXIF et les dates de création. Selon l’appareil, l’EXIF peut contenir la date de prise de vue, le modèle d’appareil, voire une position GPS.

```sh
./scorpion FILE1 [FILE2 ...]
```

## Ce que ça apprend

Une photo publiée peut en dire plus que prévu. Nettoyer les métadonnées avant publication est un réflexe simple, et un bon exemple de fuite d’information sans la moindre faille technique.
