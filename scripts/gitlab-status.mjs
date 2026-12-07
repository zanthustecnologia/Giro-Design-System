// Mostra no GitLab o resultado da CI, que roda no GitHub Actions (.github/workflows/ci.yml).
//
//   node scripts/gitlab-status.mjs start node flutter storybook
//       No começo da rodada: cada job aparece no commit como "rodando".
//   node scripts/gitlab-status.mjs finish node flutter storybook
//       No fim: o resultado de cada job, lido de RESULTS (o "needs" do GitHub, em JSON).
//
// O commit no GitLab ganha uma linha "github / <job>" com ✓ ou ✗ e o link da rodada. É uma
// chamada pequena à API do GitLab; nada roda no servidor dele. Sem o secret GITLAB_STATUS_TOKEN
// (num fork, por exemplo), não chama nada.
//
// A conexão do GitHub até o GitLab às vezes fica fora por alguns minutos. Por isso o "start"
// tenta por meio minuto e desiste sem falhar, e o "finish" insiste por uns 10 minutos. Se nem
// assim conseguir, o "finish" falha: o job fica ✗ no GitHub, e "Re-run failed jobs" tenta de
// novo, noutra máquina, sem repetir a CI.

const { GITLAB_STATUS_TOKEN: token, GITLAB_API, GITLAB_PROJECT, GITHUB_SHA, GITHUB_REF_NAME } = process.env;
const runUrl = `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;

/** O resultado de um job no GitHub (needs.<job>.result) no estado que o GitLab entende. */
const STATES = { success: 'success', failure: 'failed', cancelled: 'canceled', skipped: 'canceled' };

/** Segundos de espera antes de cada tentativa. */
const SHORT = [0, 5, 15];
const LONG = [0, 15, 30, 60, 120, 180, 240];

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
const waits = mode === 'start' ? SHORT : statuses.some(({ state }) => state === 'canceled') ? [0] : LONG;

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
  } else if (mode === 'start') {
    // O resultado final é do "finish"; o "rodando" pode faltar sem prejuízo.
    console.log(`Sem conexão com o GitLab: o "rodando" de ${missing} não foi gravado.`);
  } else {
    console.log(`::error::O GitLab não respondeu: falta o resultado de ${missing}. "Re-run failed jobs" tenta de novo, sem repetir a CI.`);
    process.exitCode = 1;
  }
} catch (error) {
  if (!(error instanceof Refused)) throw error;
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
}
