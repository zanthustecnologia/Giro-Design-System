import 'package:flutter/material.dart';

import '../tokens/giro_brand.dart';
import '../tokens/giro_tokens.dart';

/// Um par do contrato de marca abaixo de [giroBrandMinContrast].
typedef GiroBrandContrastIssue = ({String scale, String label, Brightness brightness, double ratio});

/// Contraste WCAG 2.x entre duas cores (de 1 a 21).
double giroContrast(Color a, Color b) {
  final [x, y] = [a.computeLuminance(), b.computeLuminance()]..sort();
  return (y + 0.05) / (x + 0.05);
}

/// Os pares do contrato de marca que [brand] não sustenta, nos dois temas. É a mesma conferência
/// do Playground de temas do Hub; use num teste do app para travar a marca:
///
/// ```dart
/// test('a marca passa no contraste', () {
///   expect(giroBrandContrastIssues(minhaMarca), isEmpty);
/// });
/// ```
///
/// Um par `both` vale no claro e, se a marca tiver valores próprios para o escuro, também no
/// escuro (sem eles, o escuro repete o claro).
List<GiroBrandContrastIssue> giroBrandContrastIssues(GiroBrand brand) => [
      for (final brightness in const [Brightness.light, Brightness.dark])
        ..._issues(brand, brightness),
    ];

Iterable<GiroBrandContrastIssue> _issues(GiroBrand brand, Brightness brightness) sync* {
  final p = brand.palette(brightness);
  final c = brightness == Brightness.dark ? GiroColorScheme.dark(p) : GiroColorScheme.light(p);
  for (final check in giroBrandChecks) {
    final applies = switch (check.theme) {
      'both' => brightness == Brightness.light || brand.dark != null,
      final theme => theme == brightness.name,
    };
    if (!applies) continue;
    final ratio = giroContrast(check.foreground(p, c), check.background(p, c));
    if (ratio < giroBrandMinContrast) {
      yield (scale: check.scale, label: check.label, brightness: brightness, ratio: ratio);
    }
  }
}

final _reported = <(GiroBrand, Brightness)>{};

/// Em debug, avisa no console (uma vez por marca e tema) os pares reprovados.
void debugReportGiroBrandContrast(GiroBrand brand, Brightness brightness) {
  if (!_reported.add((brand, brightness))) return;
  final issues = giroBrandContrastIssues(brand).where((i) => i.brightness == brightness);
  if (issues.isEmpty) return;
  final theme = brightness == Brightness.dark ? 'escuro' : 'claro';
  final min = giroBrandMinContrast.toStringAsFixed(1).replaceAll('.', ',');
  debugPrint([
    'flutter_giro: a marca não passa no contraste mínimo ($min:1) no tema $theme.',
    for (final i in issues)
      '  ${i.scale} · ${i.label}: ${i.ratio.toStringAsFixed(2).replaceAll('.', ',')}:1',
    'Ajuste a marca no Playground de temas do Hub e exporte o giro_brand.dart de novo.',
  ].join('\n'));
}
