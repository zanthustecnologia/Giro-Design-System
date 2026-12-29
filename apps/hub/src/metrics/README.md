# Métricas do Giro

Uma página interna do Hub (`/metricas`) que mostra onde o Giro é usado nos projetos do GitLab: em que versão, quais componentes e onde outra biblioteca de UI faz o papel dele. O período é um intervalo de datas (os atalhos "Últimos 30 dias", com que a página sempre abre, "Últimos 3 meses" e "Este ano", ou dois dias no calendário do Giro), e os filtros recortam por pacote e componente (o detalhe de um projeto abre clicando nele, na tabela). Os números do topo mostram o fim do período e a variação desde o começo dele; a evolução mostra um ponto por semana, mês ou ano dentro do período. Embaixo, a saúde do Giro, tirada do próprio monorepo (catálogo, tokens de componente e changelog).

Tudo das métricas está nesta pasta: a página, a coleta, a conferência e esta documentação.

## Por que é interna

Os dados têm nome de projeto, e o monorepo tem um espelho público no GitHub. Por isso:

- **A página** só existe no servidor de desenvolvimento de quem a liga. Sem `GIRO_METRICS=1`, a rota nem existe, e o build publicado nunca tem a página.
- **Os dados** ficam fora do monorepo, num repositório privado e sem espelho no GitLab (`felipe.joaquim/giro-metricas`), clonado ao lado do monorepo, na pasta `giro-metricas`. Não configure espelho nesse repositório.
- **O endereço do GitLab e o token** ficam no `.env.local` da raiz, fora do Git, e não no código.

## Uma vez só

1. Clone o repositório dos dados ao lado do monorepo, para ficar em `../giro-metricas`.
2. Crie no GitLab um token pessoal com o escopo `read_api`.
3. No `.env.local` da raiz do monorepo, ponha:
   ```
   GITLAB_URL=<endereço do GitLab da empresa>
   GITLAB_TOKEN=<token>
   GIRO_METRICS_PUSH=1
   ```
4. No `apps/hub/.env.local`, ponha `GIRO_METRICS=1`.

## Comandos

Na raiz do monorepo:

| Comando | O que faz |
| --- | --- |
| `pnpm reports generate` | Tira o retrato da semana e, com `GIRO_METRICS_PUSH=1`, faz o commit e o push dele no repositório dos dados. Leva uns 3 minutos. |
| `pnpm reports check` | Confere o último retrato por outro caminho e diz se algum projeto que usa o Giro ficou de fora ou se algum número não bate com o código. Leva uns 8 minutos. |
| `pnpm hub` | Abre o Hub; a página fica em <http://localhost:4321/metricas>. Depois de um retrato novo, basta recarregar. |

Os dois comandos de relatório só leem: não mudam nada no GitLab.

## Toda semana, sozinho

O retrato roda pelo Agendador de Tarefas do Windows, toda segunda às 9h, na máquina de quem cuida das métricas. Se o computador estiver desligado na hora, roda assim que ligar. O log fica em `%LOCALAPPDATA%\giro-metricas.log`.

Não roda na CI de propósito: o espelho do GitHub é público, e o log de um workflow também seria.

Para criar a tarefa, no PowerShell, na raiz do monorepo (com o `.env.local` da raiz já pronto):

```powershell
$node = (Get-Command node).Source
$log = Join-Path $env:LOCALAPPDATA 'giro-metricas.log'
$arg = "/c `"`"$node`" apps\hub\src\metrics\scripts\reports.mjs generate >> `"$log`" 2>&1`""
$action = New-ScheduledTaskAction -Execute 'cmd.exe' -Argument $arg -WorkingDirectory (Get-Location)
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday -At 9am
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RunOnlyIfNetworkAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 1)
Register-ScheduledTask -TaskName 'Giro - retrato semanal das métricas' -Action $action -Trigger $trigger -Settings $settings
```

Para rodar na hora: `Start-ScheduledTask -TaskName 'Giro - retrato semanal das métricas'`.

## Como a coleta funciona (`generate`)

1. Lista os projetos ativos do grupo `web`, com os subgrupos. Pula os repositórios do próprio design system e os projetos vazios.
2. Em cada projeto, uma busca rápida por `@giro-ds` diz se ele usa o Giro. Ela olha a branch padrão; se a padrão não tem o Giro e uma branch de integração (`developer`, `develop`, `staging`, `main`…) é mais nova, olha essa. Há projeto com a `master` parada e o código na `developer`.
3. Nos que usam, busca por tipo de arquivo: o `package.json`, os `.tsx`, `.ts`, `.jsx`, `.js`, `.mjs` e `.vue` e a configuração do MCP. Ela é separada porque a busca do GitLab devolve no máximo 100 resultados por consulta, e um lockfile sozinho enche esse limite. As consultas vão sem aspas: com aspas, a busca do GitLab não acha nada.
4. Lê os `package.json` (pacotes do Giro, faixas e outras bibliotecas de UI), os lockfiles (versão instalada) e os `import` do `@giro-ds/react` (componentes, sem os tipos). Cada nome importado conta pelo componente de onde vem no pacote, lido do `packages/react/src/components/index.ts`: `useToast`, `ToastProvider` e `ToastContainer` são o Toast, os `G_` são o próprio componente, os helpers do tanstack são a TableV2, e os hooks ficam de fora. Um arquivo conta uma vez por componente. A página liga a pasta ao catálogo do Hub pelo Storybook (`TableV2` → Table) e marca em "Sem uso" o componente que só outro usa por dentro (o Calendar, no DatePicker).
5. Pega no npm a última versão de cada pacote e os downloads diários do último ano.
6. Grava `AAAA-Www.json` (semana ISO, por exemplo `2026-W50.json`) na pasta dos dados. Gerar de novo na mesma semana substitui o retrato dela.

O período escolhido não tem coleta própria: os números do topo são o último retrato até o fim dele, comparados com o retrato do começo (ou com o primeiro retrato, se o período começa antes da coleta), porque o retrato é um estado (quem usa, em que versão), não uma soma. Na evolução, cada semana, mês ou ano usa o último retrato dele. Os downloads, sim, se somam dia a dia.

Período sem retrato (uma semana em que ninguém rodou o `generate`) repete o último retrato anterior, para o gráfico não ficar com buraco. A página avisa ("sem retrato, repete o anterior"), e o número se corrige no próximo `generate`. Não há reconstrução pelo histórico: a métrica é quantos projetos usam o Giro em cada semana, contada a cada coleta.

## Como a conferência funciona (`check`)

1. **Cobertura:** nos projetos que ficaram fora do retrato, procura o Giro na branch padrão e em todas as branches com commit no último ano. Um projeto com o Giro no `package.json` ou em `import` é um erro. Menção só em documentação aparece como aviso.
2. **Exatidão:** clona cada projeto do retrato (só o último commit da branch lida, numa pasta temporária que é apagada no fim) e recalcula com `git grep`, sem a busca do GitLab: pacotes, faixas, versões instaladas, outras bibliotecas de UI e quantos arquivos usam cada componente. Se o projeto mudou depois do retrato, avisa para gerar de novo em vez de acusar diferença.

Sai com código 1 se achar problema. O token vai para o Git pelo ambiente, nunca pela linha de comando.

## O que fica de fora

- Projetos de outros grupos do GitLab, por enquanto só o `web`.
- Projetos que a conta do token não enxerga.
- Um projeto com o Giro só numa branch de feature (o `check` avisa se isso acontecer).
- O Flutter (`flutter_giro`), por enquanto.
- Os nomes antigos do pacote (`@zanthus/*`).
- Os downloads contam CI e `npx`: servem como tendência, não como número de pessoas.

## Variáveis

No ambiente ou no `.env.local` da raiz (as do Hub, no `apps/hub/.env.local`):

| Variável | Onde | Para quê |
| --- | --- | --- |
| `GITLAB_URL` | raiz | Obrigatória. O endereço do GitLab. |
| `GITLAB_TOKEN` | raiz | Obrigatória. Token pessoal com `read_api`. |
| `GIRO_METRICS_PUSH` | raiz | `1` faz o commit e o push do retrato depois de gravar. |
| `GIRO_METRICS_GROUP` | raiz | O grupo varrido. Padrão: `web`. |
| `GIRO_METRICS_SKIP` | raiz | Projetos ignorados, separados por vírgula. Padrão: os repositórios do design system. |
| `GIRO_METRICS_DIR` | raiz e Hub | A pasta dos dados. Padrão: `../giro-metricas`, ao lado do monorepo. |
| `GIRO_METRICS` | Hub | `1` liga a página `/metricas`. |

## Arquivos

| Arquivo | Papel |
| --- | --- |
| `integration.mjs` | Integração do Astro: cria a rota `/metricas` só no servidor de desenvolvimento, com `GIRO_METRICS=1`. Registrada no `astro.config.mjs`. |
| `metricas.astro` | A página: lê os retratos e os números de saúde do monorepo e monta o painel. |
| `data.ts` | Lê os retratos da pasta dos dados, a cada visita. |
| `metrics.ts` | O formato do retrato e as contas da página (períodos, atrasos, somas). Roda no navegador. |
| `MetricsDashboard.tsx` | O painel, com os componentes do Giro. |
| `metrics.css` | Os estilos do painel, só com tokens semânticos. |
| `scripts/reports.mjs` | A entrada do `pnpm reports <comando>`. |
| `scripts/collect.mjs` | A coleta (`generate`). |
| `scripts/check.mjs` | A conferência (`check`). |
| `scripts/collect.test.mjs` | Testes da coleta: `node --test apps/hub/src/metrics/scripts/collect.test.mjs`. |
