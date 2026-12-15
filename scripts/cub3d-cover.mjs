/**
 * Génère l'image de couverture de cub3d avec le moteur de la démo (src/demos/raycaster.ts).
 * Usage : node --experimental-transform-types scripts/cub3d-cover.mjs <carte> <x> <y> <angle°> <sortie>
 */
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { parseCub, Raycaster, TEX } from '../src/demos/raycaster.ts';

const [map = '1', x, y, deg = '0', out = 'public/demos/cub3d/cover.webp'] = process.argv.slice(2);
const W = 1600;
const H = 1000;

/** Texture PNG → Uint32 ABGR, retournée horizontalement comme dans le C. */
async function texture(name) {
  const { data } = await sharp(`public/demos/cub3d/${name}.png`)
    .flop()
    .resize(TEX, TEX)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return new Uint32Array(data.buffer, data.byteOffset, TEX * TEX).slice();
}

const textures = await Promise.all(['NO', 'SO', 'EA', 'WE'].map(texture));
const game = new Raycaster(
  parseCub(readFileSync(`public/demos/cub3d/maps/${map}.cub`, 'utf8')),
  textures,
);
// Caméra posée à la main : position (en cases) et angle (0° = est, 90° = sud).
if (x && y) [game.x, game.y] = [+x, +y];
const a = (+deg * Math.PI) / 180;
[game.dirx, game.diry] = [Math.cos(a), Math.sin(a)];
[game.planeX, game.planeY] = [-Math.sin(a) * 0.66, Math.cos(a) * 0.66];
const buf = new Uint32Array(W * H);
game.render(buf, W, H);
await sharp(Buffer.from(buf.buffer), { raw: { width: W, height: H, channels: 4 } })
  .webp({ quality: 82 })
  .toFile(out);
console.log('ok', out);
