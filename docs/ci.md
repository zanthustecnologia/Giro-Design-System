# CI: a conferência automática dos MRs

A CI roda sozinha, no GitLab, as mesmas conferências que você roda na sua máquina: lint, testes e build. Ela roda em cada MR e em cada push na `developer` e na `main`. Não publica nada: só diz se está tudo certo.

No MR, o resultado aparece como ✓ (passou) ou ✗ (falhou). Por enquanto, um ✗ não impede o merge, mas avisa que algo quebrou.

## O que ela confere

São três jobs, que rodam ao mesmo tempo. Cada um é um comando só, e você pode rodar o mesmo comando na sua máquina.

| Job | Comando | O que confere |
| --- | --- | --- |
| `node` | `pnpm ci:node` | Lint, tipos, testes e build do React, dos tokens, do utilities, do MCP e do Hub; os testes dos scripts de lançamento; as respostas da IA do Hub (mínimo de 90% de acertos); e se os arquivos gerados estão no commit |
| `flutter` | `pnpm ci:flutter` | O analyzer e os testes do `flutter_giro` e do Widgetbook, e o build web do Widgetbook |
| `storybook` | `pnpm ci:storybook` | Se o Storybook compila |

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
- **Cache:** os pacotes do pnpm, do Flutter e o resultado do turbo ficam guardados entre pipelines. Se algo estranho acontecer, limpe em **Build → Pipelines → Clear runner caches**.
