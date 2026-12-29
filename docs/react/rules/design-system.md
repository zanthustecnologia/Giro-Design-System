# Diretrizes de Design System (@giro-ds/react)

Regras exclusivas de uma biblioteca publicada: o que está exportado por `@giro-ds/react` é usado por outros projetos, e cada mudança na API chega a eles numa nova versão. IDs e severidade: ver [general.md](./general.md).

## 1. API pública e versionamento

- 🔴 **DS-01 · Preservação da API pública:** não remova nem altere a assinatura de componentes, props, hooks, tipos ou utilitários já exportados sem uma estratégia de depreciação (DS-03). A API pública é tudo o que sai de `packages/react/src/index.ts`.
- 🔴 **DS-02 · Semver estrito:** o tipo de mudança marcado no MR corresponde ao que o diff faz ([Semantic Versioning](https://semver.org/)):

  | Tipo | Quando | Exemplos |
  |---|---|---|
  | 🐛 **PATCH** | Correção de bug, documentação, refatoração interna sem mudar a API | Corrigir alinhamento, ajustar teste |
  | ✨ **MINOR** | Funcionalidade nova retrocompatível | Nova prop opcional, novo componente, novo valor numa união |
  | 💥 **MAJOR** | Quebra de compatibilidade | Remover ou renomear prop, mudar o tipo de uma prop, tornar uma prop obrigatória, mudar o comportamento padrão, remover um export |

  MAJOR exige, na descrição do MR: tabela de props/APIs removidas ou alteradas, exemplo de migração (antes/depois) e justificativa técnica. Guia com exemplos: [giovani-guidelines.md](../giovani-guidelines.md).
- 🔴 **DS-03 · Depreciação gradual:** um componente, prop ou hook que será removido ou alterado de forma incompatível é marcado com `@deprecated` no JSDoc (dizendo o que usar no lugar) por pelo menos uma versão MINOR antes da remoção. Componentes depreciados vão para `packages/react/src/components/.deprecated/` e continuam exportados no barrel principal enquanto durar a depreciação.
- 🔴 **DS-04 · Changelog:** toda alteração de API pública é registrada no `packages/react/CHANGELOG.md` via changeset. A descrição do MR traz o texto da mudança; depois do merge, o revisor cria o changeset (`pnpm changeset`) seguindo [changeset-template.md](../changeset-template.md).
- 🔴 **DS-05 · Template de MR:** o MR usa o template `.gitlab/merge_request_templates/default-template.md` com todas as seções obrigatórias preenchidas, principalmente o **Tipo de Mudança** e os **Componentes Afetados**.
- 🔴 **DS-06 · Commits semânticos:** commits seguem Conventional Commits: `<tipo>(escopo): descrição` (ex: `feat(button): adiciona botão com ícone`). Tipos aceitos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`.

## 2. Estrutura e exportação de componentes

- 🔴 **DS-07 · Não duplique:** antes de criar um novo componente, verifique se a funcionalidade já não existe ou pode ser composta a partir de componentes existentes no pacote.
- 🔴 **DS-08 · Pasta por componente:** cada componente reside em seu próprio diretório dentro de `packages/react/src/components/`:

  ```
  packages/react/src/components/MyComponent/
  ├── MyComponent.tsx          # Implementação do componente
  ├── MyComponent.types.ts     # Props e tipos específicos
  ├── MyComponent.module.scss  # Estilos escopados (quando o componente tem estilo)
  ├── index.ts                 # export { default } from './MyComponent'
  ├── __tests__/
  │   └── MyComponent.test.tsx # Testes unitários (Vitest)
  ├── components/              # Subcomponentes internos (quando houver)
  └── hooks/                   # Hooks exclusivos do componente (quando houver)
  ```

- 🔴 **DS-09 · Export no barrel principal:** todo componente público é exportado em `packages/react/src/components/index.ts`, no padrão existente: nome do componente, alias `G_` e os tipos públicos.

  ```ts
  export { default as Button, default as G_Button } from './Button';
  export { type ButtonProps } from './Button/Button.types';
  ```

- 🟡 **DS-10 · Componente extensível:** componentes que renderizam um elemento nativo aceitam `className`, repassam as props restantes (`...rest`) ao elemento e expõem a `ref` (via `forwardRef` de `src/utils/forwardRef.ts`), para que o consumidor consiga estilizar, adicionar atributos (`aria-*`, `data-*`) e focar o elemento.
- 🟡 **DS-11 · `displayName`:** componentes criados com `forwardRef` ou `memo` definem `displayName`, para aparecerem com o nome certo no React DevTools.

## 3. Interação e acessibilidade

- 🔴 **DS-12 · Radix UI:** componentes de interação complexa (dropdown, select, modal, checkbox, radio, dialog, toast) usam primitivos do [Radix UI](https://www.radix-ui.com/) como base: eles já são dependência do pacote e garantem acessibilidade.
- 🔴 **DS-13 · Acessibilidade é do componente:** num design system, quem usa o componente não consegue corrigir a acessibilidade dele. Componentes interativos funcionam por teclado, expõem papel e estado (`role`, `aria-*`) e mostram foco visível. Ao usar Radix, não sobrescreva o comportamento de acessibilidade do primitivo. Regras gerais em [components.md](./components.md) CMP-18 a CMP-21.

## 4. Documentação no Storybook

- 🔴 **DS-14 · Story obrigatória:** componente visual novo, prop nova ou variação nova vem com a story correspondente em `apps/storybook-react/src/stories/<Grupo>/<Componente>/` (`<Componente>.stories.tsx` e `<Componente>.mdx`).
- 🔴 **DS-15 · Storybook como consumidor:** as stories usam os componentes exportados de `@giro-ds/react`, nunca caminhos internos de `packages/react/src/`.
- 🔴 **DS-16 · Componentes internos do Storybook:** componentes auxiliares usados apenas dentro do Storybook (wrappers, decorators, layouts de demonstração) ficam em `apps/storybook-react/src/internal-components/`.

## 5. Monorepo

- 🔴 **DS-17 · pnpm workspace:** o gerenciador de pacotes é **pnpm**. Use `pnpm` para todos os comandos. Dependências entre pacotes do monorepo usam o protocolo `workspace:*`.
- 🔴 **DS-18 · Breakpoints oficiais:** layouts responsivos usam apenas os breakpoints do sistema: `1920`, `1440`, `1024`, `768` e `360`.
