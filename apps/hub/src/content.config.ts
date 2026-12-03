import { glob } from 'astro/loaders';
import { defineCollection, reference, z } from 'astro:content';

/** Categorias fixas do blog. Mantenha igual às opções do campo no TinaCMS (tina/config.ts). */
export const CATEGORIES = ['release', 'guia', 'fundamentos', 'bastidores'] as const;

/** Um arquivo JSON por autor; o nome do arquivo é o id (ex.: time-giro-ds.json). */
const authors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    /** Foto em /public (ex.: /images/autores/nome.jpg). Sem foto, o Avatar mostra as iniciais. */
    avatar: z.string().optional(),
    /** Só quando as iniciais do nome não servem, como num time. */
    initials: z.string().max(2).optional(),
    url: z.string().url().optional(),
  }),
});

/**
 * O Tina grava a referência como caminho (src/content/authors/time-giro-ds.json);
 * o Astro espera o id (time-giro-ds). Aceita os dois.
 */
const toAuthorId = (value: unknown) =>
  typeof value === 'string' ? value.replace(/^.*[\\/]/, '').replace(/\.json$/, '') : value;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      author: z.preprocess(toAuthorId, reference('authors')).default('time-giro-ds'),
      category: z.enum(CATEGORIES),
      tags: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      cover: z.string().optional(),
      coverAlt: z.string().optional(),
      /** Só em releases: versões dos pacotes lançados, congeladas na data do post. */
      versions: z.array(z.object({ package: z.string(), version: z.string() })).optional(),
      /** Só em releases que abrem uma geração (ex.: "Aicher"). */
      generation: z.string().optional(),
    })
    .refine((data) => !data.cover || Boolean(data.coverAlt?.trim()), {
      message: 'Capa sem texto alternativo: preencha coverAlt.',
      path: ['coverAlt'],
    }),
});

export const collections = { authors, blog };
