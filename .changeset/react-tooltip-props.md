---
"@giro-ds/react": minor
---

Novas props no `Tooltip`:

- `open`, `defaultOpen` e `onOpenChange` para controlar a abertura;
- `delayDuration` para definir o tempo até abrir (padrão do Radix: 700 ms);
- `disableHoverableContent` para fechar assim que o ponteiro sai do elemento;
- `style`, mesclado com o `maxWidth` (a prop `maxWidth` tem precedência sobre `style.maxWidth`);
- `disabled` passa a funcionar: com `disabled`, a dica não abre (nem por `open`/`defaultOpen`) e o `children` não recebe `aria-describedby`. O `children` continua montado no mesmo lugar, então ligar e desligar não o remonta nem tira o foco dele. Se a dica estiver aberta ao desabilitar, ela fecha e não reabre sozinha ao reabilitar.
- `asChild` para usar o `children` como trigger, sem o `<span>` em volta. Ele recebe o `aria-describedby`, então o leitor de tela anuncia a dica no elemento focado; sem `asChild`, a descrição fica no `<span>`, que não recebe foco. Use com um único elemento que repasse `ref` e props ao DOM (como `<button>` ou o `Button`). O `data-state` do tooltip (`closed`, `delayed-open`...) não é repassado ao elemento, para não sobrescrever o dele. Sem `asChild`, nada muda: o `<span>` continua sempre presente.

Com `maxWidth` (ou `style.maxWidth`), o texto agora quebra linha em vez de vazar da caixa. Sem largura máxima continua em uma linha só.

Os componentes do Giro com `tooltipText` (`Button`, `ToggleButton` e o label de `TextField`, `TextArea` e `Select`) passam a usar `asChild`: o `<span>` em volta deles deixa de existir, e quem o estilizava deve revisar o CSS. Mudança visual: um `Button` com `fullWidth` e `tooltipText` passa a ocupar a largura toda, como já acontecia sem tooltip; antes o `<span>`, com `width: fit-content`, limitava a largura dele. O `ToggleButton` pressionado com `tooltipText` continua com `data-state="on"` e o estilo de selecionado.

Também corrige a ordem das props: `className`, `side`, `align`, `sideOffset` e `style` não são mais sobrescritas por props repassadas. A documentação dos padrões foi corrigida para os valores reais (`side="bottom"`, `align="start"`).

A configuração de tooltip de `Button`, `Select`, `TextField`, `TextArea` e `ToggleButton` passa a usar um tipo único; os tipos `*TooltipConfig` de cada componente continuam disponíveis.
