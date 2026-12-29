# Switch

Tema do `Switch` do Material. Não há componente próprio: o `applyGiroTheme` dá o visual do Giro ao widget, com a API e o comportamento do Flutter.

## Tokens e tema

Os valores vêm do `GiroSwitchSpec` (gerado de `packages/tokens/src/components`) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `switch_theme.dart` (`giroSwitchTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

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

## Notas

**Borda só desligado.** A borda só aparece com o switch desligado.

**Foco.** O foco aparece como o halo do Material em volta do polegar, na cor do anel de foco do Giro.

**Tamanho.** O switch tem 52 × 32, medida fixa do Material.

**Valor.** O valor fica no estado do app (`value` e `onChanged`).
