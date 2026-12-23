---
"@giro-ds/react": minor
---

Novas props no `Tooltip`:

- `open`, `defaultOpen` e `onOpenChange` para controlar a abertura;
- `delayDuration` para definir o tempo até abrir (padrão do Radix: 700 ms);
- `disableHoverableContent` para fechar assim que o ponteiro sai do elemento;
- `style`, mesclado com o `maxWidth` (a prop `maxWidth` tem precedência sobre `style.maxWidth`);
- `disabled` passa a funcionar: com `disabled`, a dica não abre (nem por `open`/`defaultOpen`) e o `children` não recebe `aria-describedby`. O `children` continua montado no mesmo lugar, então ligar e desligar não o remonta nem tira o foco dele.

Com `maxWidth` (ou `style.maxWidth`), o texto agora quebra linha em vez de vazar da caixa. Sem largura máxima continua em uma linha só.

Acessibilidade: quando o `children` é um único elemento que repassa `ref` e props ao DOM (como `<button>` ou o `Button`), ele passa a ser o próprio trigger e recebe o `aria-describedby`, então o leitor de tela anuncia a dica no elemento focado. Antes a descrição ia para um `<span>` em volta, que não recebe foco. Esse `<span>` deixa de existir nesses casos e só continua para texto solto, vários elementos, elemento `disabled` ou componente que não repassa `ref`. Quem estilizava o `<span>` do trigger deve revisar o CSS. O `data-state` do tooltip (`closed`, `delayed-open`...) não é repassado a esse elemento, para não sobrescrever o dele: o `ToggleButton` pressionado com `tooltipText` continua com `data-state="on"` e o estilo de selecionado.

Também corrige a ordem das props: `className`, `side`, `align`, `sideOffset` e `style` não são mais sobrescritas por props repassadas. A documentação dos padrões foi corrigida para os valores reais (`side="bottom"`, `align="start"`).

A configuração de tooltip de `Button`, `Select`, `TextField`, `TextArea` e `ToggleButton` passa a usar um tipo único; os tipos `*TooltipConfig` de cada componente continuam disponíveis.
