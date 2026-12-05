# Checkbox

## Visao geral

Este diretorio contem o tema do componente Checkbox do Giro no Flutter. Nenhum wrapper customizado foi criado. A identidade visual do design system e aplicada exclusivamente via `CheckboxThemeData` dentro de `applyGiroTheme()`, preservando 100% da API e do comportamento nativo do widget `Checkbox` do Flutter Material 3.

---

## Tokens e tema

Os valores vêm do `GiroCheckboxSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/checkbox/checkbox_theme.dart` (`giroCheckboxTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
// Estado controlado pelo pai
bool _checked = false;

Checkbox(
  value: _checked,
  onChanged: (v) => setState(() => _checked = v ?? false),
)
```

```dart
// Desabilitado
Checkbox(
  value: true,
  onChanged: null,
)
```

```dart
// Indeterminado (tristate)
bool? _value; // null = indeterminado

Checkbox(
  tristate: true,
  value: _value,
  onChanged: (v) => setState(() => _value = v),
)
```

---

## Estados

| Estado | Descricao |
|---|---|
| Desmarcado | Caixa vazia, borda `borderDefault` |
| Marcado | Fundo `backgroundChecked`, borda `borderChecked`, ícone `iconColor` |
| Indeterminado | Como o marcado, com traço no lugar do check (`tristate: true`, `value: null`) |
| Desabilitado | Borda `borderDisabled`; marcado, fundo `backgroundDisabled` |
| Hover e foco | Área de toque redonda com `wrapperBackgroundHover` |
| Pressionado | Área de toque redonda com `wrapperBackgroundPressed` |

---

## Decisoes de design

**Por que sem wrapper?**
O `Checkbox` nativo do Flutter tem uma API simples e bem definida (`value`, `onChanged`, `tristate`, `onChanged: null` para desabilitar). Criar um wrapper adicionaria indirection sem beneficio real. A identidade visual e garantida 100% pelo tema.

**Label e responsabilidade do consumidor**
O `Checkbox` nativo nao inclui label. Cabe ao consumidor compor o `Checkbox` com um `Text` usando `GiroCheckboxSpec.labelFontSize`, `labelFontWeight` e `GiroCheckboxSpec.of(context).labelColorDefault` (ou `labelColorDisabled`), separados por `GiroCheckboxSpec.gap`.
