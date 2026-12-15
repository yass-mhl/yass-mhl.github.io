/**
 * Génère public/demos/arachnida/exemple.jpg : une image de démonstration
 * avec des métadonnées EXIF fictives, dont une position GPS (l'école 42 à Paris).
 * Usage : node scripts/exif-sample.mjs   (sharp est fourni par Astro)
 *
 * L'EXIF est écrit à la main (TIFF big-endian) pour maîtriser chaque champ,
 * GPS compris, que sharp ne sait pas écrire.
 */
import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'node:fs';

const ASCII = 2,
  SHORT = 3,
  LONG = 4,
  RATIONAL = 5;

/** Construit un IFD : entrées triées, données longues placées après. */
function ifd(entries, start, next = 0) {
  entries.sort((a, b) => a.tag - b.tag);
  const head = 2 + entries.length * 12 + 4;
  const table = Buffer.alloc(head);
  const extra = [];
  let dataPos = start + head;
  table.writeUInt16BE(entries.length, 0);
  entries.forEach((e, i) => {
    const p = 2 + i * 12;
    table.writeUInt16BE(e.tag, p);
    table.writeUInt16BE(e.type, p + 2);
    let data;
    if (e.type === ASCII) data = Buffer.from(e.value + '\0', 'latin1');
    else if (e.type === SHORT) (data = Buffer.alloc(2)).writeUInt16BE(e.value);
    else if (e.type === LONG) (data = Buffer.alloc(4)).writeUInt32BE(e.value);
    else {
      data = Buffer.alloc(8 * e.value.length);
      e.value.forEach(
        ([n, d], j) => (data.writeUInt32BE(n, j * 8), data.writeUInt32BE(d, j * 8 + 4)),
      );
    }
    const count = e.type === ASCII ? data.length : e.type === RATIONAL ? e.value.length : 1;
    table.writeUInt32BE(count, p + 4);
    if (data.length <= 4) data.copy(table, p + 8);
    else {
      table.writeUInt32BE(dataPos, p + 8);
      extra.push(data.length % 2 ? Buffer.concat([data, Buffer.alloc(1)]) : data);
      dataPos += extra.at(-1).length;
    }
  });
  table.writeUInt32BE(next, head - 4);
  return Buffer.concat([table, ...extra]);
}

const deg = (x) => {
  const d = Math.floor(x),
    m = Math.floor((x - d) * 60),
    s = (x - d - m / 60) * 3600;
  return [
    [d, 1],
    [m, 1],
    [Math.round(s * 100), 100],
  ];
};

// Mise en page : en-tête TIFF (8) → IFD0 → IFD Exif → IFD GPS.
const ifd0Entries = (exifAt, gpsAt) => [
  { tag: 0x010f, type: ASCII, value: 'Labo Camera' },
  { tag: 0x0110, type: ASCII, value: 'EXP-007' },
  { tag: 0x0131, type: ASCII, value: 'Arachnida demo' },
  { tag: 0x0132, type: ASCII, value: '2026:12:15 09:42:00' },
  { tag: 0x013b, type: ASCII, value: 'yassin@lab' },
  { tag: 0x8769, type: LONG, value: exifAt },
  { tag: 0x8825, type: LONG, value: gpsAt },
];
const exifEntries = [
  { tag: 0x9003, type: ASCII, value: '2026:12:15 09:41:27' },
  { tag: 0x829a, type: RATIONAL, value: [[1, 250]] },
  { tag: 0x829d, type: RATIONAL, value: [[18, 10]] },
  { tag: 0x8827, type: SHORT, value: 200 },
  { tag: 0x920a, type: RATIONAL, value: [[26, 1]] },
];
const gpsEntries = [
  { tag: 0x01, type: ASCII, value: 'N' },
  { tag: 0x02, type: RATIONAL, value: deg(48.89659) },
  { tag: 0x03, type: ASCII, value: 'E' },
  { tag: 0x04, type: RATIONAL, value: deg(2.31847) },
  { tag: 0x06, type: RATIONAL, value: [[35, 1]] },
];

const size0 = ifd(ifd0Entries(0, 0), 8).length;
const sizeExif = ifd(
  exifEntries.map((e) => ({ ...e })),
  8 + size0,
).length;
const exifAt = 8 + size0;
const gpsAt = exifAt + sizeExif;
const tiff = Buffer.concat([
  Buffer.from('MM\0\x2a\0\0\0\x08', 'latin1'),
  ifd(ifd0Entries(exifAt, gpsAt), 8),
  ifd(exifEntries, exifAt),
  ifd(gpsEntries, gpsAt),
]);
const app1Body = Buffer.concat([Buffer.from('Exif\0\0', 'latin1'), tiff]);
const app1 = Buffer.concat([Buffer.from([0xff, 0xe1]), Buffer.alloc(2), app1Body]);
app1.writeUInt16BE(app1Body.length + 2, 2);

// L'image elle-même : un dégradé ambre avec un libellé, sans métadonnées.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640">
  <defs><radialGradient id="g" cx="30%" cy="25%" r="90%"><stop offset="0" stop-color="#3b2a08"/><stop offset="1" stop-color="#0b0a08"/></radialGradient></defs>
  <rect width="960" height="640" fill="url(#g)"/>
  <circle cx="680" cy="300" r="150" fill="none" stroke="#ffb000" stroke-width="3" stroke-dasharray="8 10"/>
  <circle cx="680" cy="300" r="8" fill="#ffb000"/>
  <text x="80" y="300" font-family="Menlo, DejaVu Sans Mono, monospace" font-size="44" font-weight="bold" fill="#ede7d9">photo d’exemple</text>
  <text x="80" y="350" font-family="Menlo, DejaVu Sans Mono, monospace" font-size="24" fill="#a39a8a">./scorpion exemple.jpg</text>
</svg>`;
const jpeg = await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toBuffer();
// Insertion du segment APP1 juste après le marqueur SOI (FFD8).
const out = Buffer.concat([jpeg.subarray(0, 2), app1, jpeg.subarray(2)]);
mkdirSync('public/demos/arachnida', { recursive: true });
writeFileSync('public/demos/arachnida/exemple.jpg', out);
console.log('exemple.jpg', out.length, 'octets');
