#!/usr/bin/env node
/**
 * Relatório de métricas do Giro: `pnpm reports <comando>`, na raiz do monorepo.
 *
 *   pnpm reports generate   coleta o retrato da semana nos projetos do GitLab (collect.mjs)
 *   pnpm reports check      confere o último retrato por outro caminho: cobertura e exatidão (check.mjs)
 *
 * O token do GitLab (read_api) fica no .env.local da raiz, fora do Git: GITLAB_TOKEN=...
 * Para ver o relatório: GIRO_METRICS=1 no apps/hub/.env.local, `pnpm hub` e /metricas.
 */
import process from 'node:process';

import { check } from './check.mjs';
import { main } from './collect.mjs';

const COMMANDS = {
  generate: { run: main, help: 'coleta o retrato da semana nos projetos do GitLab e atualiza o relatório' },
  check: { run: check, help: 'confere o último retrato: se algum projeto com o Giro ficou de fora e se os números batem com o código' },
};

const [command] = process.argv.slice(2);

if (!command || !COMMANDS[command]) {
  if (command) console.error(`Comando desconhecido: ${command}\n`);
  console.log('Uso: pnpm reports <comando>\n');
  for (const [name, { help }] of Object.entries(COMMANDS)) console.log(`  ${name.padEnd(10)} ${help}`);
  process.exit(command ? 1 : 0);
}

COMMANDS[command].run().catch((error) => {
  console.error(`\n${error.message}`);
  process.exit(1);
});
