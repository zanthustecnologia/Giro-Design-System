#!/usr/bin/env node
/** Métricas do Giro: pnpm reports <comando>, na raiz do monorepo. Ver README.md. */
import console from 'node:console';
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
