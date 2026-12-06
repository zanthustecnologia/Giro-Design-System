# Switch

Tema do `Switch` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroSwitchSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `switch_theme.dart` (`giroSwitchTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
bool _ligado = false;

Switch(
  value: _ligado,
  onChanged: (v) => setState(() => _ligado = v),
)

// Desabilitado
const Switch(value: true, onChanged: null)
```

Para ter rótulo e área de toque juntos, use o `SwitchListTile`, que também recebe o tema.

## Estados

| Estado | Trilho | Polegar |
| --- | --- | --- |
| Desligado | `backgroundDefault`, com borda `border` | `thumbBackgroundDefault` |
| Desligado, hover | `backgroundHover` | `thumbBackgroundDefault` |
| Ligado | `backgroundChecked`, sem borda | `thumbBackgroundChecked` |
| Ligado, hover | `backgroundCheckedHover` | `thumbBackgroundChecked` |
| Desabilitado | `backgroundDisabled`; ligado, `backgroundCheckedDisabled` | o do estado |
| Foco e pressionado | Halo `focusOutlineColor`, na opacidade de pressionado | — |

## Diferenças do React

**Borda só desligado.** Como no React, a borda só aparece com o switch desligado.

**Foco.** O Flutter não tem o `outline` do CSS no switch: o foco aparece como o halo do Material em volta do polegar, na cor do anel de foco do Giro.

**Tamanho.** O switch tem 52 × 32 (no React, 54 × 34), medida fixa do Material.

**Sem par no Flutter.** A `scale` (1, 1,5 ou 2) não existe no Flutter. O `name` e o `value` são do formulário HTML; no Flutter, o valor fica no estado do app.
