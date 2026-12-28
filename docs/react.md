# React no repositório

Porta de entrada para quem mexe no `@giro-ds/react` (`packages/react`) e no Storybook (`apps/storybook-react`). Para usar o pacote num produto, veja o [README do pacote](../packages/react/README.md). O processo de branch, merge request e versão está no [CONTRIBUTING](../CONTRIBUTING.md).

## Onde está cada assunto

| Assunto | Guia |
| --- | --- |
| Regras gerais | [rules/general.md](./react/rules/general.md) |
| Componentes | [rules/components.md](./react/rules/components.md) |
| TypeScript | [rules/typescript.md](./react/rules/typescript.md) |
| Estilos | [rules/scss.md](./react/rules/scss.md) |
| Comandos do pnpm | [instructions-pnpm.md](./react/instructions-pnpm.md) |
| Testes | [testing-commands.md](./react/testing-commands.md) |
| Lint | [eslint-commands.md](./react/eslint-commands.md) |
| Testar num produto antes de publicar | [testing-local-packages.md](./react/testing-local-packages.md) |
| Texto do changeset | [changeset-template.md](./react/changeset-template.md) e [Como escrever o changelog](./changelog.md) |
| Versionar e publicar | [versioning-and-publishing.md](./react/versioning-and-publishing.md) |
| Subir a major do React | [modelo](./react/react-migration-templates/REACT-MIGRATION-TEMPLATE.md) e [a migração para o React 19](./react/react-migration-templates/REACT-19-MIGRATION.md) |

Antes do merge request, `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` precisam passar na raiz.

## Tokens nos componentes

O que vale para todo componente, além das regras acima:

- **O valor que falta vai ao JSON dos tokens** (`packages/tokens/src`), nunca fica solto no SCSS.
- **Cada componente lê só os próprios tokens.** O SCSS usa `var(--<componente>-<propriedade>, var(--<legado>))`: o token do componente, com o token legado de mesmo valor como reserva, para produtos que ainda carregam só o `tokens.css`. Os tokens de componente apontam para tokens semânticos, nunca para os core.
- **Sem `@giro-ds/utilities` nos componentes.** As classes utilitárias usam os tokens legados e não acompanham o tema escuro nem a marca.
- **Escala.** Medidas passam pela função `scale()` (`src/styles/mixins/_scale.scss`), que aplica o `--giro-scale`.
- **Ícones Fluent** (`@fluentui/react-icons`).
- **Paridade com o Flutter.** Ao criar ou mudar um componente, veja se o `flutter_giro` tem ou deve ter o equivalente, com a mesma API conceitual.

## Componente novo

1. Tokens do componente no JSON (`packages/tokens/src/components/<componente>`), apontando para os semânticos. Rode `pnpm --filter @giro-ds/tokens build`.
2. A pasta do componente em `packages/react/src/components/`, com `<Componente>.tsx`, `.types.ts` (as props com JSDoc, de onde o MCP lê), `.module.scss`, `__tests__/` e `index.ts`. A exportação sai em `components/index.ts`, também com o prefixo `G_`.
3. Testes de renderização, interação por teclado e estados.
4. A story no Storybook e o componente na lista do Hub (`apps/hub/src/data/components.json`).
5. Rode `pnpm --filter @giro-ds/mcp build` para o MCP conhecer as props novas.

## Descontinuar

Nada incompatível sai fora de uma major. O que vai sair primeiro fica descontinuado:

1. Marque no JSDoc: `@deprecated Use <substituto>. Sai na próxima major.`
2. Um componente inteiro vai para `components/.deprecated/`, e a exportação continua até a major que o remove.
3. Registre na seção Descontinuados do changelog.
