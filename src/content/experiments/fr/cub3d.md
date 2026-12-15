---
title: 'cub3d'
code: EXP-010
summary: 'Un moteur 3D par raycasting, dans l’esprit de Wolfenstein 3D : une carte décrite en texte, des murs texturés et un déplacement libre.'
status: stable
stack: [C, raycasting, DDA, MiniLibX]
category: graphics
repo: https://github.com/yass-mhl/cub3d
demo: browser
order: 11
featured: true
cover:
  src: demos/cub3d/cover.webp
  alt: 'Couloir du labyrinthe rendu par le moteur de cub3d, murs texturés en perspective'
teaser: |
  1111111111111111111
  10W1001001001000001
  1011000001000001001
  1001001001111101111
  1001111000001001001
  1000000000000001001
  1001111111111001001
  1111000000000001011
  1000000001000000001
  1111111111111111111
---

Une vue 3D en temps réel à partir d’une simple grille en 2D, avec la technique du raycasting. Projet de 42 réalisé en binôme avec [@iamgrg](https://github.com/iamgrg), avec la bibliothèque graphique MiniLibX.

## La carte

Un fichier `.cub` décrit la scène : les textures des quatre orientations de mur (`NO`, `SO`, `WE`, `EA`), les couleurs du sol et du plafond, puis la grille. `1` est un mur, `0` un espace vide, et `N`/`S`/`E`/`W` la position et l’orientation de départ du joueur. La carte ci-dessus est l’une des cartes du projet.

## Le raycasting

Pour chaque colonne de l’écran, on lance un rayon depuis le joueur :

```c
rc.camera_x = 2 * rc.iter_x / (double)WINDOW_WIDTH - 1;
rc.ray_dir_x = config->dirx + config->plane_x * rc.camera_x;
rc.ray_dir_y = config->diry + config->plane_y * rc.camera_x;
```

Le rayon avance case par case dans la grille (algorithme DDA) jusqu’à toucher un mur. La distance parcourue donne la hauteur de la colonne de mur à dessiner, et la face touchée choisit la texture.

## Contrôles

`W`, `A`, `S`, `D` pour se déplacer dans le labyrinthe.
