---
"@giro-ds/react": minor
---

Novas props no `Tooltip`:

- `open`, `defaultOpen` e `onOpenChange` para controlar a abertura;
- `delayDuration` para definir o tempo até abrir (padrão do Radix: 700 ms);
- `disableHoverableContent` para fechar assim que o ponteiro sai do elemento;
- `style`, mesclado com o `maxWidth` (a prop `maxWidth` tem precedência sobre `style.maxWidth`).

Também corrige a ordem das props: `className`, `side`, `align`, `sideOffset` e `style` não são mais sobrescritas por props repassadas, e `disabled` deixa de ser repassado como atributo inválido no conteúdo do tooltip. A documentação dos padrões foi corrigida para os valores reais (`side="bottom"`, `align="start"`).

A configuração de tooltip de `Button`, `Select`, `TextField`, `TextArea` e `ToggleButton` passa a usar um tipo único; os tipos `*TooltipConfig` de cada componente continuam disponíveis.
