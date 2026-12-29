import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _open(WidgetTester tester, ThemeData base, {TimePickerEntryMode mode = TimePickerEntryMode.dial}) async {
  await tester.pumpWidget(
    MaterialApp(
      theme: applyGiroTheme(base),
      home: Builder(
        builder:
            (context) => Scaffold(
              body: GiroButton(
                text: 'Abrir',
                onPressed:
                    () => showTimePicker(
                      context: context,
                      initialTime: const TimeOfDay(hour: 14, minute: 30),
                      initialEntryMode: mode,
                      switchToInputEntryModeIcon: const Icon(FluentIcons.keyboard_24_regular),
                      switchToTimerEntryModeIcon: const Icon(FluentIcons.clock_24_regular),
                      builder:
                          (context, child) => MediaQuery(
                            data: MediaQuery.of(context).copyWith(alwaysUse24HourFormat: true),
                            child: child!,
                          ),
                    ),
              ),
            ),
      ),
    ),
  );
  await tester.tap(find.text('Abrir'));
  await tester.pumpAndSettle();
}

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('TimePicker (${base.brightness.name}): a caixa e o relógio com as cores do calendário', (tester) async {
      await _open(tester, base);
      final context = tester.element(find.byType(TimePickerDialog));
      final s = GiroCalendarSpec.of(context);
      final theme = TimePickerTheme.of(context);

      expect(theme.backgroundColor, s.background);
      expect(theme.dialHandColor, s.selectedBackground);
      expect(theme.hourMinuteColor!, isA<WidgetStateColor>());
      expect(WidgetStateProperty.resolveAs(theme.hourMinuteColor!, {WidgetState.selected}), s.rangeBackground);
      expect(theme.entryModeIconColor, s.colors.iconSecondary);

      final box = tester.widget<Material>(
        find.descendant(of: find.byType(Dialog), matching: find.byType(Material)).first,
      );
      expect(box.color, s.background);
      final shape = box.shape! as RoundedRectangleBorder;
      expect(shape.side.color, GiroDialogSpec.of(context).border);

      // 24 horas, sem AM/PM, e o ícone Fluent de troca.
      expect(find.text('14'), findsOneWidget);
      expect(find.text('PM'), findsNothing);
      expect(find.byIcon(FluentIcons.keyboard_24_regular), findsOneWidget);
    });
  }

  testWidgets('TimePicker: a digitação abre nos campos e devolve a hora', (tester) async {
    await _open(tester, ThemeData.light(), mode: TimePickerEntryMode.input);
    expect(find.byIcon(FluentIcons.clock_24_regular), findsOneWidget);
    expect(find.byType(EditableText), findsNWidgets(2));
  });
}
