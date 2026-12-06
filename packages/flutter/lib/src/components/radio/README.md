# Radio

Tema do `Radio` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroRadioSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `radio_theme.dart` (`giroRadioTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

O grupo fica com quem usa: cada `Radio` recebe o valor escolhido em `groupValue`. O `value` e o `groupValue` são do mesmo tipo (`int`, `String`, um enum).

```dart
int? _escolhido = 0;

Column(
  children: [
    for (final opcao in [0, 1, 2])
      Radio<int>(
        value: opcao,
        groupValue: _escolhido,
        onChanged: (v) => setState(() => _escolhido = v),
      ),
  ],
)

// Desabilitado
const Radio<int>(value: 0, groupValue: 0, onChanged: null)
```

Para ter rótulo e área de toque juntos, use o `RadioListTile`, que também recebe o tema.

## Estados

| Estado | Token |
| --- | --- |
| Desmarcado | Borda `borderDefault` |
| Marcado | Anel e ponto `indicatorBackgroundDefault` |
| Desabilitado | `borderDisabled`; marcado, `indicatorBackgroundDisabled` |
| Hover e foco | Área de toque redonda com `wrapperBackgroundHover` |
| Pressionado | Área de toque redonda com `wrapperBackgroundPressed` |

## Rótulo

O `Radio` não tem rótulo. Ao compor com um `Text`, use `GiroRadioSpec.labelFontSize`, `labelFontWeight` e `GiroRadioSpec.of(context).labelColorDefault` (ou `labelColorDisabled`), separados por `GiroRadioSpec.labelGap`.

## Diferença do React

O círculo tem 18 px (no React, 20), medida fixa do Material. Decidido: fica o `Radio` do Material, sem desenho próprio.
