/**
 * Lecteur minimal de sessions asciicast v2 (asciinema), sans dépendance.
 *
 * Format : une ligne d'en-tête JSON, puis une ligne par événement [temps, "o", texte].
 * L'émulation de terminal est volontairement réduite à ce que produisent des outils
 * en ligne de commande : texte, \r, \n, retour arrière, effacement de ligne.
 * Les autres séquences d'échappement (couleurs comprises) sont ignorées.
 */

export interface Cast {
  width: number;
  height: number;
  events: [number, string][];
}

/** Au-delà, les pauses de l'enregistrement sont raccourcies pour garder du rythme. */
const MAX_IDLE = 1.2;

export function parseCast(text: string): Cast {
  const [head, ...rest] = text.trim().split('\n');
  const header = JSON.parse(head!);
  const events: [number, string][] = [];
  let shift = 0;
  let last = 0;
  for (const line of rest) {
    const [t, type, data] = JSON.parse(line) as [number, string, string];
    if (type !== 'o') continue;
    shift += Math.max(0, t - last - MAX_IDLE);
    last = t;
    events.push([t - shift, data]);
  }
  return { width: header.width ?? 80, height: header.height ?? 24, events };
}

/** État d'écran : des lignes et un curseur. */
export class Screen {
  lines: string[] = [''];
  row = 0;
  col = 0;

  write(data: string) {
    for (let i = 0; i < data.length; i++) {
      const ch = data[i]!;
      if (ch === '\x1b') {
        i = this.escape(data, i);
      } else if (ch === '\n') {
        this.row++;
        if (this.row >= this.lines.length) this.lines.push('');
      } else if (ch === '\r') {
        this.col = 0;
      } else if (ch === '\b') {
        this.col = Math.max(0, this.col - 1);
      } else if (ch >= ' ' || ch === '\t') {
        const line = this.lines[this.row]!.padEnd(this.col);
        this.lines[this.row] = line.slice(0, this.col) + ch + line.slice(this.col + 1);
        this.col++;
      }
    }
  }

  /** Traite une séquence ESC à partir de l'indice i ; renvoie l'indice de fin. */
  private escape(data: string, i: number): number {
    if (data[i + 1] !== '[') return i + 1;
    let j = i + 2;
    while (j < data.length && !/[@-~]/.test(data[j]!)) j++;
    const params = data.slice(i + 2, j);
    const n = parseInt(params, 10) || 1;
    switch (data[j]) {
      case 'K': // effacer jusqu'à la fin de la ligne
        this.lines[this.row] = this.lines[this.row]!.slice(0, this.col);
        break;
      case 'C':
        this.col += n;
        break;
      case 'D':
        this.col = Math.max(0, this.col - n);
        break;
    }
    return j;
  }

  text() {
    return this.lines.join('\n');
  }
}
