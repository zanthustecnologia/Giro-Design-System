import 'package:flutter/material.dart';

/// A família de texto do tema (a da marca, posta por `applyGiroTheme`), sem tamanho, peso nem
/// cor: o componente completa com `copyWith`.
TextStyle giroFont(BuildContext context) {
  final body = Theme.of(context).textTheme.bodyMedium;
  return TextStyle(fontFamily: body?.fontFamily, fontFamilyFallback: body?.fontFamilyFallback);
}
