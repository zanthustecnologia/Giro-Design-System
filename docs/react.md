# React no repositório

Guia para quem mexe no `@giro-ds/react` (`packages/react`) e no Storybook (`apps/storybook-react`). Para usar o pacote num produto, veja o [README do pacote](../packages/react/README.md). O processo de branch, merge request e versão está no [CONTRIBUTING](../CONTRIBUTING.md).

## Regras

- **Tokens, não valores.** Cor, espaço, fonte, raio, borda e sombra vêm dos tokens. O valor que falta vai ao JSON dos tokens (`packages/tokens/src`), nunca fica solto no SCSS.
- **Cada componente lê só os próprios tokens.** O SCSS usa `var(--<componente>-<propriedade>, var(--<legado>))`: o token do componente, com o token legado de mesmo valor como reserva, para produtos que ainda carregam só o `tokens.css`. Os tokens de componente apontam para tokens semânticos, nunca para os core.
- **Sem `@giro-ds/utilities` nos componentes.** As classes utilitárias usam os tokens legados e não acompanham o tema escuro nem a marca.
- **Escala.** Medidas passam pela função `scale()` (`src/styles/mixins/_scale.scss`), que aplica o `--giro-scale`.
- **Radix para interação complexa.** Menu, select, diálogo, popover, checkbox, radio e toast partem dos primitivos do Radix, que já trazem teclado e leitor de tela.
- **Ícones Fluent** (`@fluentui/react-icons`).
- **Nada incompatível fora de uma major.** Prop ou componente que vai sair primeiro fica descontinuado (veja abaixo).
- **Paridade com o Flutter.** Ao criar ou mudar um componente, veja se o `flutter_giro` tem ou deve ter o equivalente, com a mesma API conceitual.

## Estrutura

```text
packages/react/src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx           # o componente
│   │   ├── Button.types.ts      # as props, com JSDoc (o MCP lê daqui)
│   │   ├── Button.module.scss   # estilos, em CSS Modules
│   │   ├── __tests__/Button.test.tsx
│   │   └── index.ts
│   ├── .deprecated/             # componentes descontinuados
│   └── index.ts                 # o que o pacote exporta
├── hooks/       # hooks reutilizáveis (prefixo use)
├── utils/       # funções puras
├── shared/      # peças internas (Label, ícones)
├── styles/      # global.scss e mixins
└── types/       # tipos comuns (common.types.ts)

apps/storybook-react/src/stories/Components/   # stories, uma pasta por componente
```

## Código

- **TypeScript estrito.** Sem `any`: use `unknown` com verificação de tipo. Funções e hooks com retorno complexo declaram o tipo de retorno.
- **Props no `.types.ts`**, com JSDoc em cada prop. Tipos usados por vários componentes ficam em `types/common.types.ts`.
- **Estilos em CSS Modules**, referenciados por `styles.<classe>`. Estilo inline só para valor calculado em tempo de execução, como uma posição. No máximo três níveis de aninhamento no SCSS.
- **Lógica fora da renderização.** Lógica com estado reutilizável vira hook em `hooks/`; cálculo puro vai para `utils/`. Antes de criar, procure se já existe.
- **Arrow functions**, inclusive com o `forwardRef` de `utils/forwardRef`, o helper do pacote.
- **Exportação.** Todo componente e seus tipos públicos saem em `components/index.ts`, também com o prefixo `G_` (`G_Button`).

## Comandos

| Comando | O que faz |
| --- | --- |
| `pnpm storybook` | Storybook em modo de desenvolvimento. |
| `pnpm --filter @giro-ds/react build` | Gera o `dist/`. |
| `pnpm --filter @giro-ds/react dev` | Build contínuo, a cada mudança. |
| `pnpm --filter @giro-ds/react test` | Testes (Vitest), em modo watch. |
| `pnpm --filter @giro-ds/react test -- --run` | Testes uma vez, sem watch. |
| `pnpm --filter @giro-ds/react test:coverage` | Testes com cobertura. |
| `pnpm --filter @giro-ds/react lint` | ESLint (`lint:fix` corrige o que dá). |
| `pnpm --filter @giro-ds/react typecheck` | Confere os tipos. |

Na raiz, `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` rodam em todos os pacotes. Os quatro precisam passar antes do merge request.

## Testar num produto antes de publicar

Para ver a mudança num produto real, instale o pacote como ele sairá no npm:

```bash
pnpm --filter @giro-ds/react build
cd packages/react && npm pack            # gera giro-ds-react-x.y.z.tgz
```

No produto, instale o arquivo gerado (`npm install <caminho>/giro-ds-react-x.y.z.tgz`) e teste. Depois, volte para a versão publicada com `npm install @giro-ds/react@latest`. Não faça commit do `package.json` do produto apontando para o `.tgz`.

## Componente novo

1. Tokens do componente no JSON (`packages/tokens/src/components/<componente>`), apontando para os semânticos. Rode `pnpm --filter @giro-ds/tokens build`.
2. A pasta do componente em `components/`, com os arquivos da estrutura acima, e a exportação em `components/index.ts`.
3. Testes em `__tests__/`: renderização, interação por teclado e estados.
4. A story no Storybook e o componente na lista do Hub (`apps/hub/src/data/components.json`).
5. Rode `pnpm --filter @giro-ds/mcp build` para o MCP conhecer as props novas.

## Descontinuar

1. Marque no JSDoc: `@deprecated Use <substituto>. Sai na próxima major.`
2. Um componente inteiro vai para `components/.deprecated/`, e a exportação continua até a major que o remove.
3. Registre na seção Descontinuados do changelog (veja [Como escrever o changelog](./changelog.md)).

## Atualizar o React

Ao subir a major do React que o pacote suporta:

1. Comece com tudo verde: build, testes e typecheck.
2. Atualize `devDependencies`, `peerDependencies` do `packages/react` e o Storybook no mesmo commit. O `pnpm why react` deve mostrar uma versão só.
3. Confira no changelog oficial do React o que foi removido, e as dependências que dependem dele (Radix, `react-day-picker`, `react-simple-keyboard`, `@tanstack/react-table`, Testing Library).
4. Se o mínimo suportado subir, é uma mudança incompatível: entra numa major, com o "Como migrar".
