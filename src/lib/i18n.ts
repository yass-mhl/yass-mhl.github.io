/**
 * Internationalisation minimale, sans dépendance :
 * le français vit à la racine (/lab/…), l'anglais sous /en/ (/en/lab/…).
 */

export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

const fr = {
  langName: 'Français',
  siteDescription:
    'Portfolio-labo de Yassin : compilateurs, systèmes, réseau bas niveau et sécurité applicative.',
  navLab: 'lab',
  navBlog: 'blog',
  skipToContent: 'Aller au contenu',
  bio: 'Rails au quotidien, alumni de l’école 42. J’aime comprendre ce qui se passe sous le capot : compilateurs, processus, paquets réseau. Ce site est mon labo, chaque projet y est une expérience.',
  role: 'Software Engineer',
  focus: 'sécurité applicative & bas niveau',
  seeProjects: 'Voir les projets',
  experiments: 'Projets',
  background: 'Parcours',
  latestPosts: 'Derniers articles',
  allPosts: 'Tous les articles',
  statusStable: 'stable',
  statusWip: 'en cours',
  statusArchived: 'archivé',
  stack: 'stack',
  sourceCode: 'code source',
  backToLab: 'retour au labo',
  demoPending: 'démo en préparation',
  demoSoon: 'Démo interactive à venir',
  demoWasm: 'Compilation en direct dans le navigateur, via WebAssembly.',
  demoQuine: 'Le programme et sa sortie, côte à côte : identiques.',
  demoCast: 'Une vraie session de terminal, enregistrée puis rejouée.',
  demoBrowser: 'Une démo qui tourne directement dans cette page, sans rien installer.',
  catProduct: 'Produit',
  catSecurity: 'Sécurité',
  catSystems: 'Systèmes & bas niveau',
  catGraphics: 'Graphisme',
  blogDescription: 'Notes techniques : bas niveau, systèmes, réseau et sécurité.',
  noPosts: 'Aucun article pour le moment.',
  taggedWith: 'Articles tagués',
  allTags: 'Tags',
  minRead: 'min de lecture',
  updatedOn: 'mis à jour le',
  rss: 'RSS',
  footerNote: 'Site statique, sans traqueur.',
};

const en: Record<keyof typeof fr, string> = {
  langName: 'English',
  siteDescription:
    'Yassin’s lab-portfolio: compilers, systems, low-level networking and application security.',
  navLab: 'lab',
  navBlog: 'blog',
  skipToContent: 'Skip to content',
  bio: 'Rails by day, 42 alumnus. I like understanding what happens under the hood: compilers, processes, network packets. This site is my lab, and every project is an experiment.',
  role: 'Software Engineer',
  focus: 'application security & low-level',
  seeProjects: 'See the projects',
  experiments: 'Projects',
  background: 'Background',
  latestPosts: 'Latest posts',
  allPosts: 'All posts',
  statusStable: 'stable',
  statusWip: 'in progress',
  statusArchived: 'archived',
  stack: 'stack',
  sourceCode: 'source code',
  backToLab: 'back to the lab',
  demoPending: 'demo in preparation',
  demoSoon: 'Interactive demo coming soon',
  demoWasm: 'Live compilation in the browser, through WebAssembly.',
  demoQuine: 'The program and its output, side by side: identical.',
  demoCast: 'A real terminal session, recorded and replayed.',
  demoBrowser: 'A demo running right in this page, nothing to install.',
  catProduct: 'Product',
  catSecurity: 'Security',
  catSystems: 'Systems & low-level',
  catGraphics: 'Graphics',
  blogDescription: 'Technical notes: low-level, systems, networking and security.',
  noPosts: 'No posts yet.',
  taggedWith: 'Posts tagged',
  allTags: 'Tags',
  minRead: 'min read',
  updatedOn: 'updated on',
  rss: 'RSS',
  footerNote: 'Static site, no trackers.',
};

const ui = { fr, en } as const;

export function t(lang: Lang) {
  return ui[lang];
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * URL interne d'une page, avec le préfixe de base (GitHub Pages) et de langue.
 * Les pages finissent par "/" (dossiers sur Pages), pas les fichiers (rss.xml).
 *   href('fr', 'lab/b-compiler') → /lab/b-compiler/
 *   href('en', 'blog')           → /en/blog/
 */
export function href(lang: Lang, path = ''): string {
  const prefix = lang === DEFAULT_LANG ? '' : `/${lang}`;
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (!clean) return `${base}${prefix}/`;
  const isFile = /\.[a-z0-9]+$/i.test(clean);
  return `${base}${prefix}/${clean}${isFile ? '' : '/'}`;
}

/** URL d'un fichier de public/ (images, démos). */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** Version courte (2026-12-15), pour les listes. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
