import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  for (final base in [ThemeData.light(), ThemeData.dark()]) {
    testWidgets('Divider (${base.brightness.name}): cor, espessura e espaço dos tokens', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: applyGiroTheme(base),
          home: const Scaffold(
            body: Column(
              children: [
                Divider(),
                SizedBox(height: 40, child: Row(children: [VerticalDivider()])),
              ],
            ),
          ),
        ),
      );
      final context = tester.element(find.byType(Divider));
      final s = GiroDividerSpec.of(context);
      final theme = DividerTheme.of(context);

      expect(theme.color, s.color);
      expect(theme.thickness, GiroDividerSpec.thickness);
      expect(theme.space, GiroDividerSpec.space);

      expect(tester.getSize(find.byType(Divider)).height, GiroDividerSpec.space);
      expect(tester.getSize(find.byType(VerticalDivider)).width, GiroDividerSpec.space);

      final line = tester.widget<Container>(
        find.descendant(of: find.byType(Divider), matching: find.byType(Container)),
      );
      final border = (line.decoration! as BoxDecoration).border! as Border;
      expect(border.bottom.color, s.color);
      expect(border.bottom.width, GiroDividerSpec.thickness);
    });
  }
}
