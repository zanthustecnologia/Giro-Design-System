# CI: a conferência automática dos MRs

A CI roda sozinha as mesmas conferências que você roda na sua máquina: lint, testes e build. Ela roda a cada push, em qualquer branch. Não publica nada: só diz se está tudo certo.

No MR do GitLab, o resultado aparece em quatro linhas, uma por job: `github / node`, `github / flutter`, `github / compose` e `github / storybook`, cada uma com ✓ (passou) ou ✗ (falhou). Por enquanto, um ✗ não impede o merge, mas avisa que algo quebrou.

## Onde ela roda, e por quê

O repositório do GitLab é espelhado no GitHub (`zanthustecnologia/Giro-Design-System`). A CI roda lá, no **GitHub Actions**:

1. Você faz push no GitLab, como sempre.
2. O GitLab espelha o commit no GitHub.
3. O GitHub Actions roda os quatro jobs, cada um numa máquina dele.
4. Quando os quatro terminam, o resultado de cada um volta para o commit no GitLab e aparece no MR, com o link do log. Esse envio é opcional: se a rede não deixar, a CI vale igual, e o resultado fica no GitHub.

Ela não roda no GitLab porque a máquina que executaria os jobs divide os recursos com o próprio servidor do GitLab: com a CI rodando lá, o GitLab ficou lento para todo mundo. No GitHub, o servidor do GitLab só recebe o resultado.

## Pipeline, job e passo

Três palavras aparecem na CI. Uma dentro da outra:

- **Pipeline** é a rodada inteira da CI para um push. No GitHub, ela se chama *workflow run*.
- **Job** é uma tarefa do pipeline. Cada job roda numa máquina limpa, só dele. Ele baixa o código do commit, instala o que precisa, roda um comando e termina. Se o comando termina sem erro, o job fica ✓; se não, ✗.
- **Passo** é cada conferência dentro de um job. O job `flutter`, por exemplo, tem cinco passos: analyzer do pacote, testes do pacote, analyzer do Widgetbook, testes do Widgetbook e build web. Se um passo falha, os passos seguintes daquele job não rodam.

O pipeline só está ✓ quando os quatro jobs estão ✓.

### Para que servem jobs separados

- **Rodam ao mesmo tempo.** Os quatro jobs começam juntos, cada um na sua máquina, e o pipeline leva o tempo do mais lento, não a soma dos quatro.
- **Cada um tem só o que precisa.** O job `flutter` instala o Flutter e não instala as dependências do Node; os jobs `node` e `storybook` não precisam do Flutter, e só o `compose` usa o Java e o SDK do Android.
- **Dizem onde está o problema.** Um ✗ no job `flutter` aponta para o Flutter, sem ler o log inteiro.
- **Um não derruba o outro.** Se o `storybook` falha, os outros três continuam e mostram o resultado deles.

### O que um job faz, do começo ao fim

O job `node`, por exemplo:

1. O GitHub pega uma máquina Linux livre.
2. Baixa o código do commit.
3. Instala o Node 24.15.0 e o pnpm, e traz do cache os pacotes e o que o turbo já conferiu no push anterior.
4. Roda `pnpm install`.
5. Roda `pnpm ci:node`, que faz os quatro passos do job.
6. Guarda o Hub compilado por 7 dias, para baixar.
7. Termina ✓ ou ✗, e a máquina é descartada.

### Exemplos

| Você fez | Job que fica ✗ | Passo que falha |
| --- | --- | --- |
| Mudou o valor de um token e não rodou `pnpm build` | `node` | Arquivos gerados em dia |
| Quebrou um teste do `Button` no React | `node` | Lint, tipos, testes e build |
| Mudou um texto do Hub e a IA passou a errar perguntas | `node` | Respostas da IA do Hub |
| Mudou o `GiroButton` e um teste do Flutter deixou de passar | `flutter` | Testes do flutter_giro |
| Deixou um import sem uso num arquivo Dart | `flutter` | Analyzer (infos também falham) |
| Mudou o `GiroCheckbox` do Compose e deixou uma variável sem uso | `compose` | Compilação do giro_compose, sem avisos |
| Pôs no `.storybook/main.js` um addon que não está instalado | `storybook` | Build do Storybook |

Nos três primeiros casos, os outros jobs continuam ✓: o problema está só no `node`.

### O job do GitLab

No GitHub, a rodada mostra mais um job, **GitLab: resultado**, que não confere nada: espera os quatro terminarem e grava no MR o ✓ ou ✗ de cada um. Por isso as linhas `github / ...` só aparecem no MR quando os quatro terminam, alguns minutos depois do push.

Ele fica separado porque a rede da Zanthus às vezes barra as máquinas do GitHub por uns 10 a 15 minutos. Assim, os jobs que conferem não esperam pelo GitLab, e o **GitLab: resultado** insiste por uns 15 minutos, mais que uma janela barrada. Se mesmo assim não conseguir, ele deixa um aviso na rodada e termina ✓, e o MR fica sem as linhas `github / ...` daquele commit (veja abaixo o que fazer). Assim, uma rodada vermelha no GitHub quer dizer que uma conferência falhou, e não que a rede caiu. A exceção é o GitLab recusar o envio, como com o token vencido: aí ele fica ✗.

## O que ela confere

São quatro jobs. Cada um é um comando só, e você pode rodar o mesmo comando na sua máquina.

| Job | Comando | O que confere |
| --- | --- | --- |
| `node` | `pnpm ci:node` | Lint, tipos, testes e build do React, dos tokens, do utilities, do MCP e do Hub; os testes dos scripts de lançamento; as respostas da IA do Hub (mínimo de 90% de acertos); e se os arquivos gerados estão no commit |
| `flutter` | `pnpm ci:flutter` | O analyzer e os testes do `flutter_giro` e do Widgetbook, e o build web do Widgetbook |
| `compose` | `pnpm ci:compose` | A compilação do `giro_compose` para Android, desktop e web, em que qualquer aviso falha; os testes dele e do showcase; o showcase na web e no Android; e a instalação do pacote num app vazio, com as versões mínimas |
| `storybook` | `pnpm ci:storybook` | Se o Storybook compila (antes, constrói os pacotes que ele usa) |

Os passos de cada job estão em [`scripts/ci.mjs`](../scripts/ci.mjs). A configuração do GitHub Actions está em [`.github/workflows/ci.yml`](../.github/workflows/ci.yml), comentada.

## Ficou vermelha. E agora?

1. No MR, clique na linha com ✗ (`github / node`, por exemplo). O log abre no GitHub.
2. O topo da página, em **Annotations**, já diz qual passo falhou, o comando para repetir só ele e o trecho do erro. No log do passo `pnpm ci:...`, cada passo fica dobrado sob o próprio título: abra o que falhou para ver o erro. O fim do log repete o resumo, por exemplo:

   ```text
   ✗ Falhou: [1/4] Lint, tipos, testes e build (React, tokens, utilities, MCP e Hub) (212s)
     Para repetir só este passo: pnpm turbo run lint typecheck test build ...
   ```

3. Rode esse comando na sua máquina. O erro é o mesmo; corrija e faça push. A CI roda de novo sozinha.

### Os casos mais comuns

- **"Arquivos gerados em dia" falhou.** Você mudou um token, um componente do React ou o catálogo do Flutter e não fez commit do que o build gera. Rode `pnpm build` e faça commit dos arquivos que o log lista.
- **"Respostas da IA do Hub" falhou.** Uma mudança fez a IA do Hub errar mais perguntas. Rode `pnpm --filter hub build` e `pnpm --filter hub eval:ai` para ver quais.
- **O job `flutter` falhou e você não mexeu no Flutter.** Uma mudança nos tokens ou no catálogo pode quebrar o Flutter. Se você não tem o Flutter instalado, peça ajuda a quem tem.
- **O job `compose` falhou e você não mexeu no Compose.** Uma mudança nos tokens muda o Kotlin gerado. Rode `pnpm --filter @giro-ds/tokens build` e faça commit do que ele gerar.
- **Falhou sem relação com a sua mudança** (rede, tempo esgotado). No GitHub, clique em **Re-run failed jobs**, ou faça um push novo. Se o erro está no código, repetir dá o mesmo erro.
- **O MR não mostra nenhuma linha `github / ...` depois de alguns minutos.** Duas causas possíveis:
  - O commit não chegou ao GitHub. No GitLab, em **Settings → Repository → Mirroring repositories**, veja a hora da última atualização do espelho e use **Update now**.
  - O commit chegou, mas o aviso não alcançou o GitLab: na rodada do GitHub, o job **GitLab: resultado** ainda está rodando (espere) ou terminou com o aviso "O GitLab não respondeu". Veja o resultado dos quatro jobs na própria rodada, em [Actions](https://github.com/zanthustecnologia/Giro-Design-System/actions). Para levar o resultado ao MR, repita só esse job, no botão de repetir ao lado do nome dele.

## Ver o resultado sem rodar nada

Cada pipeline guarda por 7 dias o Hub, o Storybook, o Widgetbook e o showcase do Compose compilados, na web e no Android. No log do GitHub, eles estão no fim da página do pipeline, em **Artifacts**: baixe o zip e abra o `index.html`. O showcase precisa de um servidor: na pasta dele, rode `npx serve`.

## Rodar na sua máquina antes do push

```bash
pnpm ci:node
pnpm ci:storybook
pnpm ci:flutter   # precisa do Flutter instalado
pnpm ci:compose   # precisa do JDK 17 e do SDK do Android
```

Não é obrigatório: a CI roda de qualquer jeito. Mas, numa mudança grande, rodar antes evita um ✗ no MR.

## Para quem cuida da CI

- **Versões:** Node, Flutter e Java estão fixos no `.github/workflows/ci.yml` (`env`); o pnpm vem do `packageManager` do `package.json`; o Gradle, o Kotlin, o Compose e o Android, de `packages/compose/gradle`. Para atualizar, mude ali e confira se o pipeline passa.
- **Um passo novo:** acrescente em `scripts/ci.mjs`, no job certo. O `.github/workflows/ci.yml` não muda.
- **O resultado no GitLab:** o job **GitLab: resultado** chama `scripts/gitlab-status.mjs`, que usa o secret `GITLAB_STATUS_TOKEN` do repositório no GitHub (um Project Access Token do GitLab, papel Developer, escopo `api`). Só ele recebe o token: os que conferem rodam código de dependências e não precisam dele. O token expira: renove antes da data, no GitLab, e troque o secret no GitHub. Sem o token, a CI roda igual, mas o resultado não aparece no MR. Com o token vencido, o **GitLab: resultado** fica ✗ com "O GitLab recusou o status", sem insistir. As quedas parecem vir de uma proteção na rede da Zanthus, a confirmar com a infraestrutura. Antes de exigir a CI verde para o merge ("Pipelines must succeed"), isso precisa estar resolvido: sem o resultado no GitLab, MRs bons ficariam travados.
- **Avisos do ESLint:** ficam só no log. O job `node` desliga a conversão deles em anotações, para que o **Annotations** mostre só o que falhou.
- **Nada roda no GitLab.** O repositório não tem `.gitlab-ci.yml`. Se um dia tiver, cada push volta a usar o runner do GitLab.
- **Testes do React na CI:** rodam com no máximo 2 processos e 20 s por teste (`packages/react/vitest.config.ts`), porque a máquina da CI é menor que a de quem desenvolve. Na sua máquina, o limite continua o padrão (5 s).
- **Cache:** os pacotes do pnpm, do Flutter, do Gradle e o resultado do turbo ficam guardados entre pipelines. Se algo estranho acontecer, apague em **Actions → Caches**, no GitHub.
