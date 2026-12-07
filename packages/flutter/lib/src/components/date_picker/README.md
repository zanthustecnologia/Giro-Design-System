# Seletor de data

Tema dos seletores de data do Material. Não há componente próprio: `showDatePicker` e `showDateRangePicker` saem com o Giro pelo `applyGiroTheme`, com a API e o comportamento nativos do Flutter. O seletor de hora (`showTimePicker`) tem o README dele, em `lib/src/components/time_picker/README.md`.

## Tokens e tema

As cores e medidas vêm do `GiroCalendarSpec` (o calendário) e do `GiroDialogSpec` (a caixa), gerados de `packages/tokens/src/components`, e seguem o tema claro ou escuro e a marca do produto. O tema do Material é montado em `lib/src/components/date_picker/date_picker_theme.dart` (`giroDatePickerTheme` e `giroTimePickerTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
final data = await showDatePicker(
  context: context,
  firstDate: DateTime(2020),
  lastDate: DateTime(2030),
);
```

## Período

Para escolher um início e um fim, use o `showDateRangePicker`, que devolve um `DateTimeRange`. No celular, ele abre na tela inteira, com o botão de fechar e o de salvar no topo; os dias entre o início e o fim ficam com o fundo `rangeBackground`.

```dart
final periodo = await showDateRangePicker(
  context: context,
  helpText: 'Período do relatório',
  firstDate: DateTime(2020),
  lastDate: DateTime(2030),
  switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
  switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
);
if (periodo != null) filtrar(periodo.start, periodo.end);
```

O `initialDateRange` marca um período ao abrir. Os parâmetros de limite, de digitação e de idioma são os mesmos do `showDatePicker`.

## O que o tema define

| Parte | Token |
| --- | --- |
| Fundo, borda e raio | `GiroCalendarSpec.background`, `GiroDialogSpec.border` e `GiroDialogSpec.radius` |
| Cabeçalho (a data escolhida) | o título do diálogo (`GiroDialogSpec.titleFontSize` e `titleFontWeight`) |
| Dias da semana e texto de ajuda | `GiroCalendarSpec.weekdayFontSize` e `weekdayFontWeight` |
| Dia escolhido | `selectedBackground` e `selectedColor` |
| Hoje | `todayColor`, com borda `selectedBorder` |
| Intervalo | `rangeBackground` |

## Decisões

**Por que o cabeçalho usa o título do diálogo?**
O Material usa o `headlineLarge` no cabeçalho. Na caixa estreita do seletor, o título grande e em negrito quebra a linha ("Sáb., 5 de / dez."). O título do diálogo do Giro cabe e tem a mesma hierarquia dos outros diálogos.

## Ícones

O ícone que troca o calendário pela digitação (e o relógio pelo teclado) é parâmetro do `showDatePicker` e do `showTimePicker`, e não do tema. Passe os Fluent:

```dart
showDatePicker(
  context: context,
  firstDate: DateTime(2020),
  lastDate: DateTime(2030),
  switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
  switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
);
```

As setas de mês e a seta do ano são fixas no Material: ficam com os ícones dele.

## Notas

**Diálogo.** O calendário abre num diálogo, pelo `showDatePicker`, que devolve a data escolhida.

**Parâmetros.** O `helpText` é o título do diálogo; o `initialDate`, a data de partida; o `firstDate` e o `lastDate`, os limites; o `initialEntryMode: DatePickerEntryMode.inputOnly` abre direto na digitação. O idioma é o do app (`localizationsDelegates` com o `flutter_localizations`) ou o `locale` do `showDatePicker`.

**Campo de data.** O diálogo abre no centro. Para um campo, monte o `GiroTextField` com um botão que abre o `showDatePicker`.
