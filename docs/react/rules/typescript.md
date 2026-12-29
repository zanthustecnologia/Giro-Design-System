# Diretrizes de TypeScript, Tipagem e Reutilização

Garanta que todo código gerado seja estritamente tipado, limpo e siga os padrões modernos de TypeScript. IDs e severidade: ver [general.md](./general.md).

## 1. Sintaxe de Funções

- 🔴 **TS-01 · Arrow functions:** todos os blocos de código TypeScript, incluindo componentes, funções utilitárias e hooks customizados, devem utilizar a sintaxe de _Arrow Functions_ (`const minhaFuncao = () => {}`).
  - **Exceção — `forwardRef`:** componentes que utilizam `forwardRef` usam a função anônima inline como argumento:
    ```tsx
    const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
      // implementação
    });
    ```
  - **`React.FC` é aceito** para componentes simples sem `forwardRef`, desde que usado de forma consistente com o restante da codebase.

## 2. Organização de Tipos e Interfaces

- Onde ficam os tipos: [architecture.md](./architecture.md) ARQ-15. Prefixo `I`: [components.md](./components.md) CMP-12.
- 🔴 **TS-02 · Tipos exportados:** todos os tipos públicos que fazem parte da API do componente são exportados no barrel do componente e no barrel principal ([design-system.md](./design-system.md) DS-09). Tipos usados só dentro de um arquivo podem ficar nele.

## 3. Reutilização de Código: Hooks vs Utils

- 🔴 **TS-03 · Lógica React (Custom Hooks):** toda lógica reutilizável que dependa do ciclo de vida do React ou de estados (`useState`, `useEffect`, `useContext`, etc.) deve ser extraída para um Custom Hook ([architecture.md](./architecture.md) ARQ-10).
  - **Padrão de Nomenclatura:** os hooks devem obrigatoriamente começar com o prefixo "use" em formato camelCase (ex: `useToast.ts`, `useInputKeyboardValue.tsx`).
- 🔴 **TS-04 · Lógica pura (Utils):** funções genéricas puras — cálculos, formatadores, manipulações de arrays/objetos — que não dependem do estado do React ficam em `packages/react/src/utils/` ([architecture.md](./architecture.md) ARQ-13).
- 🟡 **TS-05 · Evite duplicação:** antes de escrever um utilitário ou hook, verifique se a funcionalidade já não existe nas pastas correspondentes.

## 4. Qualidade da Tipagem

- 🔴 **TS-06 · Proibição do `any`:** o uso de `any` é proibido. Se um tipo for dinâmico ou desconhecido, utilize `unknown` e faça o Type Guard apropriado. O ESLint ainda avisa em vez de dar erro por causa do código antigo; na revisão, `any` em código novo ou alterado é bloqueante.
- 🟡 **TS-07 · Tipagem de retorno:** funções complexas, seletores e Custom Hooks devem ter os seus tipos de retorno explicitamente declarados. Isso melhora a DX (Developer Experience) para quem consome a biblioteca.

## 5. Testes

- 🔴 **TS-08 · Mesmas regras do código de produção:** testes e helpers de teste usam arrow functions e tipos importados do pacote. Em testes, o ESLint permite `any`, mas prefira `unknown` com Type Guard. O Vitest não valida tipos; `pnpm typecheck` precisa passar.

## 6. Recursos da Linguagem e Configuração

- 🔴 **TS-09 · Sem `enum`:** use união de literais (`type Size = 'small' | 'medium' | 'large'`) ou objeto `as const`. `enum` gera código em tempo de execução e aumenta o bundle.
- 🟡 **TS-10 · Asserções:** evite `as` e o operador `!` (non-null assertion). Prefira type guard, `?.` ou checagem explícita. `as` é aceito para estreitar um tipo que o TypeScript não consegue inferir depois de uma checagem, e em testes. `as unknown as X` fora de teste exige comentário justificando.
- 🔴 **TS-11 · `tsconfig`:** `strict: true` (já ativo) não pode ser desligado nem contornado com `// @ts-ignore`; quando um `@ts-expect-error` for inevitável, ele leva comentário explicando. Recomendado em MR próprio: ativar `noUncheckedIndexedAccess`.
