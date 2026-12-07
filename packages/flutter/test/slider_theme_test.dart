import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('Slider (${base.brightness.name}): trilha, bolinha, halo e balão dos tokens', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: Scaffold(
            body: Column(
              children: [
                Slider(value: 0.4, onChanged: (_) {}),
                RangeSlider(values: const RangeValues(0.2, 0.6), onChanged: (_) {}),
              ],
            ),
          ),
        ),
      );
      final context = tester.element(find.byType(Slider));
      final s = GiroSliderSpec.of(context);
      final theme = SliderTheme.of(context);

      expect(theme.trackHeight, GiroSliderSpec.trackHeight);
      expect(theme.activeTrackColor, s.trackColorActive);
      expect(theme.inactiveTrackColor, s.trackColor);
      expect(theme.thumbColor, s.thumbColor);
      expect(theme.disabledThumbColor, s.thumbColorDisabled);
      expect(theme.overlayColor, s.haloColor);
      expect(theme.valueIndicatorColor, s.valueIndicatorBackground);
      expect(theme.valueIndicatorTextStyle!.color, s.valueIndicatorColor);
      expect(theme.valueIndicatorTextStyle!.fontSize, GiroSliderSpec.valueIndicatorFontSize);

      final thumb = theme.thumbShape! as RoundSliderThumbShape;
      expect(thumb.enabledThumbRadius * 2, GiroSliderSpec.thumbSize);
      expect(thumb.elevation, 0);
      expect((theme.overlayShape! as RoundSliderOverlayShape).overlayRadius * 2, GiroSliderSpec.haloSize);
      final rangeThumb = theme.rangeThumbShape! as RoundRangeSliderThumbShape;
      expect(rangeThumb.enabledThumbRadius * 2, GiroSliderSpec.thumbSize);

      // A área de toque é a do halo, na altura do componente do Giro.
      expect(tester.getSize(find.byType(Slider)).height, GiroSliderSpec.haloSize);
    });
  }

  testWidgets('Slider: as setas mudam o valor', (tester) async {
    var value = 0.5;
    await tester.pumpWidget(
      MaterialApp(
        theme: applyGiroTheme(ThemeData.light()),
        home: Scaffold(
          body: StatefulBuilder(
            builder:
                (context, setState) =>
                    Slider(value: value, divisions: 10, autofocus: true, onChanged: (v) => setState(() => value = v)),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    await tester.pumpAndSettle();
    expect(value, greaterThan(0.5));
  });
}
