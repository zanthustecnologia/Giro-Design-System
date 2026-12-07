# CI: a conferência automática dos MRs

A CI roda sozinha, no GitLab, as mesmas conferências que você roda na sua máquina: lint, testes e build. Ela roda em cada MR e em cada push na `developer` e na `main`. Não publica nada: só diz se está tudo certo.

No MR, o resultado aparece como ✓ (passou) ou ✗ (falhou). Por enquanto, um ✗ não impede o merge, mas avisa que algo quebrou.

## Pipeline, job e passo

Três palavras aparecem no GitLab. Uma dentro da outra:

- **Pipeline** é a rodada inteira da CI para um push. É ela que aparece no MR como ✓ ou ✗.
- **Job** é uma tarefa do pipeline. Cada job roda numa máquina limpa, só dele, montada a partir de uma imagem com as ferramentas certas (Node ou Flutter). Ele baixa o código do commit, instala o que precisa, roda um comando e termina. Se o comando termina sem erro, o job fica ✓; se não, ✗.
- **Passo** é cada conferência dentro de um job. O job `flutter`, por exemplo, tem cinco passos: analyzer do pacote, testes do pacote, analyzer do Widgetbook, testes do Widgetbook e build web. Se um passo falha, os passos seguintes daquele job não rodam.

O pipeline só fica ✓ quando todos os jobs ficam ✓.

### Para que servem jobs separados

- **Rodam ao mesmo tempo.** Os três jobs começam juntos, e o pipeline leva o tempo do mais lento, não a soma dos três.
- **Cada um tem só o que precisa.** O job `flutter` roda na imagem do Flutter e não instala as dependências do Node; os jobs `node` e `storybook` rodam na imagem do Node e não precisam do Flutter.
- **Dizem onde está o problema.** Um ✗ no job `flutter` aponta para o Flutter, sem ler o log inteiro.
- **Um não derruba o outro.** Se o `storybook` falha, o `node` e o `flutter` continuam e mostram o resultado deles.

### O que um job faz, do começo ao fim

O job `node`, por exemplo:

1. O GitLab pega uma máquina livre (o *runner*) e abre nela a imagem `node:24.15.0`.
2. Baixa o código do commit do MR.
3. Traz do cache os pacotes e o que o turbo já conferiu no pipeline anterior.
4. Roda `pnpm install`.
5. Roda `pnpm ci:node`, que faz os quatro passos do job.
6. Guarda o Hub compilado por 7 dias, para abrir pelo MR (**View exposed artifact**).
7. Termina como ✓ ou ✗, e a máquina é descartada.

### Exemplos

| Você fez | Job que fica ✗ | Passo que falha |
| --- | --- | --- |
| Mudou o valor de um token e não rodou `pnpm build` | `node` | Arquivos gerados em dia |
| Quebrou um teste do `Button` no React | `node` | Lint, tipos, testes e build |
| Mudou um texto do Hub e a IA passou a errar perguntas | `node` | Respostas da IA do Hub |
| Mudou o `GiroButton` e um teste do Flutter deixou de passar | `flutter` | Testes do flutter_giro |
| Deixou um import sem uso num arquivo Dart | `flutter` | Analyzer (infos também falham) |
| Pôs no `.storybook/main.js` um addon que não está instalado | `storybook` | Build do Storybook |

Nos três primeiros casos, os jobs `flutter` e `storybook` continuam ✓: o problema está só no `node`.

## O que ela confere

São três jobs. Cada um é um comando só, e você pode rodar o mesmo comando na sua máquina.

| Job | Comando | O que confere |
| --- | --- | --- |
| `node` | `pnpm ci:node` | Lint, tipos, testes e build do React, dos tokens, do utilities, do MCP e do Hub; os testes dos scripts de lançamento; as respostas da IA do Hub (mínimo de 90% de acertos); e se os arquivos gerados estão no commit |
| `flutter` | `pnpm ci:flutter` | O analyzer e os testes do `flutter_giro` e do Widgetbook, e o build web do Widgetbook |
| `storybook` | `pnpm ci:storybook` | Se o Storybook compila (antes, constrói os pacotes que ele usa) |

Os passos de cada job estão em [`scripts/ci.mjs`](../scripts/ci.mjs). A configuração do GitLab está em [`.gitlab-ci.yml`](../.gitlab-ci.yml), comentada.

## Ficou vermelha. E agora?

1. No MR, clique no ✗ e depois no job que falhou (`node`, `flutter` ou `storybook`).
2. Vá até o fim do log. A última parte diz qual passo falhou e o comando para repetir só ele, por exemplo:

   ```text
   ✗ Falhou: [1/4] Lint, tipos, testes e build (React, tokens, utilities, MCP e Hub) (212s)
     Para repetir só este passo: pnpm turbo run lint typecheck test build ...
   ```

3. Rode esse comando na sua máquina. O erro é o mesmo; corrija e faça push. A CI roda de novo sozinha.

Se o teste que falhou é do React, a aba **Tests** do MR mostra qual foi, sem precisar ler o log.

### Os casos mais comuns

- **"Arquivos gerados em dia" falhou.** Você mudou um token, um componente do React ou o catálogo do Flutter e não fez commit do que o build gera. Rode `pnpm build` e faça commit dos arquivos que o log lista.
- **"Respostas da IA do Hub" falhou.** Uma mudança fez a IA do Hub errar mais perguntas. Rode `pnpm --filter hub build` e `pnpm --filter hub eval:ai` para ver quais.
- **O job `flutter` falhou e você não mexeu no Flutter.** Uma mudança nos tokens ou no catálogo pode quebrar o Flutter. Se você não tem o Flutter instalado, peça ajuda a quem tem.
- **Falhou sem relação com a sua mudança** (rede, tempo esgotado). Clique em **Retry** no job.

## Ver o resultado sem rodar nada

Cada pipeline guarda por 7 dias o Hub, o Storybook e o Widgetbook compilados. No MR, eles aparecem nos links do pipeline (**View exposed artifact**). Dá para abrir e conferir o que mudou.

## Rodar na sua máquina antes do push

```bash
pnpm ci:node
pnpm ci:storybook
pnpm ci:flutter   # precisa do Flutter instalado
```

Não é obrigatório: a CI roda de qualquer jeito. Mas, numa mudança grande, rodar antes evita um ✗ no MR.

## Para quem cuida da CI

- **Versões:** Node, pnpm e Flutter estão fixos no `.gitlab-ci.yml` (`variables`). Para atualizar, mude ali e confira se o pipeline passa.
- **Um passo novo:** acrescente em `scripts/ci.mjs`, no job certo. O `.gitlab-ci.yml` não muda.
- **Testes do React na CI:** rodam com no máximo 2 processos e 20 s por teste (`packages/react/vitest.config.ts`), porque o runner divide a máquina com os outros jobs. Na sua máquina, o limite continua o padrão (5 s).
- **Cache:** os pacotes do pnpm, do Flutter e o resultado do turbo ficam guardados entre pipelines. Se algo estranho acontecer, limpe em **Build → Pipelines → Clear runner caches**.
