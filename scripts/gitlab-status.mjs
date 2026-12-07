// Mostra no GitLab o resultado da CI, que roda no GitHub Actions (.github/workflows/ci.yml).
//
//   node scripts/gitlab-status.mjs start node flutter storybook
//       No começo da rodada: cada job aparece no commit como "rodando".
//   node scripts/gitlab-status.mjs finish node flutter storybook
//       No fim: o resultado de cada job, lido de RESULTS (o "needs" do GitHub, em JSON).
//       TENTATIVA="1 de 3" diz qual máquina é esta, quando o aviso passa por mais de uma.
//
// O commit no GitLab ganha uma linha "github / <job>" com ✓ ou ✗ e o link da rodada. É uma
// chamada pequena à API do GitLab; nada roda no servidor dele. Sem o secret GITLAB_STATUS_TOKEN
// (num fork, por exemplo), não chama nada.
//
// A rede da Zanthus recusa parte das máquinas do GitHub: numa, todas as tentativas falham; noutra,
// a primeira passa. Por isso o "start" tenta por meio minuto e desiste sem falhar, e o "finish"
// tenta por uns 2 minutos e, se não conseguir, grava gravado=false nas saídas do job: o ci.yml
// passa o aviso para outra máquina. Só a última falha (o job fica ✗, e "Re-run failed jobs"
// tenta mais uma vez, sem repetir a CI).

import { appendFileSync } from 'node:fs';

const { GITLAB_STATUS_TOKEN: token, GITLAB_API, GITLAB_PROJECT, GITHUB_SHA, GITHUB_REF_NAME } = process.env;
const runUrl = `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;

/** O resultado de um job no GitHub (needs.<job>.result) no estado que o GitLab entende. */
const STATES = { success: 'success', failure: 'failed', cancelled: 'canceled', skipped: 'canceled' };

/** Segundos de espera antes de cada tentativa. */
const SHORT = [0, 5, 15];
const PER_MACHINE = [0, 10, 30, 60];

/** Qual máquina é esta e quantas tentam (TENTATIVA="1 de 3"). Sem a variável: a única. */
const [attempt, attempts] = (process.env.TENTATIVA?.match(/(\d+) de (\d+)/)?.slice(1) ?? [1, 1]).map(Number);
/** Grava "gravado" nas saídas do job, que o ci.yml lê para decidir se outra máquina tenta. */
const output = (value) => process.env.GITHUB_OUTPUT && appendFileSync(process.env.GITHUB_OUTPUT, `gravado=${value}\n`);

const [mode, ...jobs] = process.argv.slice(2);
if (!['start', 'finish'].includes(mode) || !jobs.length) {
  console.log('::error::Use: node scripts/gitlab-status.mjs start|finish <jobs...>');
  process.exit(1);
}
if (!token) {
  console.log('Sem o secret GITLAB_STATUS_TOKEN: o resultado não vai para o GitLab.');
  process.exit(0);
}

const results = mode === 'finish' ? JSON.parse(process.env.RESULTS ?? '{}') : {};
const statuses = jobs.map((job) => ({
  job,
  state: mode === 'start' ? 'running' : (STATES[results[job]?.result] ?? 'failed'),
}));
// Rodada cancelada (um push novo chegou): uma tentativa só, para não segurar a rodada nova.
const waits = mode === 'start' ? SHORT : statuses.some(({ state }) => state === 'canceled') ? [0] : PER_MACHINE;

/** O GitLab recusou o pedido (token vencido, sem permissão): tentar de novo não muda nada. */
class Refused extends Error {}

/** Por que a conexão falhou: o código do erro, que o Node às vezes guarda um nível abaixo. */
const reason = (error) => error.cause?.code ?? error.cause?.errors?.[0]?.code ?? error.cause?.message ?? error.message;

/** Grava um status. true: gravado; false: o GitLab não respondeu, tentar de novo. */
async function post({ job, state }) {
  const body = new URLSearchParams({
    state,
    name: `github / ${job}`,
    ref: GITHUB_REF_NAME,
    target_url: runUrl,
    description: state === 'running' ? 'Rodando no GitHub Actions' : 'Log no GitHub Actions',
  });
  let response;
  try {
    response = await fetch(`${GITLAB_API}/projects/${GITLAB_PROJECT}/statuses/${GITHUB_SHA}`, {
      method: 'POST',
      headers: { 'PRIVATE-TOKEN': token },
      body,
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    console.log(`github / ${job}: o GitLab não respondeu (${reason(error)}).`);
    return false;
  }
  if (response.ok) return true;
  const text = (await response.text()).slice(0, 200);
  // O mesmo estado outra vez (num re-run, por exemplo): o GitLab recusa a troca, mas o status já está lá.
  if (response.status === 400 && text.includes('Cannot transition status')) return true;
  // GitLab sobrecarregado: tenta de novo.
  if (response.status >= 500) {
    console.log(`github / ${job}: o GitLab respondeu ${response.status}.`);
    return false;
  }
  throw new Refused(`O GitLab recusou o status de ${job} (${response.status}): ${text}`);
}

/** Tenta gravar todos; a cada rodada, só os que ainda faltam. Devolve os que não foram gravados. */
async function deliver() {
  let pending = statuses;
  for (const wait of waits) {
    if (wait) {
      console.log(`Tentando de novo em ${wait}s.`);
      await new Promise((done) => setTimeout(done, wait * 1000));
    }
    const delivered = await Promise.all(pending.map(post));
    pending = pending.filter((_, index) => !delivered[index]);
    if (!pending.length) break;
  }
  return pending;
}

// Sem process.exit(): no Windows, sair logo depois de um fetch derruba o Node.
try {
  const missing = (await deliver()).map(({ job }) => job).join(', ');
  if (!missing) {
    console.log(`GitLab: ${statuses.map(({ job, state }) => `github / ${job} = ${state}`).join(', ')}.`);
    if (mode === 'finish') output('true');
  } else if (mode === 'start') {
    // O resultado final é do "finish"; o "rodando" pode faltar sem prejuízo.
    console.log(`Sem conexão com o GitLab: o "rodando" de ${missing} não foi gravado.`);
  } else if (attempt < attempts) {
    // Sem anotação de erro: a próxima máquina ainda pode conseguir, e a rodada fica verde.
    console.log(`Esta máquina (${attempt} de ${attempts}) não alcançou o GitLab: a próxima tenta.`);
    output('false');
  } else {
    console.log(`::error::O GitLab não respondeu: falta o resultado de ${missing}. "Re-run failed jobs" tenta de novo, sem repetir a CI.`);
    process.exitCode = 1;
  }
} catch (error) {
  if (!(error instanceof Refused)) throw error;
  // Token recusado: outra máquina teria a mesma resposta, então nenhuma tenta depois desta.
  console.log(`::error::${error.message}`);
  if (mode === 'finish') output('recusado');
  process.exitCode = 1;
}
