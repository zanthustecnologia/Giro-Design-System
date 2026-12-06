import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:widgetbook_flutter/main.dart';

void main() {
  testWidgets('abre na página inicial do Giro', (WidgetTester tester) async {
    tester.view.physicalSize = const Size(1600, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);

    await tester.pumpWidget(const WidgetbookApp());
    await tester.pump(const Duration(milliseconds: 500));

    expect(find.text('Giro no Flutter'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
