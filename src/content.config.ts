import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Les fichiers sont rangés par langue : <collection>/<lang>/<slug>.md.
 * L'id d'une entrée vaut donc "fr/b-compiler" ; voir parseId() dans lib/content.ts.
 * Deux fichiers avec le même slug dans fr/ et en/ sont des traductions l'un de l'autre.
 */

const experiments = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/experiments' }),
  schema: z.object({
    title: z.string(),
    /** Numéro de labo affiché sur les cartes, ex. EXP-001. */
    code: z.string().regex(/^EXP-\d{3}$/, 'format attendu : EXP-001'),
    summary: z.string().max(200),
    status: z.enum(['stable', 'wip', 'archived']),
    stack: z.array(z.string()).min(1),
    repo: z.url().optional(),
    /** Famille : regroupe les projets en sections sur l'accueil (ordre dans lib/content.ts). */
    category: z.enum(['product', 'security', 'systems', 'graphics']),
    /**
     * Type de démo prévu ; "none" masque l'emplacement de démo.
     * wasm = programme C compilé en WebAssembly, quine = miroir source/sortie,
     * cast = session terminal rejouée, browser = démo JS dans la page.
     */
    demo: z.enum(['none', 'wasm', 'quine', 'cast', 'browser']).default('none'),
    /** Capture affichée sur la carte et en tête de page, à la place de l'extrait terminal. */
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    /** Ordre d'affichage sur l'accueil (croissant). */
    order: z.number().int(),
    /** Carte mise en avant (pleine largeur) sur l'accueil. */
    featured: z.boolean().default(false),
    /**
     * Extrait affiché dans une mini-fenêtre terminal, sur la carte et en tête de page.
     * Texte brut multi-ligne (YAML "|"). Idéalement un vrai extrait du projet.
     */
    teaser: z.string().optional(),
    /** Image de partage spécifique, chemin dans public/ (ex. og/b.png). */
    og: z.string().optional(),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Tags en minuscules, sans espace : ils servent d'URL (/blog/tags/<tag>). */
    tags: z
      .array(z.string().regex(/^[a-z0-9-]+$/, 'tag : minuscules, chiffres, tirets'))
      .default([]),
    /** Un brouillon est visible en dev mais exclu du build de production. */
    draft: z.boolean().default(false),
    og: z.string().optional(),
  }),
});

export const collections = { experiments, posts };
