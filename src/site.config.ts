/**
 * Réglages personnels du site : c'est le seul fichier à modifier pour
 * changer le nom affiché ou les liens externes.
 * Un lien laissé vide n'est simplement pas affiché.
 */
export const SITE = {
  author: 'Yassin',
  /** Affiché dans l'en-tête et dans le titre des onglets. */
  title: 'yassin@lab',
  links: {
    github: 'https://github.com/yass-mhl',
    linkedin: 'https://www.linkedin.com/in/yassin-mehlil-2b11b422b/',
  },
  /** Image de partage par défaut (dans public/), 1200×630. Vide = aucune. */
  defaultOg: 'og/default.png',
} as const;
