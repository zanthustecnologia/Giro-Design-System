import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  output: 'static',
  site: 'https://giro.design',
  integrations: [react()],
  vite: {
    ssr: {
      // @fluentui/react-icons (dependência do @giro-ds/react) usa imports sem extensão,
      // que o Node não resolve no SSR do modo dev; o Vite precisa empacotá-lo.
      noExternal: ['@fluentui/react-icons'],
    },
  },
});
