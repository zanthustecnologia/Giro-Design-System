# Diretrizes de Testes (Vitest — @giro-ds/react)

Este documento rege a escrita, a localização e a manutenção dos testes automatizados do pacote `@giro-ds/react`. IDs e severidade: ver [general.md](./general.md). Comandos do dia a dia: [testing-commands.md](../testing-commands.md).

## 1. Escopo e Filosofia

- **Testes unitários** validam uma unidade (componente, hook, util) isolada das demais. É o tipo predominante.
- 🔴 **TEST-01 · Comportamento, não implementação:** assertar o que a unidade produz (o que aparece na tela, o que é chamado, o que muda), não como ela chega lá. Em componentes e hooks, preferir queries por papel/texto do Testing Library (`getByRole`, `getByLabelText`) e `user-event`; não testar classes CSS nem a estrutura interna do DOM. Numa biblioteca, a query por papel também confere a acessibilidade do componente.
- **Zero regressão:** lógica nova ou alterada deve vir acompanhada de testes ([general.md](./general.md) GEN-04).
- **KISS:** um teste deve ser legível sem abrir o código-fonte. Evite abstrações de teste que escondam o que está sendo verificado.

## 2. Localização e Nomenclatura

🔴 **TEST-02 · Localização e nome do teste:**

| Regra | Padrão |
|---|---|
| Local do teste | Pasta `__tests__/` (sempre no plural) **no mesmo diretório** do código testado |
| Nome do arquivo | `<Unidade>.test.ts` (`.test.tsx` quando houver JSX) |
| Granularidade | **Um arquivo de teste por arquivo de código**, nunca testes agrupados |
| Ferramentas | Vitest + Testing Library + `user-event` + jsdom |

```
components/Button/
 ├── Button.tsx
 └── __tests__/
      └── Button.test.tsx

hooks/
 ├── useScrollbarWidth.ts
 └── __tests__/
      └── useScrollbarWidth.test.tsx
```

- 🔴 **TEST-03 · Sem pasta espelho:** **não** crie pasta `tests/` espelhando `src/`, nem use outro nome de pasta (`__test__`, `test`): os imports ficam longos, os testes se afastam do código que cobrem e a busca pelo padrão falha.

## 3. Estrutura do Arquivo

🔴 **TEST-04 · Estrutura do teste:**

- Import explícito de `vitest` em todo arquivo de teste: `import { describe, expect, it, vi } from 'vitest'`.
- O `describe` raiz leva o **nome do símbolo exportado** (`describe('Button', …)`); `describe` internos agrupam comportamentos (`describe('Renderização básica', …)`).
- Textos de `describe`/`it` em **PT-BR**, descrevendo o comportamento (`'deve renderizar o botão com texto'`).
- Padrão **Arrange / Act / Assert**, separados por linha em branco, um comportamento por `it`.
- Tabelas de casos com `it.each`. Use `it.todo` para comportamento esperado que o código ainda não cumpre (nunca grave um bug como se fosse o esperado).
- Siga [typescript.md](./typescript.md) TS-08.

## 4. Mocks e Helpers

🔴 **TEST-05 · Mocks de módulo:**

- Use `vi.mock` + `vi.hoisted`. Variáveis usadas na factory do mock devem vir de `vi.hoisted`.
- **O caminho do `vi.mock` é resolvido a partir do arquivo de teste.** Por isso, ao mockar outro módulo, prefira o alias `@/…`: ele não quebra quando o teste muda de pasta.
- O módulo sob teste é importado por caminho **relativo curto** (`../Button`).
- APIs do navegador que o jsdom não implementa (`ResizeObserver`, `IntersectionObserver`) já são simuladas em `packages/react/vitest.setup.ts`. Simulação nova que vários testes precisam vai para lá, não para cada teste.

🟡 **TEST-07 · Helpers e factories:** quando 3 ou mais testes repetirem a mesma montagem (props padrão, wrapper com Provider), extraia um helper com TSDoc ([architecture.md](./architecture.md) ARQ-14). Antes disso, mantenha inline (KISS).

## 5. O que Testar por Camada

🔴 **TEST-09 · Cobertura por camada:**

| Camada | Foco obrigatório |
|---|---|
| Componentes | Renderização das variações e props, interação (clique, teclado), estados (`disabled`, erro, carregando), papéis e nomes acessíveis, repasse de `className`/`ref`/`...rest` quando houver |
| Compound components | Composição real e erro do hook de contexto fora do Provider ([components.md](./components.md) CMP-13) |
| `hooks/` | `renderHook`, retorno, reação a mudança de parâmetros, listeners e limpeza no unmount |
| `utils/` | Funções puras: entradas válidas, inválidas e bordas |

Para cada unidade cubra: **caminho feliz**, **cenários de erro** e **casos de borda** (vazio, `null`/`undefined`, limites, ordem).

## 6. Ambiente e Configuração

Configuração em `packages/react/vitest.config.ts`:

| Opção | Valor | Motivo |
|---|---|---|
| `environment` | `jsdom` | Componentes, eventos de DOM |
| `globals` | `true` | O auto-cleanup do Testing Library depende do `afterEach` global; os testes ainda importam `vitest` explicitamente |
| `setupFiles` | `./vitest.setup.ts` | `jest-dom` e simulações de APIs do navegador |
| `css` | `true` | Processa os CSS Modules nos testes |
| `exclude` | `node_modules`, `dist`, `.deprecated` | Componentes depreciados não entram na suíte |
| `coverage.exclude` | testes, `*.types.ts`, `index.ts`, stories, configs | Código de teste, tipos e barrels não entram na cobertura |

Comandos:

| Comando | Uso |
|---|---|
| `pnpm --filter @giro-ds/react test` | Modo watch (desenvolvimento) |
| `pnpm --filter @giro-ds/react test -- --run` | Execução única |
| `pnpm --filter @giro-ds/react test:coverage` | Execução com cobertura e verificação dos pisos |
| `pnpm test` | Testes de todo o monorepo via Turbo |

🔴 **TEST-10 · Pisos de cobertura** (`coverage.thresholds`): `@giro-ds/react` ≥ 80% de linhas, funções e statements e ≥ 70% de branches. Nunca reduza um piso existente sem aprovação.

## 7. Armadilhas Conhecidas

- **Vitest não checa tipos:** rode `pnpm typecheck` antes de concluir.
- **Fake timers × `user-event`:** com `vi.useFakeTimers()`, crie o usuário com `userEvent.setup({ advanceTimers: vi.advanceTimersByTime })`, senão as interações travam.
- **Portais (Radix):** modais, popovers e tooltips renderizam fora do container do teste. Use `screen` (que busca em todo o `document`) em vez do retorno de `render`.
- **Estado vazando entre testes:** restaure mocks, timers, `localStorage` e listeners de `document` em `beforeEach`/`afterEach`.

## 8. Checklist de Testes (Definition of Done)

- [ ] O teste está em `__tests__/` ao lado do código, com o nome `<Unidade>.test.ts(x)`.
- [ ] Cobre caminho feliz, erros e bordas.
- [ ] Sem estado vazando entre testes, sem `console` poluindo a saída (mockar `console` quando o código loga).
- [ ] `pnpm --filter @giro-ds/react test -- --run`, `pnpm typecheck` e `pnpm lint` passam.
- [ ] `pnpm --filter @giro-ds/react test:coverage` respeita os pisos.
