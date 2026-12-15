import type { Lang } from './i18n';

/**
 * Section « Parcours » de l'accueil : à ajuster librement.
 * Chaque groupe devient une colonne ; garder 3 ou 4 groupes courts.
 */
export const PROFILE: Record<Lang, { label: string; items: string[] }[]> = {
  fr: [
    { label: 'Au quotidien', items: ['Ruby on Rails', 'Ruby', 'Applications web'] },
    {
      label: 'Bas niveau',
      items: ['C', 'Assembleur i386', 'Processus & signaux Unix', 'Sockets raw'],
    },
    { label: 'Cap', items: ['Sécurité applicative', 'OWASP Top 10'] },
    { label: 'Formation', items: ['École 42'] },
  ],
  en: [
    { label: 'Day to day', items: ['Ruby on Rails', 'Ruby', 'Web applications'] },
    {
      label: 'Low-level',
      items: ['C', 'i386 assembly', 'Unix processes & signals', 'Raw sockets'],
    },
    { label: 'Heading for', items: ['Application security', 'OWASP Top 10'] },
    { label: 'Education', items: ['École 42'] },
  ],
};
