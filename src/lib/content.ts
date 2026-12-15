import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS, href, isLang, type Lang } from './i18n';

export type Experiment = CollectionEntry<'experiments'>;
export type Post = CollectionEntry<'posts'>;
export type Alternates = Partial<Record<Lang, string>>;

/** "fr/b-compiler" → { lang: 'fr', slug: 'b-compiler' }. Échoue au build si le dossier n'est pas une langue. */
export function parseId(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  if (!lang || !isLang(lang) || rest.length === 0) {
    throw new Error(`Contenu mal rangé : "${id}" doit être dans un dossier ${LANGS.join('/')}/`);
  }
  return { lang, slug: rest.join('/') };
}

export const slugOf = (entry: { id: string }) => parseId(entry.id).slug;

export async function getExperiments(lang: Lang): Promise<Experiment[]> {
  const all = await getCollection('experiments', (e) => parseId(e.id).lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Ordre des familles sur l'accueil. */
export const CATEGORIES = ['product', 'security', 'systems', 'graphics'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Expériences d'une langue regroupées par famille, familles vides exclues. */
export async function getExperimentsByCategory(lang: Lang): Promise<[Category, Experiment[]][]> {
  const all = await getExperiments(lang);
  return CATEGORIES.map(
    (c) => [c, all.filter((e) => e.data.category === c)] as [Category, Experiment[]],
  ).filter(([, list]) => list.length > 0);
}

/** Articles d'une langue, du plus récent au plus ancien. Les brouillons ne sortent qu'en dev. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection(
    'posts',
    (p) => parseId(p.id).lang === lang && (import.meta.env.DEV || !p.data.draft),
  );
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Tag → articles, trié par nombre d'articles puis par nom. */
export async function getTags(lang: Lang): Promise<Map<string, Post[]>> {
  const tags = new Map<string, Post[]>();
  for (const post of await getPosts(lang)) {
    for (const tag of post.data.tags) tags.set(tag, [...(tags.get(tag) ?? []), post]);
  }
  return new Map([...tags].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])));
}

/** Estimation simple : ~200 mots par minute. */
export function readingTime(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/**
 * Liens vers les versions traduites d'une page de contenu.
 * Une langue absente n'apparaît pas : le sélecteur de langue renverra alors vers l'accueil.
 */
export async function contentAlternates(
  collection: 'experiments' | 'posts',
  slug: string,
  section: 'lab' | 'blog',
): Promise<Alternates> {
  const entries = await getCollection(collection);
  const alternates: Alternates = {};
  for (const entry of entries) {
    const id = parseId(entry.id);
    if (id.slug === slug) alternates[id.lang] = href(id.lang, `${section}/${slug}`);
  }
  return alternates;
}

/** Alternates d'une page qui existe dans toutes les langues (accueil, blog…). */
export function allAlternates(path = ''): Alternates {
  return Object.fromEntries(LANGS.map((lang) => [lang, href(lang, path)]));
}

/* --- getStaticPaths partagés entre les routes FR et EN --- */

export async function experimentPaths(lang: Lang) {
  return (await getExperiments(lang)).map((entry) => ({
    params: { slug: slugOf(entry) },
    props: { entry },
  }));
}

export async function postPaths(lang: Lang) {
  return (await getPosts(lang)).map((entry) => ({
    params: { slug: slugOf(entry) },
    props: { entry },
  }));
}

export async function tagPaths(lang: Lang) {
  return [...(await getTags(lang))].map(([tag, posts]) => ({
    params: { tag },
    props: { tag, posts },
  }));
}
