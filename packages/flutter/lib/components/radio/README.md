# Radio

## Visao geral

Este diretorio contem o tema do componente Radio do Giro no Flutter. Nenhum wrapper customizado foi criado. A identidade visual do design system e aplicada exclusivamente via `RadioThemeData` dentro de `applyGiroTheme()`, preservando 100% da API e do comportamento nativo do widget `Radio` do Flutter Material 3.

---

## Tokens e tema

Os valores vêm do `GiroRadioSpec` (gerado de `packages/tokens/src/components`, os mesmos tokens do React) e as cores seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/radio/radio_theme.dart` (`giroRadioTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

O `Radio` nativo do Flutter requer gerenciamento de grupo pelo consumidor via `groupValue`.

```dart
// Grupo controlado pelo pai
int? _selected = 0;

Column(
  children: [
    Radio<int>(
      value: 0,
      groupValue: _selected,
      onChanged: (v) => setState(() => _selected = v),
    ),
    Radio<int>(
      value: 1,
      groupValue: _selected,
      onChanged: (v) => setState(() => _selected = v),
    ),
    Radio<int>(
      value: 2,
      groupValue: _selected,
      onChanged: (v) => setState(() => _selected = v),
    ),
  ],
)
```

```dart
// Desabilitado (com item selecionado)
Radio<int>(
  value: 0,
  groupValue: 0,
  onChanged: null,
)
```

```dart
// Com strings como valor
String? _selected = 'sp';

Radio<String>(
  value: 'sp',
  groupValue: _selected,
  onChanged: (v) => setState(() => _selected = v),
)
```

---

## Estados

| Estado | Descricao |
|---|---|
| Desmarcado | Círculo vazio, borda `borderDefault` |
| Marcado | Anel e ponto `indicatorBackgroundDefault` |
| Desabilitado | `borderDisabled`; marcado, `indicatorBackgroundDisabled` |
| Hover e foco | Área de toque redonda com `wrapperBackgroundHover` |
| Pressionado | Área de toque redonda com `wrapperBackgroundPressed` |

---

## Decisoes de design

**Por que sem wrapper?**
O `Radio<T>` nativo do Flutter tem uma API simples e bem definida. O gerenciamento de grupo (`groupValue`) e responsabilidade do consumidor, o que e o comportamento correto — o componente nao deve assumir estado de grupo. A identidade visual e garantida 100% pelo tema.

**Por que generico `Radio<T>`?**
O Flutter usa generics para garantir type safety entre `value` e `groupValue`. Qualquer tipo pode ser usado (`int`, `String`, enum), desde que `value` e `groupValue` sejam do mesmo tipo `T`.

**Label e responsabilidade do consumidor**
O `Radio` nativo nao inclui label. Cabe ao consumidor compor o `Radio` com um `Text` usando `GiroRadioSpec.labelFontSize`, `labelFontWeight` e `GiroRadioSpec.of(context).labelColorDefault` (ou `labelColorDisabled`), separados por `GiroRadioSpec.labelGap`.
