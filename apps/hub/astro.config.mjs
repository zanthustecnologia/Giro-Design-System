import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://giro.design',
  integrations: [
    react(),
    mdx(),
    // O painel do TinaCMS (/admin) não entra no sitemap.
    sitemap({ filter: (page) => !page.includes('/admin') }),
  ],
  markdown: {
    // Código nos dois temas: o CSS do post escolhe a paleta pelo data-theme.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
  vite: {
    ssr: {
      // @fluentui/react-icons (dependência do @giro-ds/react) usa imports sem extensão,
      // que o Node não resolve no SSR do modo dev; o Vite precisa empacotá-lo.
      noExternal: ['@fluentui/react-icons'],
    },
  },
});
