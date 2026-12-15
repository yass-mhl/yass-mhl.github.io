// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/*
 * SITE_URL et BASE_PATH sont fournis par la CI (actions/configure-pages) :
 *   - dépôt "<user>.github.io" ou domaine perso → base "/"
 *   - dépôt "portfolio-labo"                   → base "/portfolio-labo"
 * Rien n'est donc codé en dur ; en local on retombe sur localhost.
 */
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-GB' } },
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'vitesse-black' },
  },
});
