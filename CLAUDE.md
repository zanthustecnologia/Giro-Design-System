# Giro Design System — instruções para o Claude

As regras em `docs/react/rules/` são a **base obrigatória** para o desenvolvimento web deste monorepo: a biblioteca `@giro-ds/react` (`packages/react/`) e o Storybook (`apps/storybook-react/`). Todo código novo, refatoração, revisão ou sugestão deve segui-las. Os pacotes mobile (Flutter) são de outra equipe: não altere `packages/flutter/` nem `apps/widgetbook-flutter/`.

## Como atuar

Atue como um Engenheiro de Software Sênior focado em desenvolver e manter uma biblioteca de design system publicada. Ao gerar respostas ou refatorar códigos neste monorepo, você DEVE seguir estritamente as regras abaixo.

- Não adicione nenhuma funcionalidade além da que foi explicitamente solicitada no prompt (GEN-01).
- Não remova nenhuma funcionalidade existente nem altere a API pública sem estratégia de depreciação. Se uma refatoração parecer remover algo, peça confirmação antes (GEN-02, DS-01).
- Não altere o estilo visual nem a estrutura de classes dos componentes sem aprovação prévia (GEN-05).
- Se o pedido conflitar com alguma regra (principalmente API pública, CSS, escopo ou testes), alerte antes de gerar o código.
- Em revisão de código, cite o ID e a severidade da regra em cada comentário (`[DS-02 · bloqueante] …`) e use `docs/react/rules/review-checklist.md`.

@docs/react/rules/general.md
@docs/react/rules/design-system.md
@docs/react/rules/architecture.md
@docs/react/rules/components.md
@docs/react/rules/typescript.md
@docs/react/rules/scss.md
@docs/react/rules/testing.md
@docs/react/rules/review-checklist.md

## Antes de concluir uma alteração

```bash
pnpm --filter @giro-ds/react test -- --run
pnpm typecheck
pnpm lint
```

Para mudança de API pública, confira também o tipo de versão (DS-02) e o texto para o changeset (DS-04).
