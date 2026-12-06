import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_giro/src/tokens/giro_css_values.dart';
import 'package:flutter_giro/src/tokens/giro_tokens.dart';
import 'package:flutter_test/flutter_test.dart';

// Os tokens do Dart e o CSS saem do mesmo JSON, por geradores diferentes. Este teste lê o
// CSS gerado (packages/tokens/build/css), resolve os var() como o navegador e confere cada
// token do Dart: mesmo valor no claro, no escuro e com todas as cores da marca trocadas.

const _cssDir = '../tokens/build/css';

Map<String, String> _read(String file) {
  final text = File('$_cssDir/$file').readAsStringSync();
  return {
    for (final m in RegExp(r'(--[a-z0-9-]+):\s*([^;]+);').allMatches(text)) m[1]!: m[2]!.trim(),
  };
}

final _core = _read('core.css');
final _semantic = _read('semantic.css');
final _components = _read('components.css');
final _dark = _read('themes/dark.css');

/// Os var() resolvidos no `<html>`: claro, ou escuro com `data-theme="dark"`, mais a marca.
String Function(String) _resolver({bool dark = false, Map<String, String> brand = const {}}) {
  final vars = {..._core, ..._semantic, ..._components, if (dark) ..._dark, ...brand};
  String resolve(String name) {
    final value = vars[name];
    if (value == null) fail('$name não existe no CSS');
    final ref = RegExp(r'^var\((--[a-z0-9-]+)\)$').firstMatch(value);
    return ref == null ? value : resolve(ref[1]!);
  }

  return resolve;
}

int _argb(String css) {
  final hex = css.substring(1);
  return int.parse('${hex.length == 8 ? hex.substring(6) : 'FF'}${hex.substring(0, 6)}', radix: 16);
}

// 100% (redondo) vira 9999 no Dart: um raio maior que o lado dá círculo ou pílula.
double _number(String css) => css == '100%' ? 9999 : double.parse(css.replaceAll(RegExp(r'(px|em)$'), ''));

List<double> _numbers(String css) => RegExp(r'-?\d*\.?\d+').allMatches(css).map((m) => double.parse(m[0]!)).toList();

void _expectSame(String name, Object dart, String css) {
  final reason = '$name: Dart $dart, CSS $css';
  switch (dart) {
    case final Color c:
      expect(c.toARGB32(), _argb(css), reason: reason);
    case final double d:
      expect(d, _number(css), reason: reason);
    case final FontWeight w:
      expect(w.value, int.parse(css), reason: reason);
    case final String s:
      expect(s, css.split(',').first.replaceAll(RegExp('["\']'), '').trim(), reason: reason);
    case final Duration d:
      expect('${d.inMilliseconds}ms', css, reason: reason);
    case final Cubic c:
      expect([c.a, c.b, c.c, c.d], _numbers(css), reason: reason);
    case final List<BoxShadow> shadows:
      final parts = css.split(',');
      expect(shadows.length, parts.length, reason: reason);
      for (var i = 0; i < shadows.length; i++) {
        final s = shadows[i];
        final [x, y, blur, spread, ...] = _numbers(parts[i].split('#').first);
        expect([s.offset.dx, s.offset.dy, s.blurRadius, s.spreadRadius], [x, y, blur, spread], reason: reason);
        expect(s.color.toARGB32(), _argb('#${parts[i].split('#').last.trim()}'), reason: reason);
      }
    default:
      fail('$name: tipo ${dart.runtimeType} sem comparação');
  }
}

void main() {
  test('todo token do CSS tem um token no Dart, e vice-versa', () {
    // A família tipográfica é da marca: no Flutter vem do tema (textTheme), não de um token.
    final css = {..._core.keys.where((k) => k.startsWith('--color-')), ..._semantic.keys, ..._components.keys}
      ..removeWhere((name) => name.contains('font-family'));
    final dart = giroCssValues(const GiroPalette(), GiroColorScheme.light()).keys.toSet();

    expect(css.difference(dart), isEmpty, reason: 'no CSS e não no Dart');
    expect(dart.difference(css), isEmpty, reason: 'no Dart e não no CSS');
  });

  test('tema claro: mesmos valores do CSS', () {
    final resolve = _resolver();
    giroCssValues(const GiroPalette(), GiroColorScheme.light()).forEach((name, value) => _expectSame(name, value, resolve(name)));
  });

  test('tema escuro: mesmos valores do CSS com data-theme="dark"', () {
    final resolve = _resolver(dark: true);
    giroCssValues(const GiroPalette(), GiroColorScheme.dark()).forEach((name, value) => _expectSame(name, value, resolve(name)));
  });

  test('marca do produto: com todas as cores trocadas, o Dart segue as mesmas referências do CSS', () {
    // Uma cor diferente para cada token core: um papel que aponte para outro tom falha.
    final names = _core.keys.where((k) => k.startsWith('--color-')).toList();
    final brand = {for (var i = 0; i < names.length; i++) names[i]: '#${(i + 1).toRadixString(16).padLeft(6, '0')}'};
    final palette = giroPaletteFromCss((name) => Color(_argb(brand[name]!)));

    for (final dark in [false, true]) {
      final resolve = _resolver(dark: dark, brand: brand);
      final colors = dark ? GiroColorScheme.dark(palette) : GiroColorScheme.light(palette);
      giroCssValues(palette, colors).forEach((name, value) => _expectSame('$name (${dark ? 'escuro' : 'claro'})', value, resolve(name)));
    }
  });
}
