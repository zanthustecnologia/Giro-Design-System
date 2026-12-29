# Slider

Escolhe um valor (ou uma faixa, com o `RangeSlider`) arrastando numa trilha, quando o valor exato importa menos que a posição, como um desconto máximo ou uma faixa de preço. É o `Slider` (e o `RangeSlider`) do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

Os valores vêm do `GiroSliderSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `slider_theme.dart` (`giroSliderTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
Column(
  children: [
    Slider(
      value: desconto,
      max: 50,
      divisions: 10,
      label: '${desconto.round()}%',
      semanticFormatterCallback: (value) => '${value.round()} por cento',
      onChanged: (value) => setState(() => desconto = value),
    ),
    RangeSlider(
      values: faixa,
      max: 500,
      divisions: 50,
      labels: RangeLabels('R\$ ${faixa.start.round()}', 'R\$ ${faixa.end.round()}'),
      onChanged: (value) => setState(() => faixa = value),
    ),
  ],
)
```

## Visual

| Parte | Valor |
| --- | --- |
| Trilha | altura `trackHeight`; escolhida `trackColorActive`, resto `trackColor`; desabilitada `trackColorActiveDisabled` e `trackColorDisabled` |
| Bolinha | tamanho `thumbSize`, cor `thumbColor`, desabilitada `thumbColorDisabled`, sem sombra |
| Halo (hover, foco, arraste) | tamanho `haloSize`, cor `haloColor` |
| Marcas (com `divisions`) | `tickColorActive` sobre a parte escolhida, `tickColor` no resto |
| Balão do valor | fundo `valueIndicatorBackground`, texto `valueIndicatorColor`, `valueIndicatorFontSize` |

## Notas

**Quando usar.** Para um valor que se ajusta olhando, num intervalo conhecido. Para um número exato (preço, quantidade), use um campo: o `TextField` ou o `GiroQuantity`. O slider não aparece sozinho: mostre o valor escolhido num texto ao lado ou pelo balão (`label`).

**Balão.** O `label` aparece em cima da bolinha durante o arraste, só com `divisions`.

**Teclado e leitor de tela.** As setas mudam o valor. Passe o `semanticFormatterCallback` para o leitor de tela dizer o valor com a unidade.

**Desabilitado.** `onChanged: null`.
