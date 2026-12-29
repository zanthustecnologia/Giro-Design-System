import path from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Uma única instância de React (o packages/react tem a sua própria como devDependency).
    dedupe: ['react', 'react-dom'],
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
      '@giro-ds/react': path.resolve(
        __dirname,
        '../../packages/react/src/index.ts'
      ),
      '@': path.resolve(__dirname, '../../packages/react/src'),
      '@components': path.resolve(
        __dirname,
        '../../packages/react/src/components'
      ),
    },
  },
});
