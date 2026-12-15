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
  navLab: 'Labo',
  navBlog: 'Blog',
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
  feedTitle: 'S’abonner au flux',
  feedIntro:
    'Chaque nouvel article paraît dans le flux RSS. Colle cette adresse dans ton lecteur pour le suivre, sans compte ni e-mail.',
  feedCopy: 'Copier',
  feedCopied: 'Copié',
  feedReaders:
    'Fonctionne avec NetNewsWire, Feedly, Reeder, Thunderbird, et tout autre lecteur RSS.',
  feedLatest: 'Derniers articles',
  footerNote: 'Site statique, sans traqueur.',
  navWork: 'Projets',
  navParcours: 'Parcours',
  navContact: 'Contact',
  careerTitle: 'Parcours',
  careerIntro:
    'Quatre ans à écrire du Rails en production — fintech, e-commerce, SaaS — et à transmettre, en parallèle d’une formation à l’école 42. Le fil rouge : comprendre ce qui se passe sous le capot, et de plus en plus, la sécurité applicative.',
  careerExperience: 'Expérience',
  careerEducation: 'Formation',
  toggleTheme: 'Changer de thème',
  heroKicker: 'Portfolio',
  heroIntro:
    '<strong>Je construis des applications web en Rails</strong> et je passe le reste de mon temps sous le capot : C, assembleur, processus Unix, paquets réseau.',
  selectedWork: 'Projets phares',
  selectedNote:
    'Une sélection de projets aboutis, chacun avec sa page et souvent une démo jouable.',
  indexTitle: 'Index',
  indexNote: 'Tous les projets, du produit au bas niveau. Survole une ligne pour un aperçu.',
  consoleTitle: 'Ou au clavier',
  consoleNote:
    'Le même index, en ligne de commande. Tape <kbd>help</kbd>, puis <kbd>open cub3d</kbd>.',
  aboutTitle: 'À propos',
  statement:
    'Développeur Rails au quotidien, formé à l’école 42. <em>J’aime comprendre ce qui se passe sous le capot, et je m’oriente vers</em> la sécurité applicative.',
  writingTitle: 'Écrits',
  writingNote: 'Notes techniques : ce que j’apprends, expliqué simplement.',
  contactTitle: 'Parlons-en',
  contactNote:
    'Une opportunité, une question sur un projet ? Le plus simple : un message sur LinkedIn.',
  backToTop: 'Haut de page',
  viewProject: 'Voir le projet',
  factField: 'Domaine',
  factStatus: 'Statut',
  factStack: 'Stack',
  factSource: 'Source',
  privateRepo: 'Dépôt privé',
  onThisPage: 'Article',
};

const en: Record<keyof typeof fr, string> = {
  langName: 'English',
  siteDescription:
    'Yassin’s lab-portfolio: compilers, systems, low-level networking and application security.',
  navLab: 'Lab',
  navBlog: 'Blog',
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
  feedTitle: 'Subscribe to the feed',
  feedIntro:
    'Every new post appears in the RSS feed. Paste this address into your reader to follow along, no account or email.',
  feedCopy: 'Copy',
  feedCopied: 'Copied',
  feedReaders: 'Works with NetNewsWire, Feedly, Reeder, Thunderbird, and any other RSS reader.',
  feedLatest: 'Latest posts',
  footerNote: 'Static site, no trackers.',
  navWork: 'Work',
  navParcours: 'Career',
  navContact: 'Contact',
  careerTitle: 'Career',
  careerIntro:
    'Four years writing production Rails — fintech, e-commerce, SaaS — and teaching alongside, while studying at École 42. The common thread: understanding what happens under the hood, and increasingly, application security.',
  careerExperience: 'Experience',
  careerEducation: 'Education',
  toggleTheme: 'Toggle theme',
  heroKicker: 'Portfolio',
  heroIntro:
    '<strong>I build web applications with Rails</strong> and spend the rest of my time under the hood: C, assembly, Unix processes, network packets.',
  selectedWork: 'Selected work',
  selectedNote:
    'A selection of finished projects, each with its own page and often a playable demo.',
  indexTitle: 'Index',
  indexNote: 'Every project, from product to low-level. Hover a row for a preview.',
  consoleTitle: 'Or by keyboard',
  consoleNote:
    'The same index, as a command line. Type <kbd>help</kbd>, then <kbd>open cub3d</kbd>.',
  aboutTitle: 'About',
  statement:
    'Rails developer by day, trained at 42. <em>I like understanding what happens under the hood, and I am heading towards</em> application security.',
  writingTitle: 'Writing',
  writingNote: 'Technical notes: what I learn, explained plainly.',
  contactTitle: 'Let’s talk',
  contactNote:
    'An opportunity, a question about a project? The easiest way is a message on LinkedIn.',
  backToTop: 'Back to top',
  viewProject: 'View project',
  factField: 'Field',
  factStatus: 'Status',
  factStack: 'Stack',
  factSource: 'Source',
  privateRepo: 'Private repository',
  onThisPage: 'Article',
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
