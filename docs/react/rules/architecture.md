# Arquitetura do Pacote @giro-ds/react

IDs e severidade (🔴 bloqueante, 🟡 recomendação): ver [general.md](./general.md). Estrutura da pasta de cada componente e exportação pública: [design-system.md](./design-system.md) DS-08 e DS-09.

## 1. Estrutura de Pastas

🔴 **ARQ-01 · Estrutura de pastas:**

```
packages/react/src/
 ├── components/        # Um diretório por componente (DS-08)
 │   ├── .deprecated/   # Componentes em depreciação (DS-03)
 │   └── index.ts       # Barrel de componentes e tipos públicos (DS-09)
 ├── contexts/          # Contextos React compartilhados (ex: ToastContext)
 ├── hooks/             # Hooks compartilhados entre componentes
 ├── shared/            # Componentes internos compartilhados, não exportados (ex: Label, icons)
 ├── styles/            # global.scss, mixins/ e tokens.js
 ├── types/             # Tipos comuns (common.types.ts)
 ├── utils/             # Funções utilitárias puras
 └── index.ts           # API pública do pacote
```

> **Testes:** cada unidade tem seu teste em uma pasta `__tests__/` ao lado do código ([testing.md](./testing.md) TEST-02).

## 2. Hooks

🔴 **ARQ-10 · Localização de hooks:**

| Escopo | Localização | Nomenclatura |
|---|---|---|
| Compartilhado entre componentes | `packages/react/src/hooks/` | `useNomeDoHook.ts` |
| Exclusivo de um componente | `packages/react/src/components/<Componente>/hooks/` | `useNomeDoHook.ts` |

Quando usar hook e quando usar util: [typescript.md](./typescript.md) TS-03.

🔴 **ARQ-11 · TSDoc em hooks:** todo hook deve ser documentado com **TSDoc** descrevendo seu propósito, parâmetros (quando houver) e o que retorna. Isso facilita o uso via IntelliSense, inclusive para quem consome a biblioteca.

```ts
/**
 * Mede a largura da barra de rolagem do navegador.
 * @returns Largura da barra em pixels.
 */
const useScrollbarWidth = (): number => { ... };
```

## 3. Utils

🔴 **ARQ-13 · Localização de utils:** funções utilitárias puras ficam em `packages/react/src/utils/`. Componentes internos compartilhados (não exportados) ficam em `packages/react/src/shared/`. O que é util: [typescript.md](./typescript.md) TS-04.

🔴 **ARQ-14 · TSDoc em utils:** toda função utilitária deve ser documentada com **TSDoc** descrevendo o que faz, seus parâmetros e o que retorna.

```ts
/**
 * Indica se o clique aconteceu fora do elemento informado.
 * @param element - Elemento de referência.
 * @param event - Evento de clique.
 * @returns `true` quando o clique foi fora do elemento.
 */
const isOutsideClick = (element: HTMLElement, event: MouseEvent): boolean => { ... };
```

## 4. Types

🔴 **ARQ-15 · Localização de tipos:** cada componente tem suas props e tipos em `<Componente>.types.ts`, na pasta do componente. Tipos reutilizáveis entre componentes (ex: `Size`, `Variant`, `BaseProps`) ficam em `packages/react/src/types/common.types.ts`. Tipos de domínios distintos (ex: tema, formulário, navegação) ganham arquivos separados dentro de `packages/react/src/types/`.

## 5. Imports e Exports

- 🔴 **ARQ-20 · Exports:** o arquivo do componente usa `export default` e o `index.ts` da pasta reexporta (`export { default } from './Button'`), como no restante do pacote; a exportação pública segue [design-system.md](./design-system.md) DS-09. Hooks, utils e tipos usam named export.
- 🟡 **ARQ-21 · Aliases de import:** imports entre pastas do pacote usam os aliases do `tsconfig` (`@/`, `@components/`). Caminho relativo só dentro da mesma pasta de componente (`./components/X`, `../X.module.scss`).
- 🔴 **ARQ-22 · Barrel files:** cada componente tem seu `index.ts` e o pacote tem o barrel principal, porque eles formam a API pública. Fora disso (dentro de `hooks/`, `utils/`, `shared/`), evite `index.ts` que só reexporta: atrapalha o tree-shaking e favorece import circular.
