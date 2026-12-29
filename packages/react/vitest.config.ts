import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: true,
    exclude: ['**/node_modules/**', '**/dist/**', '**/.deprecated/**'],
    // Na CI, o resultado também vai para reports/junit.xml: o GitLab mostra os testes no MR.
    reporters: process.env.CI ? ['default', 'junit'] : ['default'],
    outputFile: { junit: 'reports/junit.xml' },
    // Na CI, a máquina é menor que a de quem desenvolve: menos processos de teste ao mesmo tempo e
    // mais tempo por teste. Sem isso, um teste pode esgotar o tempo esperando a máquina, não por erro.
    ...(process.env.CI ? { maxWorkers: 2, minWorkers: 1, testTimeout: 20_000 } : {}),
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 70,
        statements: 80,
      },
      exclude: [
        // Build e dependências
        'node_modules/',
        'dist/',
        '**/.deprecated/**',
        
        // Arquivos de teste
        '**/__tests__/**',
        '**/*.test.ts',
        '**/*.test.tsx',
        '**/*.spec.ts',
        '**/*.spec.tsx',
        '**/vitest.setup.ts',
        
        // Arquivos de tipo e definição
        '**/*.d.ts',
        '**/*.types.ts',
        
        // Configurações
        '**/*.config.*',
        
        // Barrel files (index.ts que só exportam)
        '**/index.ts',
        
        // Mocks e dados de teste
        '**/mockData.ts',
        '**/__mocks__/**',
        
        // Storybook
        '**/*.stories.ts',
        '**/*.stories.tsx',
        
        // Arquivos de configuração específicos
        '**/i18n.ts',
        '**/tokens.js',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
