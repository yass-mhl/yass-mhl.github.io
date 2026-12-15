/**
 * TOTP (RFC 6238), réimplémentation TypeScript de generate_otp() d'ft_otp.
 * Le calcul se fait dans le navigateur avec Web Crypto : rien ne sort de la page.
 * Chaque étape intermédiaire est renvoyée pour pouvoir l'afficher.
 */

export interface TotpSteps {
  counter: number;
  counterBytes: Uint8Array;
  hmac: Uint8Array;
  offset: number;
  slice: Uint8Array;
  truncated: number;
  code: number;
  secondsLeft: number;
}

export const PERIOD = 30;

export function hexToBytes(hex: string): Uint8Array | null {
  const clean = hex.trim().toLowerCase();
  if (!/^([0-9a-f]{2})+$/.test(clean)) return null;
  return Uint8Array.from(clean.match(/../g)!.map((b) => parseInt(b, 16)));
}

export function bytesToHex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function randomKeyHex(): string {
  return bytesToHex(crypto.getRandomValues(new Uint8Array(32)));
}

/** Compteur sur 8 octets, big-endian, comme counter.to_bytes(8, 'big') en Python. */
function counterToBytes(counter: number): Uint8Array {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigUint64(0, BigInt(counter));
  return bytes;
}

export async function totp(key: Uint8Array, now = Date.now()): Promise<TotpSteps> {
  const seconds = Math.floor(now / 1000);
  const counter = Math.floor(seconds / PERIOD);
  const counterBytes = counterToBytes(counter);

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    key as BufferSource,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  );
  const hmac = new Uint8Array(
    await crypto.subtle.sign('HMAC', cryptoKey, counterBytes as BufferSource),
  );

  // Troncature dynamique : les 4 derniers bits donnent la position des 4 octets à lire.
  const offset = hmac[hmac.length - 1]! & 0x0f;
  const slice = hmac.slice(offset, offset + 4);
  const truncated = new DataView(slice.buffer).getUint32(0) & 0x7fffffff;

  return {
    counter,
    counterBytes,
    hmac,
    offset,
    slice,
    truncated,
    code: truncated % 1_000_000,
    secondsLeft: PERIOD - (seconds % PERIOD),
  };
}
