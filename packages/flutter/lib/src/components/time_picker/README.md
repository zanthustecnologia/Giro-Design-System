# TimePicker

Seletor de hora num diálogo: o relógio para tocar ou os campos para digitar a hora e o minuto. É o `showTimePicker` do Material com o tema do Giro, pelo `applyGiroTheme`, com a API e o comportamento do Flutter. Só existe no Flutter.

## Tokens e tema

O seletor de hora usa as cores e medidas do calendário (`GiroCalendarSpec`) e a caixa do diálogo (`GiroDialogSpec`), gerados de `packages/tokens/src/components`, como o seletor de data. O tema do Material é montado em `lib/src/components/date_picker/date_picker_theme.dart` (`giroTimePickerTheme`) e aplicado pelo `applyGiroTheme`. Para mudar um valor, mude o JSON dos tokens e rode `pnpm --filter @giro-ds/tokens build`.

## Uso

```dart
final hora = await showTimePicker(
  context: context,
  helpText: 'Horário de entrega',
  initialTime: TimeOfDay.now(),
  switchToInputEntryModeIcon: const Icon(FluentIcons.keyboard_24_regular),
  switchToTimerEntryModeIcon: const Icon(FluentIcons.clock_24_regular),
);
if (hora != null) agendar(hora);
```

## Visual

| Parte | Token |
| --- | --- |
| Fundo, borda e raio | `GiroCalendarSpec.background`, `GiroDialogSpec.border` e `GiroDialogSpec.radius` |
| Texto de ajuda | `GiroCalendarSpec.weekdayFontSize` e `weekdayFontWeight` |
| Hora e minuto, AM/PM escolhidos | `rangeBackground` |
| Relógio | fundo `surfaceSunken`, ponteiro `selectedBackground`, número escolhido `selectedColor` |
| Ícone de troca (relógio e teclado) | `iconSecondary` |

## Decisões

**Por que o AM/PM usa a marca?**
O Material pinta o período escolhido com a cor terciária, que o Giro não tem. O `applyGiroTheme` põe a marca na terciária, e o seletor usa o fundo de marca suave, o mesmo do intervalo de datas.

## Notas

**24 horas.** O formato vem do idioma do app: com o `flutter_localizations` e o `pt-BR`, o relógio já sai em 24 horas, sem AM/PM. Para forçar, passe o `builder` com o `alwaysUse24HourFormat`:

```dart
showTimePicker(
  context: context,
  initialTime: TimeOfDay.now(),
  builder: (context, child) => MediaQuery(
    data: MediaQuery.of(context).copyWith(alwaysUse24HourFormat: true),
    child: child!,
  ),
);
```

**Relógio ou digitação.** O `initialEntryMode: TimePickerEntryMode.input` abre nos campos, melhor com teclado físico; as versões `dialOnly` e `inputOnly` não deixam trocar.

**Ícones.** O ícone que troca o relógio pelo teclado é parâmetro do `showTimePicker`, não do tema: passe os Fluent (`keyboard_24_regular` e `clock_24_regular`), como no exemplo.

**Data e hora.** Para uma data, use o `showDatePicker` (DatePicker). Para data e hora juntas, abra um depois do outro.
