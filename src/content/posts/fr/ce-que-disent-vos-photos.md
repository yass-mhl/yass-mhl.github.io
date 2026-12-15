---
title: 'Ce que vos photos disent de vous : lire et effacer les métadonnées EXIF'
description: 'Marque de l’appareil, date à la seconde, coordonnées GPS : ce que contient un JPEG, comment le lire octet par octet, et comment s’en débarrasser.'
date: 2026-12-15
tags: [securite, osint, vie-privee]
---

Une photo prise au téléphone ne contient pas que des pixels. Elle embarque souvent la marque et le modèle de l’appareil, la date à la seconde près, les réglages de prise de vue et, si la localisation est activée, **les coordonnées GPS de l’endroit où elle a été prise**.

[Arachnida](/lab/arachnida/), un projet de la piscine cybersécurité de 42, part de ce constat. Il a deux volets : `spider`, un crawler qui télécharge récursivement les images d’un site, et `scorpion`, qui en extrait les métadonnées. Ensemble, ils montrent ce qu’un site public laisse fuiter sans le savoir.

## Où se cachent les métadonnées dans un JPEG

Un fichier JPEG est une suite de segments, chacun introduit par un marqueur de deux octets. Les métadonnées EXIF vivent dans le segment **APP1** (`FF E1`), qui commence par la signature `Exif\0\0`.

À l’intérieur, on trouve… un petit fichier TIFF :

1. un en-tête qui indique l’ordre des octets : `II` (little-endian, Intel) ou `MM` (big-endian, Motorola) ;
2. un premier répertoire (IFD0) : une liste d’entrées de 12 octets, chacune avec un numéro de tag, un type, un nombre de valeurs et la valeur elle-même (ou un décalage vers elle) ;
3. deux tags particuliers qui pointent vers des sous-répertoires : `0x8769` pour les réglages de prise de vue, `0x8825` pour le GPS.

Les coordonnées GPS sont stockées en degrés, minutes et secondes, chacun sous forme de fraction (deux entiers de 32 bits). Avec la référence `N`/`S` et `E`/`W`, on obtient une position précise au mètre près.

Dans `scorpion`, j’ai délégué cette lecture à la bibliothèque Python `exif`. Pour la [démo du site](/lab/arachnida/), qui tourne entièrement dans le navigateur, j’ai écrit le lecteur à la main en TypeScript, en suivant exactement ce chemin : marqueurs JPEG, en-tête TIFF, IFD0, puis les sous-répertoires Exif et GPS.

## Effacer sans outil spécial

La façon la plus simple de supprimer toutes les métadonnées est de **redessiner l’image** : on décode les pixels, on les dessine dans un canvas, puis on réencode un JPEG neuf. Le nouveau fichier ne contient que l’image. C’est ce que fait le bouton « Nettoyer » de la démo, qui relit ensuite le résultat pour vérifier qu’il ne reste rien.

Ce n’est pas sans coût : la recompression perd un peu de qualité, et l’orientation stockée dans l’EXIF disparaît avec le reste (les navigateurs récents l’appliquent heureusement avant de dessiner).

## Ce qu’il faut en retenir

- La plupart des grands réseaux sociaux suppriment l’EXIF à l’envoi. Ce n’est pas le cas de tous les canaux : envoi en « fichier » dans une messagerie, pièce jointe d’e-mail, site personnel, annonce en ligne.
- Pour un site, c’est une vraie question de sécurité : un crawler comme `spider` récupère en quelques secondes toutes les images publiées, et `scorpion` en sort les positions.
- Le plus sûr reste de désactiver la géolocalisation de l’appareil photo, et de nettoyer les images avant de les publier.

La démo ne téléverse rien : la photo reste dans le navigateur. Tu peux l’essayer avec ta propre image, ou avec la photo d’exemple, dont les métadonnées sont fictives.
