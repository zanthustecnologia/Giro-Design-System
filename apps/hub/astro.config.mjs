import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

import aiContext from './integrations/ai-context.mjs';
import docsSites from './integrations/docs-sites.mjs';
import metrics from './integrations/metrics.mjs';
import personaStudio from './integrations/persona-studio.mjs';

export default defineConfig({
  output: 'static',
  site: 'https://giro.zanthusonline.com.br',
  integrations: [
    react(),
    mdx(),
    // O painel do TinaCMS (/admin) não entra no sitemap.
    sitemap({ filter: (page) => !page.includes('/admin') }),
    // Storybook em /storybook e Widgetbook em /widgetbook (ver integrations/docs-sites.mjs).
    docsSites(),
    // Giro para IA: markdown das páginas, giro-completo.md e a conferência de links (ver integrations/ai-context.mjs).
    aiContext(),
    // O estúdio da Chu: só no servidor de desenvolvimento, com GIRO_STUDIO=1 (ver integrations/persona-studio.mjs).
    personaStudio(),
    // As métricas de adoção: página interna, só no servidor de desenvolvimento, com GIRO_METRICS=1 (ver integrations/metrics.mjs).
    metrics(),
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
