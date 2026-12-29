import 'package:flutter/material.dart';

/// A família de texto do tema (a da marca, posta por `applyGiroTheme`), sem tamanho, peso nem
/// cor: o componente completa com `copyWith`.
TextStyle giroFont(BuildContext context) => giroFontOf(Theme.of(context).textTheme);

/// A família de texto de [textTheme], sem tamanho, peso nem cor.
///
/// Uma fonte de pacote (a Figtree vem no `flutter_giro`) chega como `packages/<pacote>/<família>`.
/// O estilo devolvido guarda o pacote à parte: com o nome já prefixado, o `Text` soma o pacote do
/// estilo padrão e procura `packages/<pacote>/packages/<pacote>/<família>`, que não existe, e a
/// fonte cai na do sistema.
TextStyle giroFontOf(TextTheme textTheme) {
  final body = textTheme.bodyMedium;
  final family = body?.fontFamily;
  final match = family == null ? null : _packaged.firstMatch(family);
  if (match == null) {
    return TextStyle(fontFamily: family, fontFamilyFallback: body?.fontFamilyFallback);
  }
  final package = match.group(1)!;
  final prefix = 'packages/$package/';
  return TextStyle(
    fontFamily: match.group(2),
    package: package,
    fontFamilyFallback: body?.fontFamilyFallback
        ?.map((f) => f.startsWith(prefix) ? f.substring(prefix.length) : f)
        .toList(),
  );
}

final _packaged = RegExp(r'^packages/([^/]+)/(.+)$');
