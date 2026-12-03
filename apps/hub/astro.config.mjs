import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import docsSites from './integrations/docs-sites.mjs';

export default defineConfig({
  output: 'static',
  site: 'https://giro.design',
  integrations: [
    react(),
    mdx(),
    // O painel do TinaCMS (/admin) não entra no sitemap.
    sitemap({ filter: (page) => !page.includes('/admin') }),
    // Storybook em /storybook e Widgetbook em /widgetbook (ver integrations/docs-sites.mjs).
    docsSites(),
  ],
  markdown: {
    // Código nos dois temas: o CSS do post escolhe a paleta pelo data-theme.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  vite: {
    resolve: {
      // @fluentui/react-icons usa imports sem extensão, que o Node não resolve na
      // renderização no servidor; o Vite precisa empacotá-lo. Fica em resolve (e não em
      // ssr) para valer em todos os ambientes do Astro 6, inclusive o de pré-renderização.
      noExternal: ['@fluentui/react-icons'],
    },
  },
});
