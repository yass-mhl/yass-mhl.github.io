---
title: 'Raycasting explained: 3D from a 2D grid'
description: 'How cub3d renders a 3D maze with a single ray per screen column: the DDA algorithm, fish-eye correction and texture mapping.'
date: 2026-12-15
tags: [c, graphics, algorithms]
---

In 1992, Wolfenstein 3D showed 3D corridors on machines that were nowhere near capable of real 3D. The trick is called **raycasting**, and it is the subject of [cub3d](/en/lab/cub3d/), a 42 project I built with [@iamgrg](https://github.com/iamgrg). The world is a plain grid, described in a text file:

```text
111111
100101
1010N1
111111
```

`1` is a wall, `0` is floor, `N` is the player facing north.

## One ray per column

The idea fits in one sentence: **for every column of the screen, cast a ray from the player and measure the distance to the first wall**. The farther the wall, the shorter the vertical strip drawn.

The camera is described by two vectors: the viewing direction, and a perpendicular “camera plane” of length 0.66, which sets the field of view (about 66°). For column `x`, we compute `cameraX = 2x / width − 1`, which goes from −1 on the left to +1 on the right, then:

```c
ray_dir_x = dirx + plane_x * camera_x;
ray_dir_y = diry + plane_y * camera_x;
```

Turning your head means applying the same rotation matrix to both vectors.

## DDA: stepping cell by cell

To find the wall, we don’t move the ray forward in small steps (slow and imprecise). The **DDA** algorithm (_Digital Differential Analysis_) jumps straight from one grid line to the next. First we compute how far the ray travels between two vertical lines (`delta_dist_x = |1 / ray_dir_x|`) and between two horizontal ones. Then, on each iteration, we cross whichever boundary is closer:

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

The number of iterations equals the number of cells crossed, not the distance in pixels. That is what makes the method so fast.

## Avoiding the fish-eye effect

If we used the Euclidean distance between the player and the wall, straight walls would look curved: rays at the edge of the screen are longer than the one in the middle. So we use the **perpendicular distance** to the camera plane, which DDA gives us for free:

```c
rc.perp_wall_dist = rc.side_dist_x - rc.delta_dist_x; // or y, depending on the side hit
rc.line_height = (int)(WINDOW_HEIGHT / rc.perp_wall_dist);
```

## Textures

What is left is knowing which texture to apply and which column of pixels to read from it.

- The **face** hit comes from the side crossed (`side`) and the ray’s direction: north, south, east or west, one texture each.
- The **texture column** comes from exactly where the ray hits the wall: we keep the fractional part of the hit coordinate and multiply it by the texture width (64 pixels).

Then we walk down the vertical strip, moving through the texture by `64 / line_height` per screen pixel.

## Replaying it in the browser

The original project uses MiniLibX, 42’s graphics library, which does not run in a browser. For the [demo on this site](/en/lab/cub3d/), I ported these functions to TypeScript, keeping the same formulas and the same speeds, on the project’s real maps and textures. The heart of the renderer is about a hundred lines, and you can walk around with W A S D.
