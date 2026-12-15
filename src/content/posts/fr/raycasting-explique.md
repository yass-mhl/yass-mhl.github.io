---
title: 'Le raycasting expliqué : de la 3D avec une grille en 2D'
description: 'Comment cub3d affiche un labyrinthe en 3D avec un seul rayon par colonne d’écran : l’algorithme DDA, la correction fish-eye et le placage de textures.'
date: 2026-12-15
tags: [c, graphisme, algorithmes]
---

En 1992, Wolfenstein 3D affichait des couloirs en 3D sur des machines bien incapables de faire de la vraie 3D. L’astuce s’appelle le **raycasting**, et c’est le sujet de [cub3d](/lab/cub3d/), un projet de 42 que j’ai réalisé en binôme avec [@iamgrg](https://github.com/iamgrg). Le monde est une simple grille, décrite dans un fichier texte :

```text
111111
100101
1010N1
111111
```

`1` est un mur, `0` du sol, `N` le joueur qui regarde vers le nord.

## Un rayon par colonne

L’idée tient en une phrase : **pour chaque colonne de l’écran, on lance un rayon depuis le joueur et on mesure la distance au premier mur**. Plus le mur est loin, plus la bande verticale dessinée est petite.

La caméra est décrite par deux vecteurs : la direction du regard, et un « plan caméra » perpendiculaire, de longueur 0,66, qui fixe le champ de vision (environ 66°). Pour la colonne `x`, on calcule `cameraX = 2x / largeur − 1`, qui va de −1 à gauche à +1 à droite, puis :

```c
ray_dir_x = dirx + plane_x * camera_x;
ray_dir_y = diry + plane_y * camera_x;
```

Tourner la tête revient à appliquer la même matrice de rotation aux deux vecteurs.

## DDA : avancer case par case

Pour trouver le mur, on ne fait pas avancer le rayon par petits pas (lent et imprécis). L’algorithme **DDA** (_Digital Differential Analysis_) saute directement d’une ligne de la grille à la suivante. On calcule d’abord la distance que le rayon parcourt entre deux lignes verticales (`delta_dist_x = |1 / ray_dir_x|`) et entre deux lignes horizontales. Ensuite, à chaque tour, on franchit la frontière la plus proche :

```c
while (rc.hit == 0)
{
    if (rc.side_dist_x < rc.side_dist_y)
    {
        rc.side_dist_x += rc.delta_dist_x;
        rc.map_x += rc.step_x;
        rc.side = 0;
    }
    else
    {
        rc.side_dist_y += rc.delta_dist_y;
        rc.map_y += rc.step_y;
        rc.side = 1;
    }
    if (config->map->map[rc.map_y][rc.map_x] == '1')
        rc.hit = 1;
}
```

Le nombre d’itérations est égal au nombre de cases traversées, pas à la distance en pixels. C’est ce qui rend la méthode si rapide.

## Éviter l’effet fish-eye

Si on prenait la distance euclidienne entre le joueur et le mur, les murs droits paraîtraient bombés : les rayons du bord de l’écran sont plus longs que celui du centre. On utilise donc la **distance perpendiculaire** au plan caméra, que le DDA donne gratuitement :

```c
rc.perp_wall_dist = rc.side_dist_x - rc.delta_dist_x; // ou y selon le côté touché
rc.line_height = (int)(WINDOW_HEIGHT / rc.perp_wall_dist);
```

## Les textures

Reste à savoir quelle texture appliquer et quelle colonne de pixels y lire.

- La **face** touchée vient du côté franchi (`side`) et du sens du rayon : nord, sud, est ou ouest, une texture chacune.
- La **colonne de texture** vient de l’endroit exact où le rayon touche le mur : on garde la partie fractionnaire de la coordonnée d’impact, qu’on multiplie par la largeur de la texture (64 pixels).

Puis on parcourt la bande verticale en avançant dans la texture d’un pas de `64 / line_height` par pixel d’écran.

## Le rejouer dans le navigateur

Le projet original utilise la MiniLibX, la bibliothèque graphique de 42, qui ne tourne pas dans un navigateur. Pour la [démo du site](/lab/cub3d/), j’ai porté ces fonctions en TypeScript, en gardant les mêmes formules et les mêmes vitesses, sur les vraies cartes et textures du projet. Le cœur du rendu tient en une centaine de lignes, et on peut s’y promener avec W A S D.
