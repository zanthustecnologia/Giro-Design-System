import 'dart:convert';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

// A Figtree vai no pacote (pubspec.yaml, `fonts:`), com os pesos que o Giro usa. No app, a
// família fica registrada como packages/flutter_giro/Figtree; aqui, no próprio pacote, como Figtree.
const _weights = [400, 500, 600, 700];

void main() {
  test('a Figtree está declarada com cada peso, e cada arquivo existe', () async {
    TestWidgetsFlutterBinding.ensureInitialized();
    final manifest = jsonDecode(await rootBundle.loadString('FontManifest.json')) as List<dynamic>;
    final family = manifest.cast<Map<String, dynamic>>().firstWhere((f) => f['family'] == 'Figtree');
    final fonts = (family['fonts'] as List<dynamic>).cast<Map<String, dynamic>>();

    expect(fonts.map((f) => f['weight']), unorderedEquals(_weights));
    for (final font in fonts) {
      final data = await rootBundle.load(font['asset'] as String);
      expect(data.lengthInBytes, greaterThan(0), reason: '${font['asset']} vazio');
    }
  });
}
