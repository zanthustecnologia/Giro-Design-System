import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

import { CATEGORY_LABELS, getPosts } from '../lib/blog';

/** Feed do blog: só posts publicados, nunca rascunhos. */
export async function GET(context: APIContext) {
  const posts = await getPosts({ drafts: false });
  return rss({
    title: 'Blog do Giro Design System',
    description: 'Novidades, releases e artigos do Giro Design System',
    site: context.site ?? 'https://giro.zanthusonline.com.br',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: [CATEGORY_LABELS[post.data.category].one, ...post.data.tags],
    })),
    customData: '<language>pt-br</language>',
  });
}
