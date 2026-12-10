import { readFileSync } from 'node:fs';
import process from 'node:process';
import { URL } from 'node:url';

/*
 * As métricas do Giro (/metricas): adoção nos projetos, versões, componentes e fugas, a partir
 * dos retratos mensais que o scripts/metrics/collect.mjs grava. É uma página interna: os
 * retratos têm nome de projeto e ficam num repositório privado, fora do monorepo.
 *
 * Por isso ela só existe no servidor de desenvolvimento de quem pediu, como o estúdio da Chu:
 * com GIRO_METRICS=1 no apps/hub/.env.local (fora do Git) ou na variável de ambiente. Sem a
 * variável, a rota nem existe, e o build publicado nunca tem a página. A pasta dos retratos é
 * o GIRO_METRICS_DIR (padrão: ../giro-metricas, ao lado do monorepo).
 */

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
          entrypoint: new URL('../src/internal/metricas.astro', import.meta.url),
        });
      },
    },
  };
}
