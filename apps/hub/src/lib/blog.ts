import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

import type { CATEGORIES } from '../content.config';

export type Post = CollectionEntry<'blog'>;
export type Category = (typeof CATEGORIES)[number];

/** Rótulos das categorias, no singular (card) e no plural (filtro). */
export const CATEGORY_LABELS: Record<Category, { one: string; many: string }> = {
  release: { one: 'Release', many: 'Releases' },
  guia: { one: 'Guia', many: 'Guias' },
  fundamentos: { one: 'Fundamentos', many: 'Fundamentos' },
  bastidores: { one: 'Bastidores', many: 'Bastidores' },
};

/** Posts por página na lista e nas categorias. */
export const PAGE_SIZE = 12;

/**
 * Posts na primeira página do blog, além do destaque. O destaque ocupa duas vagas da grade,
 * então a página fica com as mesmas 12 vagas das outras, que fecham as linhas em 3 e em 2 colunas.
 */
export const FIRST_PAGE_SIZE = PAGE_SIZE - 2;

/**
 * Posts do mais recente para o mais antigo. Rascunhos entram só no ambiente local
 * (pnpm hub), para quem escreve ver o post pronto; o build de produção nunca os inclui.
 */
export async function getPosts({ drafts = import.meta.env.DEV }: { drafts?: boolean } = {}): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => drafts || !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

/** Categorias que têm pelo menos um post, na ordem fixa. */
export function getUsedCategories(posts: Post[]): Category[] {
  const used = new Set(posts.map((p) => p.data.category));
  return (Object.keys(CATEGORY_LABELS) as Category[]).filter((c) => used.has(c));
}

const MARKDOWN_IMAGE = /!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/;
const HTML_IMAGE = /<img\s[^>]*?src=["']([^"']+)["'][^>]*>/i;
const HTML_ALT = /alt=["']([^"']*)["']/i;

/**
 * Capa do card: a capa do frontmatter ou, sem ela, a primeira imagem do texto.
 * Só caminhos públicos (/images/…) ou URLs; imagens relativas ficam de fora.
 */
export function getCover(post: Post): { src: string; alt: string } | null {
  if (post.data.cover) return { src: post.data.cover, alt: post.data.coverAlt ?? '' };

  const body = post.body ?? '';
  const markdown = body.match(MARKDOWN_IMAGE);
  const html = body.match(HTML_IMAGE);
  const first =
    markdown && (!html || (markdown.index ?? 0) < (html.index ?? 0))
      ? { src: markdown[2], alt: markdown[1] }
      : html
        ? { src: html[1], alt: html[0].match(HTML_ALT)?.[1] ?? '' }
        : null;

  return first && /^(\/|https?:\/\/)/.test(first.src) ? first : null;
}

/** Minutos de leitura, a 200 palavras por minuto. */
export function getReadingTime(post: Post): number {
  const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** A data do frontmatter é meia-noite em UTC: formatar em UTC evita mostrar o dia anterior. */
export function formatDate(date: Date, month: 'long' | 'short' = 'long'): string {
  const text = date.toLocaleDateString('pt-BR', { day: '2-digit', month, year: 'numeric', timeZone: 'UTC' });
  return month === 'short' ? text.replace('.', '').replace(/ de /g, ' ') : text;
}

export interface Author {
  name: string;
  initials: string;
  role?: string;
  image?: string;
  url?: string;
}

/** Autor do post, da coleção src/content/authors. Sem foto, o Avatar mostra as iniciais. */
export async function getAuthor(post: Post): Promise<Author> {
  const entry = await getEntry(post.data.author);
  if (!entry) {
    throw new Error(
      `Post "${post.id}": o autor "${post.data.author.id}" não existe. Cadastre em src/content/authors (Autores, no /admin).`,
    );
  }
  const { name, role, avatar, url, initials } = entry.data;
  const words = name.split(/\s+/).filter(Boolean);
  const fromName = words.length > 1 ? words[0][0] + words[words.length - 1][0] : name.slice(0, 2);
  return { name, role, url, image: avatar, initials: (initials ?? fromName).toUpperCase() };
}
