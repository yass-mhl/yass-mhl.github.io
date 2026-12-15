/**
 * Lecteur EXIF minimal pour JPEG, sans dépendance : il suit la même idée que
 * Scorpion (lire ce que la photo dit d'elle-même), mais dans le navigateur.
 *
 * Structure lue : segment APP1 "Exif\0\0" → en-tête TIFF (ordre des octets)
 * → IFD0, puis les sous-répertoires Exif (0x8769) et GPS (0x8825).
 */

export type Group = 'camera' | 'shot' | 'gps' | 'other';
export interface ExifField {
  tag: string;
  label: string;
  value: string;
  group: Group;
}
export interface ExifResult {
  fields: ExifField[];
  gps?: { lat: number; lon: number };
}

/** Tags affichés : nom, groupe, et mise en forme éventuelle. */
const TAGS: Record<number, [string, Group]> = {
  0x010f: ['Make', 'camera'],
  0x0110: ['Model', 'camera'],
  0xa434: ['LensModel', 'camera'],
  0x0131: ['Software', 'other'],
  0x013b: ['Artist', 'other'],
  0x8298: ['Copyright', 'other'],
  0x0132: ['DateTime', 'other'],
  0x0112: ['Orientation', 'other'],
  0x9003: ['DateTimeOriginal', 'shot'],
  0x829a: ['ExposureTime', 'shot'],
  0x829d: ['FNumber', 'shot'],
  0x8827: ['ISO', 'shot'],
  0x920a: ['FocalLength', 'shot'],
  0xa002: ['PixelXDimension', 'shot'],
  0xa003: ['PixelYDimension', 'shot'],
};
const GPS_TAGS: Record<number, string> = {
  0x01: 'GPSLatitudeRef',
  0x02: 'GPSLatitude',
  0x03: 'GPSLongitudeRef',
  0x04: 'GPSLongitude',
  0x06: 'GPSAltitude',
};
const EXIF_IFD = 0x8769;
const GPS_IFD = 0x8825;
/** Taille en octets de chaque type TIFF. */
const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

type Raw = string | number | number[];

export function isJpeg(buf: ArrayBuffer): boolean {
  const v = new DataView(buf);
  return v.byteLength > 3 && v.getUint16(0) === 0xffd8;
}

/** Position de l'en-tête TIFF dans le segment APP1 Exif, ou -1. */
function findTiff(view: DataView): number {
  let pos = 2;
  while (pos + 4 < view.byteLength) {
    if (view.getUint8(pos) !== 0xff) return -1;
    const marker = view.getUint8(pos + 1);
    const size = view.getUint16(pos + 2);
    if (marker === 0xe1 && view.getUint32(pos + 4) === 0x45786966 /* "Exif" */) return pos + 10;
    if (marker === 0xda) return -1; // début de l'image : plus de métadonnées après
    pos += 2 + size;
  }
  return -1;
}

function readValue(view: DataView, tiff: number, entry: number, le: boolean): Raw | null {
  const type = view.getUint16(entry + 2, le);
  const count = view.getUint32(entry + 4, le);
  const size = TYPE_SIZE[type];
  if (!size || count > 1000) return null;
  // Valeur stockée dans l'entrée si elle tient sur 4 octets, sinon à un offset.
  const at = size * count <= 4 ? entry + 8 : tiff + view.getUint32(entry + 8, le);
  if (at + size * count > view.byteLength) return null;

  if (type === 2) {
    let s = '';
    for (let i = 0; i < count; i++) {
      const c = view.getUint8(at + i);
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s.trim();
  }
  const values: number[] = [];
  for (let i = 0; i < count; i++) {
    const p = at + i * size;
    if (type === 3) values.push(view.getUint16(p, le));
    else if (type === 4) values.push(view.getUint32(p, le));
    else if (type === 9) values.push(view.getInt32(p, le));
    else if (type === 5) values.push(view.getUint32(p, le) / (view.getUint32(p + 4, le) || 1));
    else if (type === 10) values.push(view.getInt32(p, le) / (view.getInt32(p + 4, le) || 1));
    else values.push(view.getUint8(p));
  }
  return values.length === 1 ? values[0]! : values;
}

function readIfd(view: DataView, tiff: number, offset: number, le: boolean) {
  const entries = new Map<number, Raw>();
  const start = tiff + offset;
  if (start + 2 > view.byteLength) return entries;
  const count = view.getUint16(start, le);
  for (let i = 0; i < count; i++) {
    const entry = start + 2 + i * 12;
    if (entry + 12 > view.byteLength) break;
    const value = readValue(view, tiff, entry, le);
    if (value !== null) entries.set(view.getUint16(entry, le), value);
  }
  return entries;
}

const dms = (v: Raw) =>
  Array.isArray(v) ? v[0]! + (v[1] ?? 0) / 60 + (v[2] ?? 0) / 3600 : Number(v);

function format(name: string, v: Raw): string {
  if (name === 'ExposureTime' && typeof v === 'number')
    return v < 1 ? `1/${Math.round(1 / v)} s` : `${v} s`;
  if (name === 'FNumber' && typeof v === 'number') return `f/${v.toFixed(1)}`;
  if (name === 'FocalLength' && typeof v === 'number') return `${Math.round(v)} mm`;
  if (Array.isArray(v)) return v.join(', ');
  return String(v);
}

export function readExif(buf: ArrayBuffer): ExifResult {
  const view = new DataView(buf);
  const tiff = findTiff(view);
  if (tiff < 0) return { fields: [] };
  const le = view.getUint16(tiff) === 0x4949; // "II" = little-endian, "MM" = big-endian
  const ifd0 = readIfd(view, tiff, view.getUint32(tiff + 4, le), le);

  const all = new Map(ifd0);
  const exifPtr = ifd0.get(EXIF_IFD);
  if (typeof exifPtr === 'number')
    readIfd(view, tiff, exifPtr, le).forEach((v, k) => all.set(k, v));

  const fields: ExifField[] = [];
  for (const [tag, value] of all) {
    const known = TAGS[tag];
    if (known)
      fields.push({
        tag: known[0],
        label: known[0],
        value: format(known[0], value),
        group: known[1],
      });
  }

  let gps: ExifResult['gps'];
  const gpsPtr = ifd0.get(GPS_IFD);
  if (typeof gpsPtr === 'number') {
    const g = new Map<string, Raw>();
    readIfd(view, tiff, gpsPtr, le).forEach((v, k) => GPS_TAGS[k] && g.set(GPS_TAGS[k], v));
    const lat = g.get('GPSLatitude');
    const lon = g.get('GPSLongitude');
    if (lat !== undefined && lon !== undefined) {
      gps = {
        lat: dms(lat) * (g.get('GPSLatitudeRef') === 'S' ? -1 : 1),
        lon: dms(lon) * (g.get('GPSLongitudeRef') === 'W' ? -1 : 1),
      };
      fields.push({
        tag: 'GPSLatitude',
        label: 'GPSLatitude',
        value: gps.lat.toFixed(5),
        group: 'gps',
      });
      fields.push({
        tag: 'GPSLongitude',
        label: 'GPSLongitude',
        value: gps.lon.toFixed(5),
        group: 'gps',
      });
    }
    const alt = g.get('GPSAltitude');
    if (typeof alt === 'number')
      fields.push({
        tag: 'GPSAltitude',
        label: 'GPSAltitude',
        value: `${Math.round(alt)} m`,
        group: 'gps',
      });
  }
  return { fields, gps };
}

/**
 * Copie sans métadonnées : on redessine l'image dans un canvas et on la réencode.
 * Le JPEG produit ne contient plus que les pixels.
 */
export async function stripMetadata(file: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0);
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', 0.92),
  );
}
