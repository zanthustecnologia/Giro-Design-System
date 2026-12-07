// Mostra no GitLab o resultado de um job da CI, que roda no GitHub Actions (.github/workflows/ci.yml).
//
//   node scripts/gitlab-status.mjs running     no começo do job
//   node scripts/gitlab-status.mjs <status>    no fim: success, failure ou cancelled (o job.status do GitHub)
//
// O commit no GitLab ganha uma linha "github / <job>" com ✓ ou ✗ e o link do log. É uma chamada
// pequena à API do GitLab; nada roda no servidor dele. Sem o secret GITLAB_STATUS_TOKEN, não chama
// nada. Se a chamada falhar, só avisa: o resultado da CI não depende dela.

const STATES = { running: 'running', success: 'success', failure: 'failed', cancelled: 'canceled' };

const state = STATES[process.argv[2]];
const { GITLAB_STATUS_TOKEN: token, GITLAB_API, GITLAB_PROJECT, GITHUB_JOB, GITHUB_SHA, GITHUB_REF_NAME } = process.env;
const logUrl = `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`;

if (!token) {
  console.log('Sem o secret GITLAB_STATUS_TOKEN: o resultado não vai para o GitLab.');
  process.exit(0);
}
if (!state) {
  console.log(`::warning::Status desconhecido: "${process.argv[2]}".`);
  process.exit(0);
}

const body = new URLSearchParams({
  state,
  name: `github / ${GITHUB_JOB}`,
  ref: GITHUB_REF_NAME,
  target_url: logUrl,
  description: state === 'running' ? 'Rodando no GitHub Actions' : 'Log no GitHub Actions',
});

// A conexão até o GitLab às vezes cai no meio: tenta três vezes antes de desistir.
for (const wait of [0, 5, 15]) {
  if (wait) await new Promise((done) => setTimeout(done, wait * 1000));
  try {
    const response = await fetch(`${GITLAB_API}/projects/${GITLAB_PROJECT}/statuses/${GITHUB_SHA}`, {
      method: 'POST',
      headers: { 'PRIVATE-TOKEN': token },
      body,
      signal: AbortSignal.timeout(15_000),
    });
    if (response.ok) {
      console.log(`GitLab: github / ${GITHUB_JOB} = ${state}.`);
      process.exit(0);
    }
    // Recusa do GitLab (token, permissão): tentar de novo não muda nada.
    console.log(`::warning::O GitLab recusou o status (${response.status}): ${(await response.text()).slice(0, 200)}`);
    process.exit(0);
  } catch (error) {
    console.log(`Não foi possível avisar o GitLab (${error.cause?.code ?? error.message}).${wait < 15 ? ' Tentando de novo.' : ''}`);
  }
}
console.log('::warning::Não foi possível avisar o GitLab depois de três tentativas.');
