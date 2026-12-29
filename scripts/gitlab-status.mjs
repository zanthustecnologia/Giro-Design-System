// Mostra no GitLab o resultado da CI, que roda no GitHub Actions (.github/workflows/ci.yml).
//
//   node scripts/gitlab-status.mjs node flutter compose storybook
//       O resultado de cada job, lido de RESULTS (o "needs" do GitHub, em JSON).
//
// O commit no GitLab ganha uma linha "github / <job>" com ✓ ou ✗ e o link da rodada. É uma
// chamada pequena à API do GitLab; nada roda no servidor dele. Sem o secret GITLAB_STATUS_TOKEN
// (num fork, por exemplo), não chama nada.
//
// A rede da Zanthus às vezes barra todas as máquinas do GitHub por uns 10 a 15 minutos, logo depois
// de algumas chamadas. Por isso o script chama o GitLab o mínimo: os avisos vão um depois do outro,
// na mesma conexão, e, se o GitLab não responder, espera e tenta de novo, por uns 15 minutos. Se não
// conseguir, só avisa: o envio é opcional, e uma queda da rede não deixa a CI vermelha. Só falha se o
// GitLab recusar o pedido (token vencido, por exemplo), porque aí alguém precisa agir.

const { GITLAB_STATUS_TOKEN: token, GITLAB_API, GITLAB_PROJECT, GITHUB_SHA, GITHUB_REF_NAME } = process.env;
const runUrl = `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;

/** O resultado de um job no GitHub (needs.<job>.result) no estado que o GitLab entende. */
const STATES = { success: 'success', failure: 'failed', cancelled: 'canceled', skipped: 'canceled' };

/** Segundos de espera antes de cada tentativa: uns 15 minutos no total, mais que uma janela barrada. */
const WAITS = [0, 30, 60, 90, 120, 180, 240, 240];

const jobs = process.argv.slice(2);
if (!jobs.length) {
  console.log('::error::Use: node scripts/gitlab-status.mjs <jobs...>');
  process.exit(1);
}
if (!token) {
  console.log('Sem o secret GITLAB_STATUS_TOKEN: o resultado não vai para o GitLab.');
  process.exit(0);
}

const results = JSON.parse(process.env.RESULTS ?? '{}');
const statuses = jobs.map((job) => ({ job, state: STATES[results[job]?.result] ?? 'failed' }));
// Rodada cancelada (um push novo chegou): uma tentativa só, para não segurar a rodada nova.
const waits = statuses.some(({ state }) => state === 'canceled') ? [0] : WAITS;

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
    description: 'Log no GitHub Actions',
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

/**
 * Grava um status por vez (o fetch do Node reaproveita a conexão). Quando um não passa, os
 * seguintes esperam a próxima tentativa: chamar de novo agora só faria mais barulho na rede.
 * Devolve os que não foram gravados.
 */
async function deliver() {
  let pending = statuses;
  for (const wait of waits) {
    if (wait) {
      console.log(`Tentando de novo em ${wait}s.`);
      await new Promise((done) => setTimeout(done, wait * 1000));
    }
    while (pending.length && (await post(pending[0]))) pending = pending.slice(1);
    if (!pending.length) break;
  }
  return pending;
}

// Sem process.exit(): no Windows, sair logo depois de um fetch derruba o Node.
try {
  const missing = (await deliver()).map(({ job }) => job).join(', ');
  if (!missing) {
    console.log(`GitLab: ${statuses.map(({ job, state }) => `github / ${job} = ${state}`).join(', ')}.`);
  } else {
    console.log(`::warning::O GitLab não respondeu: o MR fica sem o resultado de ${missing}. A CI vale igual: veja os jobs nesta página.`);
  }
} catch (error) {
  if (!(error instanceof Refused)) throw error;
  console.log(`::error::${error.message}`);
  process.exitCode = 1;
}
