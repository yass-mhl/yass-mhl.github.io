/**
 * Prépare les fichiers de la démo cub3d à partir d'une copie du dépôt :
 *   - textures XPM → PNG (public/demos/cub3d/<NO|SO|EA|WE>.png)
 *   - cartes maps/good/*.cub copiées telles quelles
 * Usage : node scripts/cub3d-assets.mjs <chemin/vers/cub3d>
 */
import sharp from 'sharp';
import { readFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('usage: node scripts/cub3d-assets.mjs <cub3d>');
const out = 'public/demos/cub3d';
mkdirSync(join(out, 'maps'), { recursive: true });

/** Lecteur XPM minimal : en-tête "w h ncolors cpp", table de couleurs, puis les lignes. */
function xpmToRgba(text) {
  const strings = [...text.matchAll(/"([^"]*)"/g)].map((m) => m[1]);
  const [w, h, n, cpp] = strings[0].trim().split(/\s+/).map(Number);
  const colors = new Map();
  for (const line of strings.slice(1, 1 + n)) {
    const key = line.slice(0, cpp);
    const hex = line.slice(cpp).match(/c\s+#([0-9a-fA-F]{6})/)?.[1] ?? '000000';
    colors.set(key, [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
    ]);
  }
  const rgba = Buffer.alloc(w * h * 4);
  strings.slice(1 + n, 1 + n + h).forEach((row, y) => {
    for (let x = 0; x < w; x++) {
      const [r, g, b] = colors.get(row.slice(x * cpp, (x + 1) * cpp)) ?? [0, 0, 0];
      rgba.set([r, g, b, 255], (y * w + x) * 4);
    }
  });
  return { w, h, rgba };
}

for (const name of ['NO', 'SO', 'EA', 'WE']) {
  const { w, h, rgba } = xpmToRgba(readFileSync(join(src, 'textures', `${name}.xpm`), 'latin1'));
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(join(out, `${name}.png`));
}
for (const file of readdirSync(join(src, 'maps/good'))) {
  if (file.endsWith('.cub')) copyFileSync(join(src, 'maps/good', file), join(out, 'maps', file));
}
console.log('cub3d : textures et cartes prêtes dans', out);
