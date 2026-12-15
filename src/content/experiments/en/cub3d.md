---
title: 'cub3d'
code: EXP-010
summary: 'A raycasting 3D engine in the spirit of Wolfenstein 3D: a map described as text, textured walls and free movement.'
status: stable
stack: [C, raycasting, DDA, MiniLibX]
category: graphics
repo: https://github.com/yass-mhl/cub3d
demo: browser
order: 11
featured: true
cover:
  src: demos/cub3d/cover.webp
  alt: 'A maze corridor rendered by the cub3d engine, textured walls in perspective'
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

A real-time 3D view built from a plain 2D grid, using raycasting. A 42 project built in pair with [@iamgrg](https://github.com/iamgrg), on the MiniLibX graphics library.

## The map

A `.cub` file describes the scene: the textures for the four wall orientations (`NO`, `SO`, `WE`, `EA`), the floor and ceiling colours, then the grid. `1` is a wall, `0` empty space, and `N`/`S`/`E`/`W` the player’s starting position and direction. The map above is one of the project’s maps.

## Raycasting

For each screen column, a ray is cast from the player:

```c
rc.camera_x = 2 * rc.iter_x / (double)WINDOW_WIDTH - 1;
rc.ray_dir_x = config->dirx + config->plane_x * rc.camera_x;
rc.ray_dir_y = config->diry + config->plane_y * rc.camera_x;
```

The ray steps through the grid cell by cell (DDA algorithm) until it hits a wall. The distance travelled gives the height of the wall column to draw, and the side that was hit picks the texture.

## Controls

`W`, `A`, `S`, `D` to move through the maze.
