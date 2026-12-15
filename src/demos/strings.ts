import type { Lang } from '../lib/i18n';

/** Textes des démos, séparés de lib/i18n.ts pour ne pas l'alourdir. */
const fr = {
  otpKey: 'Clé secrète (64 caractères hexadécimaux)',
  otpNewKey: 'Nouvelle clé',
  otpInvalid: 'La clé doit faire 64 caractères hexadécimaux, comme pour ft_otp.',
  otpCurrent: 'Code actuel',
  otpRenew: 'renouvelé dans',
  otpSteps: 'Le calcul, étape par étape',
  otpStepCounter: 'compteur',
  otpStepHmac: 'HMAC-SHA1',
  otpStepOffset: 'offset',
  otpStepSlice: '4 octets',
  otpStepCode: 'code',
  otpNote:
    'Calculé dans ton navigateur avec Web Crypto, par une réimplémentation TypeScript de la fonction Python, vérifiée avec les vecteurs de test de la RFC 6238. N’y colle jamais une vraie clé de double authentification.',
  exifDrop: 'Glisse une photo JPEG ici, ou',
  exifChoose: 'choisis un fichier',
  exifSample: 'Essayer avec la photo d’exemple',
  exifPrivate: 'Le fichier est lu dans ton navigateur : il n’est envoyé nulle part.',
  exifFound: 'métadonnées trouvées',
  exifNone: 'Aucune métadonnée EXIF trouvée.',
  exifNotJpeg: 'Ce lecteur ne prend en charge que les fichiers JPEG.',
  exifMap: 'voir sur OpenStreetMap',
  exifClean: 'Nettoyer les métadonnées',
  exifCleaned: 'Copie nettoyée : 0 métadonnée. Télécharger',
  exifGroupCamera: 'Appareil',
  exifGroupShot: 'Prise de vue',
  exifGroupGps: 'Localisation',
  exifGroupOther: 'Autres',
  castPlay: 'Lecture',
  castPause: 'Pause',
  castRestart: 'Rejouer',
  castNote: 'Session réelle, enregistrée puis rejouée : rien ne s’exécute ici.',
};

const en: Record<keyof typeof fr, string> = {
  otpKey: 'Secret key (64 hex characters)',
  otpNewKey: 'New key',
  otpInvalid: 'The key must be 64 hex characters, like for ft_otp.',
  otpCurrent: 'Current code',
  otpRenew: 'renewed in',
  otpSteps: 'The computation, step by step',
  otpStepCounter: 'counter',
  otpStepHmac: 'HMAC-SHA1',
  otpStepOffset: 'offset',
  otpStepSlice: '4 bytes',
  otpStepCode: 'code',
  otpNote:
    'Computed in your browser with Web Crypto, by a TypeScript port of the Python function, checked against the RFC 6238 test vectors. Never paste a real two-factor key here.',
  exifDrop: 'Drop a JPEG photo here, or',
  exifChoose: 'choose a file',
  exifSample: 'Try with the sample photo',
  exifPrivate: 'The file is read in your browser: it is never uploaded.',
  exifFound: 'metadata fields found',
  exifNone: 'No EXIF metadata found.',
  exifNotJpeg: 'This reader only supports JPEG files.',
  exifMap: 'see on OpenStreetMap',
  exifClean: 'Strip the metadata',
  exifCleaned: 'Clean copy: 0 metadata. Download',
  exifGroupCamera: 'Camera',
  exifGroupShot: 'Capture',
  exifGroupGps: 'Location',
  exifGroupOther: 'Other',
  castPlay: 'Play',
  castPause: 'Pause',
  castRestart: 'Replay',
  castNote: 'A real session, recorded then replayed: nothing runs here.',
};

export function demoStrings(lang: Lang) {
  return { fr, en }[lang];
}
