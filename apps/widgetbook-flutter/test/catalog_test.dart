import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:widgetbook/widgetbook.dart';
import 'package:widgetbook_flutter/docs/usage_story.dart';
import 'package:widgetbook_flutter/generated/catalog.g.dart';
import 'package:widgetbook_flutter/main.dart';

/// O catálogo (`packages/flutter/components.json`) é a fonte: o Hub e o MCP abrem o Widgetbook pelo
/// caminho `widgetbook` de cada componente. Este teste garante que o caminho existe e que o
/// componente abre no Playground, seguido do Uso e das Variações.
void main() {
  final catalog = (jsonDecode(File('../../packages/flutter/components.json').readAsStringSync())
          as Map<String, dynamic>)['components'] as Map<String, dynamic>;
  final root = WidgetbookRoot(children: giroDirectories());
  final category = root.children!.firstWhere((node) => node.name == 'Componentes');
  final components = {for (final node in category.children!) node.name: node};
  final useCases = {for (final node in root.leaves.whereType<WidgetbookUseCase>()) node.path};

  final expected = {
    for (final entry in catalog.entries)
      if ((entry.value as Map<String, dynamic>)['status'] != 'missing') entry.key: entry.value as Map<String, dynamic>,
  };

  test('fora do Hub publicado, o link vai para o card no site do Hub', () {
    expect(hubLink('DatePicker').toString(), '$giroHub/componentes#datepicker');
  });

  test('"Componentes" tem exatamente os componentes do catálogo', () {
    expect(components.keys.toSet(), expected.keys.toSet());
  });

  for (final MapEntry(key: name, value: info) in expected.entries) {
    test('$name abre no Playground', () {
      final first = components[name]?.children?.first;
      expect(first?.name, 'Playground');
      expect(info['widgetbook'], first?.path);
      expect(useCases, contains(info['widgetbook']));
    });

    test('$name tem Playground, Uso e Variações, nessa ordem', () {
      final stories = components[name]?.children?.map((node) => node.name).take(3).toList();
      expect(stories, ['Playground', 'Uso', 'Variações']);
      expect(giroDocs[name]?.widget, info['widget']);
    });
  }
}
