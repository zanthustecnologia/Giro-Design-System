import { readFileSync } from 'node:fs';
import process from 'node:process';
import { URL } from 'node:url';

/* Métricas do Giro: cria a rota interna /metricas só no servidor de desenvolvimento, com GIRO_METRICS=1. Ver README.md. */

/** Lê GIRO_METRICS e GIRO_METRICS_DIR do apps/hub/.env.local para o process.env. */
function loadEnvLocal(root) {
  let text = '';
  try {
    text = readFileSync(new URL('.env.local', root), 'utf8');
  } catch {
    return;
  }
  for (const key of ['GIRO_METRICS', 'GIRO_METRICS_DIR']) {
    if (process.env[key]) continue;
    const match = text.match(new RegExp(`^\\s*${key}\\s*=\\s*["']?([^"'\\n]*?)["']?\\s*$`, 'm'));
    if (match) process.env[key] = match[1];
  }
}

export default function metrics() {
  return {
    name: 'giro-metrics',
    hooks: {
      'astro:config:setup': ({ command, config, injectRoute }) => {
        if (command !== 'dev') return;
        loadEnvLocal(config.root);
        if (process.env.GIRO_METRICS !== '1') return;
        injectRoute({
          pattern: '/metricas',
          entrypoint: new URL('./metricas.astro', import.meta.url),
        });
      },
    },
  };
}
