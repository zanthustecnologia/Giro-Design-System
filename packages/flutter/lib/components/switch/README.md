# Switch

## Visao geral

Este diretorio contem o tema do componente Switch do Giro no Flutter. Nenhum wrapper customizado foi criado. A identidade visual do design system e aplicada exclusivamente via `SwitchThemeData` dentro de `applyGiroTheme()`, preservando 100% da API e do comportamento nativo do widget `Switch` do Flutter Material 3.

---

## Tokens e tema

Os valores vêm do `GiroSwitchSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/switch/switch_theme.dart` (`giroSwitchTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
// Estado controlado pelo pai
bool _enabled = false;

Switch(
  value: _enabled,
  onChanged: (v) => setState(() => _enabled = v),
)
```

```dart
// Desabilitado
Switch(
  value: false,
  onChanged: null,
)
```

```dart
// Desabilitado e ligado
Switch(
  value: true,
  onChanged: null,
)
```

---

## Estados

| Estado | Track | Thumb |
|---|---|---|
| Desligado | `backgroundDefault` com borda `border` | `thumbBackgroundDefault` |
| Desligado + hover | `backgroundHover` | `thumbBackgroundDefault` |
| Ligado | `backgroundChecked`, sem borda | `thumbBackgroundChecked` |
| Ligado + hover | `backgroundCheckedHover` | `thumbBackgroundChecked` |
| Desabilitado | `backgroundDisabled`; ligado, `backgroundCheckedDisabled` | o mesmo do estado |
| Foco e pressionado | Halo `focusOutlineColor` na opacidade de pressionado | — |

---

## Decisoes de design

**Por que sem wrapper?**
O `Switch` nativo do Flutter tem uma API minimal (`value`, `onChanged`). Nao ha variantes, slots ou composicao necessaria. A identidade visual e garantida 100% pelo tema.

**Borda só desligado**
Como no React, a borda (`border`) só aparece com o switch desligado: `trackOutlineColor` devolve transparente quando ele está ligado.

**Halo de foco**
O Flutter não tem o `outline` do CSS no switch: o foco aparece como o halo do Material (`overlayColor`) ao redor do polegar, na cor do anel de foco do Giro.
