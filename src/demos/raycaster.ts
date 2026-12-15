/**
 * Portage TypeScript du raycasting de cub3d (srcs/raycasting, srcs/player).
 * Mêmes formules que le C : rayon par colonne, DDA, distance perpendiculaire,
 * choix de texture selon la face touchée, mêmes vitesses de déplacement et de rotation.
 */

export const TEX = 64;
const MOVESPEED = 0.15;
const ROTSPEED = 0.1;

export interface CubMap {
  grid: string[];
  floor: number; // couleur 0xRRGGBB
  ceiling: number;
  start: { x: number; y: number; dir: 'N' | 'S' | 'E' | 'W' };
}

/** Lecture d'un fichier .cub : identifiants (NO, SO, WE, EA, F, C) puis la grille. */
export function parseCub(text: string): CubMap {
  const lines = text.replace(/\r/g, '').split('\n');
  const rgb = (v: string) => v.split(',').reduce((acc, n) => (acc << 8) | (Number(n) & 255), 0);
  let floor = 0x333333;
  let ceiling = 0x666666;
  const grid: string[] = [];
  for (const line of lines) {
    const t = line.trim();
    if (t.startsWith('F ')) floor = rgb(t.slice(2).trim());
    else if (t.startsWith('C ')) ceiling = rgb(t.slice(2).trim());
    else if (/^[01NSEW ]+$/.test(line) && /[01]/.test(line)) grid.push(line);
  }
  for (let y = 0; y < grid.length; y++) {
    const x = grid[y]!.search(/[NSEW]/);
    if (x >= 0)
      return { grid, floor, ceiling, start: { x, y, dir: grid[y]![x] as CubMap['start']['dir'] } };
  }
  throw new Error('carte sans joueur');
}

/** get_dir() / get_plane() de fill_data.c */
const DIRS = {
  N: { dx: 0, dy: -1, px: 0.66, py: 0 },
  S: { dx: 0, dy: 1, px: -0.66, py: 0 },
  E: { dx: 1, dy: 0, px: 0, py: 0.66 },
  W: { dx: -1, dy: 0, px: 0, py: -0.66 },
};

export class Raycaster {
  x: number;
  y: number;
  dirx: number;
  diry: number;
  planeX: number;
  planeY: number;

  constructor(
    public map: CubMap,
    /** Textures dans l'ordre de populate_textures() : NO, SO, EA, WE. */
    private textures: Uint32Array[],
  ) {
    const d = DIRS[map.start.dir];
    // Comme get_pos() : position entière de la case de départ, recentrée d'une demi-case.
    this.x = map.start.x + 0.5;
    this.y = map.start.y + 0.5;
    this.dirx = d.dx;
    this.diry = d.dy;
    this.planeX = d.px;
    this.planeY = d.py;
  }

  private wall(x: number, y: number) {
    const row = this.map.grid[Math.floor(y)];
    const c = row?.[Math.floor(x)];
    return c === undefined || c === ' ' || c === '1';
  }

  /** move.c : avance, recule ou se décale, axe par axe pour glisser le long des murs. */
  move(forward: number, strafe: number, k = 1) {
    const s = MOVESPEED * k;
    const vx = (this.dirx * forward - this.diry * strafe) * s;
    const vy = (this.diry * forward + this.dirx * strafe) * s;
    if (!this.wall(this.x + vx, this.y)) this.x += vx;
    if (!this.wall(this.x, this.y + vy)) this.y += vy;
  }

  /** rotate.c : rotation du vecteur direction et du plan caméra. */
  rotate(sign: number, k = 1) {
    const a = ROTSPEED * sign * k;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const { dirx, planeX } = this;
    this.dirx = dirx * c - this.diry * s;
    this.diry = dirx * s + this.diry * c;
    this.planeX = planeX * c - this.planeY * s;
    this.planeY = planeX * s + this.planeY * c;
  }

  /** raycast.c + raycast_init.c + raycast_update.c + raycast_set.c, dans un tampon ABGR. */
  render(buf: Uint32Array, W: number, H: number) {
    const abgr = (rgb: number) =>
      0xff000000 | ((rgb & 0xff) << 16) | (rgb & 0xff00) | ((rgb >> 16) & 0xff);
    const ceil = abgr(this.map.ceiling);
    const floor = abgr(this.map.floor);
    buf.fill(ceil, 0, (W * H) / 2);
    buf.fill(floor, (W * H) / 2);

    for (let col = 0; col < W; col++) {
      const cameraX = (2 * col) / W - 1;
      const rayX = this.dirx + this.planeX * cameraX;
      const rayY = this.diry + this.planeY * cameraX;
      let mapX = Math.floor(this.x);
      let mapY = Math.floor(this.y);
      const deltaX = rayX === 0 ? 1e30 : Math.abs(1 / rayX);
      const deltaY = rayY === 0 ? 1e30 : Math.abs(1 / rayY);
      const stepX = rayX < 0 ? -1 : 1;
      const stepY = rayY < 0 ? -1 : 1;
      let sideX = rayX < 0 ? (this.x - mapX) * deltaX : (mapX + 1 - this.x) * deltaX;
      let sideY = rayY < 0 ? (this.y - mapY) * deltaY : (mapY + 1 - this.y) * deltaY;

      // DDA : on avance case par case jusqu'à un mur.
      let side = 0;
      for (let guard = 0; guard < 256; guard++) {
        if (sideX < sideY) {
          sideX += deltaX;
          mapX += stepX;
          side = 0;
        } else {
          sideY += deltaY;
          mapY += stepY;
          side = 1;
        }
        if (this.wall(mapX, mapY)) break;
      }

      const dist = Math.max(0.0001, side === 0 ? sideX - deltaX : sideY - deltaY);
      const lineH = Math.floor(H / dist);
      const start = Math.max(0, Math.floor(-lineH / 2 + H / 2));
      const end = Math.min(H, Math.floor(lineH / 2 + H / 2));

      // set_tex_num : 0 NO, 1 SO, 2 EA, 3 WE
      const tex = this.textures[side === 0 ? (stepX > 0 ? 2 : 3) : stepY > 0 ? 1 : 0]!;
      let wallX = side === 0 ? this.y + dist * rayY : this.x + dist * rayX;
      wallX -= Math.floor(wallX);
      let texX = Math.floor(wallX * TEX);
      if (side === 0 && rayX > 0) texX = TEX - texX - 1;
      if (side === 1 && rayY < 0) texX = TEX - texX - 1;

      // draw_pixels : échantillonnage vertical de la texture.
      const step = TEX / lineH;
      let texPos = (start - H / 2 + lineH / 2) * step;
      for (let y = start; y < end; y++) {
        const texY = Math.floor(texPos) & (TEX - 1);
        texPos += step;
        buf[y * W + col] = tex[TEX * texY + texX]!;
      }
    }
  }
}

/** Charge une texture PNG et la retourne horizontalement, comme xpm_to_img(). */
export async function loadTexture(url: string): Promise<Uint32Array> {
  const img = new Image();
  img.src = url;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = c.height = TEX;
  const ctx = c.getContext('2d')!;
  ctx.translate(TEX, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(img, 0, 0, TEX, TEX);
  return new Uint32Array(ctx.getImageData(0, 0, TEX, TEX).data.buffer);
}
