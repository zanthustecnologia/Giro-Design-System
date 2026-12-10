# Como escrever o changelog

O padrão de escrita do `CHANGELOG.md` de todos os pacotes do Giro (`@giro-ds/react`, `@giro-ds/tokens`, `@giro-ds/utilities`, `@giro-ds/mcp` e `flutter_giro`). Vale para quem escreve o changeset, para o revisor que fecha a versão e para a IA, quando alguém pedir ajuda a ela.

O changelog é lido por **quem usa os pacotes**: no [changelog do Hub](https://giro.zanthusonline.com.br/changelog), no npm e no pub.dev. A pergunta que ele responde é "o que muda para mim se eu atualizar?". O que interessa só a quem mantém o código fica no commit e no merge request.

## O que entra

Entra o que quem usa percebe:

- a API pública: componentes, props, valores aceitos, tipos exportados, tokens;
- o comportamento e o visual de um componente;
- a acessibilidade: teclado, foco, leitor de tela, contraste;
- os textos que aparecem na tela;
- os requisitos: versão do React, do Flutter, de uma dependência que o produto instala.

Não entra: refatoração, teste, build, CI, documentação interna, arquivo que mudou de pasta, dependência interna que não muda nada para quem usa. Se a mudança não aparece para quem usa, ela não é escrita no changelog.

Uma versão que só tem mudança interna leva um item só, na seção Correções: `- Manutenção interna, sem mudança para quem usa.`

## Título da versão

```md
## [12.8.1] - 2026-11-10
```

A versão entre colchetes e a data da publicação, no formato `AAAA-MM-DD`.

## Seções

Use só estas quatro, nesta ordem, e só as que tiverem itens:

| Seção | O que vai nela | Versão |
| --- | --- | --- |
| `### Mudanças incompatíveis` | O que obriga quem usa a mudar o código para continuar funcionando: prop removida ou renomeada, valor que deixou de ser aceito, valor padrão de uma prop que mudou, versão mínima que subiu. Sempre seguida do "Como migrar". | MAJOR |
| `### Novidades` | Componente, prop, valor, variante ou token novo; ajuste visual ou de comportamento que segue o design e não exige mudar código. | MINOR |
| `### Correções` | O que não funcionava como devia e agora funciona. | PATCH |
| `### Descontinuados` | O que ainda funciona, mas vai sair numa próxima major, com o que usar no lugar. | MINOR |

Não existe seção "Alterações": uma mudança visual ou de comportamento é uma novidade (se melhora) ou uma correção (se conserta). O que é só interno não entra.

## O item

```md
- **Componente:** uma frase sobre o que muda para quem usa.
```

1. **Uma mudança por item.** Duas mudanças no mesmo componente são dois itens. Não junte mudanças com ponto e vírgula.
2. **Uma frase**, de até uns 160 caracteres, terminada em ponto. Se precisa de mais, provavelmente são duas mudanças, ou é detalhe que fica no MR.
3. **Comece pelo nome do componente em negrito**, como ele é importado: `**TextField:**`, `**GiroButton:**`. Se a mesma mudança vale para vários, liste todos: `**Dialog, Drawer e Modal:**`.
4. **Quando não é um componente**, use o assunto em palavras comuns: `**Tema escuro:**`, `**Marca:**`, `**Tokens de cor:**`, `**Requisitos:**`. No MCP, o nome da ferramenta: `**review-giro-css:**`.
5. **Escreva no presente, do ponto de vista de quem usa:**
   - Novidades dizem o que se ganha: "adiciona…", "aceita…", "passa a…".
   - Correções dizem o que funciona agora, não o que estava errado no código. Não comece com "corrige bug em que".
   - Mudanças incompatíveis dizem o que mudou: "remove…", "renomeia…", "passa a exigir…".
   - Descontinuados dizem o que usar no lugar.
6. **Código só para o que quem usa escreve:** nomes de componente, props, valores, tokens, caminhos de import. Nunca classe CSS interna, nome de hook interno, seletor ou propriedade CSS do componente.
7. **Medidas só quando quem usa vê a diferença**, como a largura de um componente.
8. **Sem causa técnica nem justificativa:** nada de "refatorado", "sem impacto", "trocando X por Y internamente", "melhora a DX".
9. **Português, sem emoji.** Texto que aparece na tela vai entre aspas.

## Exemplos

**Correções**

| Antes | Depois |
| --- | --- |
| **TableV2:** corrige overflow que cortava o anel de foco/estado `data-state="open"` de triggers (`Menu`, `Button` variant="text"/"outlined") dentro de células; remove seletor genérico `div` que quebrava o layout interno de `Checkbox`/`Quantity`, trocando `overflow: hidden` por `overflow: clip` + `overflow-clip-margin: 12px`. | **TableV2:** o foco de menus e botões dentro das células não é mais cortado.<br>**TableV2:** `Checkbox` e `Quantity` voltam ao layout certo dentro das células. |
| **Toast:** ajusta `min-width` (297px → 329px) e `max-width` (500px → 532px); `box-sizing: border-box` e `min-height: var(--spacing-48)` passam a valer em todos os breakpoints. | **Toast:** fica mais largo (de 329 a 532 px) e tem a mesma altura mínima em todas as telas. |
| **Modal, Drawer:** corrige `useScrollbarWidth` retornando largura `0` quando o elemento rolável monta em um render posterior a `isOpen`/`children` (ex.: `Dialog.Content` do Radix). | **Modal e Drawer:** o conteúdo não desalinha mais quando a barra de rolagem aparece depois de abrir. |
| **TextField:** corrige bug em que o conteúdo digitado era apagado ao clicar fora do campo após a exibição de um erro (sincronização com a prop `value` sobrescrevia `inputValue`); corrige a cor do `helperText` no estado `disabled`. | **TextField:** o texto digitado não some mais ao clicar fora do campo depois de um erro.<br>**TextField:** o `helperText` usa a cor de desabilitado quando o campo está desabilitado. |

**Novidades**

| Antes | Depois |
| --- | --- |
| **TextField:** adiciona máscara e validação de telefone brasileiro (`type="tel"`, 10 ou 11 dígitos); adiciona validação de formato para `email`, `url` e `number`. | **TextField:** `type="tel"` aplica a máscara e valida telefone brasileiro, com 10 ou 11 dígitos.<br>**TextField:** `type="email"`, `"url"` e `"number"` validam o formato do que é digitado. |

**O que sai**

| Item | Por quê |
| --- | --- |
| **Drawer:** refatorado para reutilizar o hook interno compartilhado de medição de scrollbar, removendo lógica duplicada. | Refatoração: quem usa não percebe. |
| **Table:** componente depreciado movido para a pasta interna `.deprecated` (sem alteração de conteúdo); já não era exportado publicamente, sem impacto no build ou na API. | O próprio item diz que não muda nada para quem usa. |
| **Dependencies:** atualiza as versões das dependências internas do pacote. | Dependência interna sem efeito visível. |

## Mudanças incompatíveis e o "Como migrar"

Toda versão com mudança incompatível traz, dentro da mesma seção, um bloco `#### Como migrar` com um passo por mudança: o que trocar, com o código de antes e de depois quando a API muda.

````md
### Mudanças incompatíveis

- **Avatar:** renomeia a prop `initialLetters` para `text`.
- **TextArea:** renomeia a prop `showCharCount` para `charCount`.

#### Como migrar

**Avatar:** troque `initialLetters` por `text`.

```tsx
// antes
<Avatar initialLetters="FJ" />
// depois
<Avatar text="FJ" />
```

**TextArea:** troque `showCharCount` por `charCount`.
````

Os passos são parágrafos, não itens de lista, para não contarem como mudanças no Hub. Confira cada passo no código antes de publicar: o nome antigo tem que existir na versão anterior, e o novo, na versão que sai.

## Descontinuados

```md
### Descontinuados

- **Select:** a prop `onChange` fica obsoleta; use `onValueChange`. Sai na próxima major.
```

O código também leva o aviso, no JSDoc (`@deprecated Use onValueChange.`) ou no Dart (`@Deprecated('Use onValueChange.')`), para o editor mostrar.

## MCP

O MCP ganha uma versão a cada versão do React ou dos tokens (veja o [README do MCP](../packages/mcp/README.md)). Quando é só isso, o item é sempre o mesmo:

```md
### Correções

- **Dados:** atualizados para o `@giro-ds/react` 12.8.1.
```

## Do changeset ao changelog

1. Depois do merge, o revisor roda `pnpm changeset` (veja o [CONTRIBUTING](../CONTRIBUTING.md)). O texto do changeset já é escrito como os itens acima: um item por mudança, com o componente em negrito.
2. No release, o `pnpm changeset:version` junta os changesets no `CHANGELOG.md` de cada pacote.
3. O revisor organiza a entrada da versão no formato deste guia: título com data, as quatro seções e o "Como migrar". No `flutter_giro`, a data do título é posta pelo `scripts/sync-flutter-version.mjs`.
4. Antes de publicar, confira a entrada com a lista abaixo.

## Lista de conferência

- [ ] Título `## [x.y.z] - AAAA-MM-DD`.
- [ ] Só as seções Mudanças incompatíveis, Novidades, Correções e Descontinuados, nessa ordem.
- [ ] Cada item: uma mudança, uma frase, componente em negrito no início.
- [ ] Nenhum item fala de refatoração, CSS interno, hook interno ou "sem impacto".
- [ ] Toda mudança incompatível tem o passo no "Como migrar", conferido no código.
- [ ] O tipo da versão (MAJOR, MINOR, PATCH) bate com as seções.

## Para a IA

Ao escrever ou revisar uma entrada de changelog do Giro, siga este guia à risca. Use só o que está nos commits, nos changesets e no diff: não invente componentes, props ou efeitos. Na dúvida se algo é perceptível para quem usa o pacote, pergunte em vez de incluir.
