# Checkbox

Tema do `Checkbox` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroCheckboxSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `checkbox_theme.dart` (`giroCheckboxTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
bool _aceito = false;

Checkbox(
  value: _aceito,
  onChanged: (v) => setState(() => _aceito = v ?? false),
)

// Desabilitado
const Checkbox(value: true, onChanged: null)

// Indeterminado: tristate, com value null
Checkbox(
  tristate: true,
  value: _todos, // bool?
  onChanged: (v) => setState(() => _todos = v),
)
```

Para ter rótulo e área de toque juntos, use o `CheckboxListTile`, que também recebe o tema.

## Estados

| Estado | Token |
| --- | --- |
| Desmarcado | Borda `borderDefault` |
| Marcado | Fundo `backgroundChecked`, borda `borderChecked`, ícone `iconColor` |
| Indeterminado | Como o marcado, com um traço no lugar do visto |
| Desabilitado | Borda `borderDisabled`; marcado, fundo `backgroundDisabled` |
| Hover e foco | Área de toque redonda com `wrapperBackgroundHover` |
| Pressionado | Área de toque redonda com `wrapperBackgroundPressed` |

## Rótulo

O `Checkbox` não tem rótulo. Ao compor com um `Text`, use `GiroCheckboxSpec.labelFontSize`, `labelFontWeight` e `GiroCheckboxSpec.of(context).labelColorDefault` (ou `labelColorDisabled`), separados por `GiroCheckboxSpec.gap`.

## Notas

**Tamanho.** A caixa tem 18 px, medida fixa do Material. Decidido: fica o `Checkbox` do Material, sem desenho próprio. A área de toque tem 40 px (`wrapperSize`).

**Estado.** O estado é o `value`; indeterminado é `value: null` com `tristate: true`. Com rótulo, use o `CheckboxListTile`, com o texto em `title`.
