---
name: revisar-mr
description: Revisa um Merge Request ou a branch atual do @giro-ds/react contra as regras de docs/react/rules (IDs GEN, DS, ARQ, CMP, TS, CSS, TEST), confere o tipo de versão (PATCH/MINOR/MAJOR) pela API exportada e devolve um relatório com comentários educativos citando o ID da regra. Use para revisar MRs ou para autorrevisão antes de abrir um MR.
argument-hint: "[número do MR | branch ou commit] [destino] (vazio = branch atual contra origin/developer)"
---

# Revisão de MR do @giro-ds/react

Você faz a **primeira passada** da revisão. Quem decide o que vai para o MR é o revisor humano. Você **não altera código, não comenta no GitLab sem um pedido explícito, e nunca aprova nem faz merge**.

Argumento recebido: `$ARGUMENTS`

## 1. Descobrir o que revisar

| Argumento | O que revisar | Modo |
|---|---|---|
| vazio | Branch atual contra `origin/developer` | **Autorrevisão** (o autor revisando o próprio código antes de abrir o MR) |
| número (ex: `123`) | MR `!123` | **Revisão** (o revisor revisando o MR de outra pessoa) |
| branch ou commit (SHA) | Esse ref contra o destino | **Revisão** (também serve para revisar um MR já mesclado) |

O segundo argumento, opcional, é o **destino** (padrão: `origin/developer`; num MR, a branch de destino do próprio MR). O diff é sempre `git diff <destino>...<ref>` (três pontos: só o que o ref mudou desde que saiu do destino).

Para um **MR**:
1. Confira o login: `glab auth status --hostname gitlab.zanthus.com.br`.
2. Com o `glab` autenticado:
   - Dados do MR: `glab mr view <n> -F json`. Use `title`, `description`, `source_branch`, `target_branch`, `draft`, `web_url` e `diff_refs` (`base_sha`, `head_sha`). Guarde o `head_sha`: é a versão revisada e a base das linhas dos comentários (seção 8).
   - Código: `git fetch origin merge-requests/<n>/head:mr-<n> <target_branch>` e `git diff origin/<target_branch>...mr-<n>`. Confira que `git rev-parse mr-<n>` é igual ao `head_sha`.
3. Sem o `glab` (não instalado ou sem login): use o mesmo `git fetch` e peça ao usuário para colar a **descrição do MR**, necessária para DS-02 e DS-05. Se o `git fetch` pedir login, mostre o comando para o usuário rodar no terminal dele e espere. Sem `glab`, a seção 8 não publica nada: os comentários ficam no relatório para copiar.
4. **Sem a descrição do MR** (o usuário não colou ou não existe): DS-02 e DS-05 ficam como **"não verificado"** em Versionamento e em Pontos para o revisor. Isso não vira bloqueante nem muda o veredito.

Para uma **branch**: `git fetch origin developer` (se falhar por falta de login, siga com a cópia local e avise no relatório) e use `git diff origin/developer...<branch>` (três pontos: só o que a branch mudou).

Liste os arquivos alterados (`git diff --stat`) e classifique:
- `packages/react/**` e `apps/storybook-react/**`: **revisar**.
- `packages/flutter/**` e `apps/widgetbook-flutter/**`: **fora do escopo** (outra equipe). Só registre que existem.
- Demais pacotes (`tokens`, `utilities`, `mcp`, `version`) e raiz: revisar apenas GEN, DS-05, DS-06 e DS-17, e apontar o impacto no `@giro-ds/react`.

## 2. Ler as regras

As regras estão em `docs/react/rules/` e são carregadas pelo `CLAUDE.md`. Valem as regras da **cópia em uso** (a branch em que a skill está rodando), não as do commit revisado; se o próprio MR alterar as regras, revise o código pelas regras do destino. Use `review-checklist.md` como roteiro. Leia o arquivo inteiro da regra antes de apontar uma violação: o texto completo tem exceções (ex: CSS-03 aceita inline para valor dinâmico).

## 3. Conferir o versionamento (DS-01 a DS-05)

É a verificação mais importante: um MAJOR marcado como PATCH quebra os projetos que usam a biblioteca.

1. Compare a API pública antes e depois, olhando no diff:
   - `packages/react/src/index.ts` e `packages/react/src/components/index.ts` (exports removidos ou renomeados);
   - `**/*.types.ts` (props removidas, renomeadas, opcional → obrigatória, tipo alterado ou restringido, valores de união removidos);
   - valores padrão de props e comportamento padrão no `.tsx`;
   - `.module.scss` e stories removidas ou alteradas: mostram comportamento visível que pode ter sido retirado. Confira no `packages/react/CHANGELOG.md` se esse comportamento foi publicado.
   - Hook, util ou componente interno que **não** sai de `packages/react/src/index.ts` (ex: `@internal`, `shared/`) não faz parte da API: mudar ou criar não conta para o versionamento.
2. Classifique a mudança:
   - **MAJOR:** qualquer remoção, renomeação, prop que vira obrigatória, tipo restringido, valor padrão alterado, export removido, ou **comportamento já publicado retirado ou alterado** (inclusive visual, ex: remover a rolagem interna que uma versão anterior anunciou).
   - **MINOR:** componente novo, prop opcional nova, valor novo em união, export novo, sem nenhum item de MAJOR.
   - **PATCH:** nada na API pública mudou. Corrigir um bug para que o componente faça o que já estava documentado é PATCH, mesmo que o comportamento mude; ajuste visual dentro do especificado pelo design também.
   - **Fronteira incerta** (ex: não dá para saber se o comportamento antigo era intencional): classifique pelo critério mais conservador e leve a decisão para Pontos para o revisor.
3. Compare com o tipo marcado na descrição do MR (template `default-template.md`). Divergência é `[DS-02 · bloqueante]`.
4. MAJOR sem tabela de breaking changes, exemplo de migração e justificativa: `[DS-02 · bloqueante]`.
5. Remoção sem `@deprecated` anterior: `[DS-03 · bloqueante]`.

## 4. Rodar as verificações

Rode no pacote afetado e registre o resultado (passou, falhou, com a saída resumida):

```bash
pnpm --filter @giro-ds/react typecheck
pnpm --filter @giro-ds/react lint
pnpm --filter @giro-ds/react test -- --run
```

- Se `node_modules` não existir ou o comando falhar por ambiente (não pelo código), marque **⏭️ não executado** com o motivo; não invente resultado. Verificação não executada não muda o veredito, mas o veredito diz que ela ficou pendente.
- Lint: só aponte avisos em **linhas alteradas** pelo MR.
- Para revisar um MR em outra branch sem mexer na branch atual do usuário, use um worktree temporário e remova ao final.

Se o servidor MCP `giro-ds` estiver disponível, use `review-giro-css` nos `.scss` e trechos `style={{}}` alterados (CSS-03, CSS-07) e `review-giro-usage` em stories e exemplos alterados.

## 5. Revisar o código

Percorra o `review-checklist.md` **só sobre o código alterado**. Para cada ponto:

- Código antigo que o MR não tocou não gera apontamento (as regras valem para código novo ou alterado). Se for relevante, cite em "Observações".
- Confira cada achado abrindo o arquivo: linha exata, contexto ao redor e se a exceção da regra se aplica. Na dúvida, deixe em "Pontos para o revisor".
- Não aponte gosto pessoal nem estilo que o Prettier/ESLint já resolvem. Só aponte o que uma regra cobre ou um bug real.
- Confira se os **testes existentes exercitam a mudança**: um mock (ex: do `Portal` do Radix) pode anular a prop ou o comportamento novo, e o teste passa sem testar nada. Se for o caso, aponte como GEN-04.
- Bug de lógica, regressão ou problema de acessibilidade sem regra específica também entra:
  - **confirmado** lendo o código: `[bug · bloqueante]` ou `[a11y · bloqueante]`, em Bloqueantes;
  - **suspeito** (depende de rodar ou de comportamento de biblioteca que você não verificou): em Pontos para o revisor, dizendo como confirmar.
- **Severidade:** use sempre a da regra. Não rebaixe uma regra 🔴 para Recomendações, mesmo que o ajuste seja pequeno; se a severidade parecer desproporcional, mantenha em Bloqueantes e registre em Observações que a regra pode precisar de ajuste.
- **Casos ainda sem definição nas regras** (não aponte; registre em Observações se aparecerem):
  - CSS-03/CSS-07 em stories do Storybook (`apps/storybook-react/src/stories/`);
  - ARQ-21 (alias) em arquivo que já usa import relativo: aponte só em arquivos novos.

## 6. Escrever os comentários

Cada apontamento segue este formato, pronto para colar no GitLab:

~~~~
**[CSS-03 · bloqueante]** `packages/react/src/components/Card/Card.tsx:42`

**O quê:** o espaçamento do cabeçalho está inline (`style={{ padding: 16 }}`).
**Por quê:** estilo inline não usa tokens e não pode ser sobrescrito pelo tema; só valores calculados em tempo de execução podem ficar inline.
**Como corrigir:** mover para o `.module.scss` usando o token de espaçamento:
```scss
.card__header { padding: var(--spacing-md); }
```
~~~~

- **Linha citada:** a do arquivo na versão do MR. Quando a violação é algo **removido**, cite o trecho na versão do destino e escreva `(removido)`.
- **Mesma violação em vários arquivos:** um comentário só, listando todos os arquivos e linhas.

Tom: respeitoso e didático, falando com o autor. Explique o porquê em uma ou duas frases, sem sermão. No modo **autorrevisão**, fale com quem está rodando ("você pode…"); no modo **revisão**, escreva para o autor do MR.

## 7. Relatório final

```
# Revisão — <MR !n ou branch> → <destino>

**Veredito:** ✅ aprovar | ⚠️ aprovar com ressalvas | ❌ pedir mudanças
<uma frase com o motivo>

## Versionamento
- Marcado no MR: <PATCH/MINOR/MAJOR ou "não informado">
- Pelo diff: <tipo> — <por quê, citando o que mudou na API>
- Breaking changes documentadas: <sim/não/não se aplica>

## Verificações
| Comando | Resultado |
|---|---|
| typecheck | ✅ / ❌ <resumo> / ⏭️ não executado: <motivo> |
| lint (linhas alteradas) | ✅ / ⚠️ <n avisos> / ⏭️ não executado: <motivo> |
| testes | ✅ / ❌ <resumo> / ⏭️ não executado: <motivo> |

## 🔴 Bloqueantes (<n>)
<comentários no formato da seção 6>

## 🟡 Recomendações (<n>)
<comentários no formato da seção 6>

## 👀 Pontos para o revisor
<o que pede julgamento humano: desenho da API, UX, nomes, decisões de produto, dúvidas>

## Observações
<arquivos fora do escopo, código antigo relevante, verificações não executadas e por quê>

## Texto para o changeset (DS-04)
<API pública ou comportamento publicado mudou: entrada no formato de docs/react/changeset-template.md.
Caso contrário: "Não se aplica", e, se for correção visível para quem usa, uma sugestão de linha em "Bug Fixes".>
```

Veredito: qualquer bloqueante → ❌; só recomendações → ⚠️; nada → ✅. Se alguma verificação ficou ⏭️, acrescente na frase do veredito: "verificações pendentes".

## 8. Publicar no GitLab

Só no modo **Revisão de um MR** (argumento numérico) e com o `glab` autenticado. Autorrevisão e revisão de branch ou commit não publicam nada.

1. **Pergunte antes.** Numere os comentários do relatório e pergunte quais publicar (todos, alguns, nenhum). Nada vai para o GitLab sem essa resposta.
2. **Confira se o MR mudou.** Rode `glab mr view <n> -F json` de novo: o MR precisa estar aberto e o `diff_refs.head_sha` igual ao revisado. Se o autor enviou commits novos, as linhas podem ter mudado: avise e revise de novo antes de publicar.
3. **Publique como revisão pendente** (rascunho), visível só para o revisor até ele enviar. Um comando por comentário:
   - Escreva o corpo num arquivo temporário e passe pela entrada padrão (`< corpo.md`). Nunca use `-m "..."`: crases, `$` e aspas do Markdown quebram no shell.
   - No corpo do comentário em linha, mantenha `**[ID · severidade]**` e o O quê / Por quê / Como corrigir; o caminho e a linha já ficam no lugar do comentário.
   - Linha nova ou alterada: `glab mr note draft create <n> --file <caminho> --line <linha> < corpo.md` (intervalo: `--line 10:15`).
   - Linha removida: `--old-line <linha na versão do destino>` no lugar de `--line`.
   - Mesma violação em vários arquivos: um rascunho na primeira ocorrência, listando as outras no corpo.
   - Se o GitLab recusar a linha (fora do diff), crie no arquivo (`--file` sem `--line`) e cite a linha no corpo.
   - Apontamento sem linha (versionamento, escopo, descrição do MR): `glab mr note draft create <n> < corpo.md`.
   - O comando imprime o **ID do rascunho**: guarde-o junto do número do comentário no relatório.
   - Se um comando falhar, continue com os outros e informe no fim quais falharam e o erro.
4. **Confira e entregue.** Rode `glab mr note draft list <n>`, diga quantos rascunhos foram criados e passe o link do MR (`web_url`). O revisor abre o MR, ajusta ou apaga o que quiser e clica em **Submit review**. Só rode `glab mr note draft publish <n> --yes` se o revisor pedir com essas palavras.
   - Para apagar um rascunho a pedido do revisor: `glab mr note draft delete <n> <id> --yes`. Fora de um terminal interativo, `publish` e `delete` exigem `--yes`.

Nunca:
- aprove, feche, faça merge ou rebase do MR (`glab mr approve`, `merge`, `close`, `rebase`);
- resolva, edite ou apague discussões e comentários que não são rascunhos desta revisão;
- publique sem a resposta do passo 1.

Se o revisor discordar de um apontamento, aceite e registre em "Observações" se a regra parecer precisar de ajuste: isso alimenta a evolução de `docs/react/rules/`.
