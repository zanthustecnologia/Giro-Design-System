import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:google_fonts/google_fonts.dart';

// A Figtree vai no pacote (pubspec.yaml, fonts/). O google_fonts procura nos
// assets um arquivo terminado em Figtree-<Peso>.ttf antes de tentar baixar.
final _weights = {
  FontWeight.w400: 'Regular',
  FontWeight.w500: 'Medium',
  FontWeight.w600: 'SemiBold',
  FontWeight.w700: 'Bold',
};

void main() {
  testWidgets('cada peso da Figtree está nos assets do pacote', (tester) async {
    final manifest = (await tester.runAsync(() => AssetManifest.loadFromAssetBundle(rootBundle)))!;
    final assets = manifest.listAssets();

    for (final name in _weights.values) {
      expect(assets.where((a) => a.endsWith('Figtree-$name.ttf')), isNotEmpty, reason: 'falta Figtree-$name.ttf');
    }
  });

  testWidgets('a Figtree carrega sem baixar', (tester) async {
    GoogleFonts.config.allowRuntimeFetching = false;

    final styles = [for (final weight in _weights.keys) GoogleFonts.getFont('Figtree', fontWeight: weight)];

    // Sem o arquivo, o carregamento não termina: o prazo transforma isso em falha.
    await tester.runAsync(() => GoogleFonts.pendingFonts(styles).timeout(const Duration(seconds: 10)));
  });
}
