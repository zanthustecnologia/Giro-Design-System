// Barra o release fora da `main`.
//
// Os pacotes e o site saem da `main`; a `developer` é onde os MRs se juntam. Antes do
// `changeset version`, este script confere que o release parte da `main`, sem mudança
// pendente e igual à `origin/main`. Assim, o que está no npm e no pub.dev é sempre o que
// está na `main`.
//
// Uso: node scripts/ensure-main.mjs   (roda sozinho no início do pnpm changeset:version)
// Escape: GIRO_RELEASE_ANY_BRANCH=1 deixa passar. Use só com a decisão escrita no MR.

import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const RELEASE_BRANCH = 'main';

/** O que impede o release, a partir do estado do Git. Lista vazia: pode seguir. */
export function mainProblems({ branch, dirty, behind, ahead }) {
  const problems = [];
  if (branch !== RELEASE_BRANCH) {
    problems.push(`Você está na branch ${branch || '(nenhuma)'}. O release sai da ${RELEASE_BRANCH}: leve a developer para a ${RELEASE_BRANCH} e rode de lá.`);
  }
  if (dirty) problems.push('Há mudanças sem commit. Faça o commit ou descarte antes do release.');
  // Fora da main, comparar com a origin/main só confunde.
  if (branch !== RELEASE_BRANCH) return problems;
  if (behind > 0) problems.push(`A ${RELEASE_BRANCH} local está ${behind} commit(s) atrás da origin. Rode git pull.`);
  if (ahead > 0) problems.push(`A ${RELEASE_BRANCH} local tem ${ahead} commit(s) que não estão na origin. Faça o push antes do release.`);
  return problems;
}

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function readState() {
  git('fetch', '--quiet', 'origin', RELEASE_BRANCH);
  const branch = git('branch', '--show-current');
  const dirty = git('status', '--porcelain').length > 0;
  const [behind, ahead] = git('rev-list', '--left-right', '--count', `origin/${RELEASE_BRANCH}...HEAD`).split(/\s+/).map(Number);
  return { branch, dirty, behind, ahead };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.env.GIRO_RELEASE_ANY_BRANCH === '1') {
    console.log(`[release] GIRO_RELEASE_ANY_BRANCH=1: a checagem da ${RELEASE_BRANCH} foi pulada.`);
  } else {
    const problems = mainProblems(readState());
    if (problems.length) {
      console.error('[release] O release parou:');
      for (const problem of problems) console.error(`  - ${problem}`);
      process.exit(1);
    }
    console.log(`[release] Na ${RELEASE_BRANCH}, igual à origin e sem mudanças pendentes.`);
  }
}
