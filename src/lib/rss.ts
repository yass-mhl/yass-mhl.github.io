import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';
import { href, t, type Lang } from './i18n';
import { getPosts, slugOf } from './content';

/** Flux RSS d'une langue : /rss.xml (fr) et /en/rss.xml. */
export async function feed(context: APIContext, lang: Lang) {
  const posts = await getPosts(lang);
  return rss({
    title: `${SITE.title} · blog`,
    description: t(lang).blogDescription,
    site: context.site ?? 'http://localhost:4321',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: href(lang, `blog/${slugOf(post)}`),
      categories: post.data.tags,
    })),
    customData: `<language>${lang}</language>`,
  });
}
