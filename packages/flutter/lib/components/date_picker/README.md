# Seletores de data e hora

## Visao geral

Este diretorio contem o tema dos seletores de data e de hora do Material no Giro. Nenhum wrapper foi criado: `showDatePicker`, `showDateRangePicker` e `showTimePicker` saem com o Giro pelo `applyGiroTheme`, com a API e o comportamento nativos do Flutter.

---

## Tokens e tema

As cores e medidas vêm do `GiroCalendarSpec` (o calendário) e do `GiroDialogSpec` (a caixa), gerados de `packages/tokens/src/components`, os mesmos tokens do React, e seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/components/date_picker/date_picker_theme.dart` (`giroDatePickerTheme` e `giroTimePickerTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
final data = await showDatePicker(
  context: context,
  firstDate: DateTime(2020),
  lastDate: DateTime(2030),
);

final hora = await showTimePicker(
  context: context,
  initialTime: TimeOfDay.now(),
);
```

---

## O que o tema define

| Parte | Token |
|---|---|
| Fundo, borda e raio | `GiroCalendarSpec.background`, `GiroDialogSpec.border` e `GiroDialogSpec.radius` |
| Cabeçalho (a data escolhida) | o título do diálogo (`GiroDialogSpec.titleFontSize` e `titleFontWeight`) |
| Dias da semana e texto de ajuda | `GiroCalendarSpec.weekdayFontSize` e `weekdayFontWeight` |
| Dia escolhido | `selectedBackground` e `selectedColor` |
| Hoje | `todayColor`, com borda `selectedBorder` |
| Intervalo | `rangeBackground` |
| Hora e minuto, AM/PM escolhidos | `rangeBackground` |
| Ponteiro do relógio | `selectedBackground` |

---

## Decisoes de design

**Por que o cabeçalho usa o título do diálogo?**
O Material usa o `headlineLarge` no cabeçalho. Na caixa estreita do seletor, o título grande e em negrito quebra a linha ("Sáb., 5 de / dez."). O título do diálogo do Giro cabe e tem a mesma hierarquia dos outros diálogos.

**Por que o AM/PM usa a marca?**
O Material pinta o período escolhido com a cor terciária, que o Giro não tem. O `applyGiroTheme` põe a marca na terciária, e o seletor usa o fundo de marca suave, o mesmo do intervalo de datas.
