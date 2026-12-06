import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

// components.json diz a situação de cada componente do Giro no Flutter. O Hub e o MCP leem
// dele; este teste confere que ele bate com o código:
// - `giro`: o widget existe e é exportado pelo flutter_giro.dart; `replaces`, só aqui, lista os
//   widgets do Material que ele substitui;
// - `theme`: o applyGiroTheme dá tema ao widget do Material;
// - `material`: o applyGiroTheme não mexe no tema do widget (senão, a situação é `theme`).

/// O tema do Material de cada widget que aparece no components.json.
final Map<String, Object? Function(ThemeData)> _themeOf = {
  'Badge': (t) => t.badgeTheme,
  'Card': (t) => t.cardTheme,
  'Checkbox': (t) => t.checkboxTheme,
  'Chip': (t) => t.chipTheme,
  'DataTable': (t) => t.dataTableTheme,
  'Drawer': (t) => t.drawerTheme,
  'ListTile': (t) => t.listTileTheme,
  'MenuAnchor': (t) => t.menuTheme,
  'Radio': (t) => t.radioTheme,
  'SearchBar': (t) => t.searchBarTheme,
  'SegmentedButton': (t) => t.segmentedButtonTheme,
  'showDatePicker': (t) => t.datePickerTheme,
  'SnackBar': (t) => t.snackBarTheme,
  'Switch': (t) => t.switchTheme,
  'Tooltip': (t) => t.tooltipTheme,
};

const _statuses = {'giro', 'theme', 'material', 'missing'};

void main() {
  final json = jsonDecode(File('components.json').readAsStringSync()) as Map<String, dynamic>;
  final components = (json['components'] as Map<String, dynamic>).cast<String, Map<String, dynamic>>();
  final base = ThemeData.light();
  final giro = applyGiroTheme(base);

  // Código exportado pelo pacote, para achar as classes dos componentes `giro`.
  final exported = RegExp(r"^export '([^']+)'", multiLine: true)
      .allMatches(File('lib/flutter_giro.dart').readAsStringSync())
      .map((m) => File('lib/${m.group(1)}').readAsStringSync())
      .join('\n');

  test('cada componente tem uma situação conhecida, e widget quando existe no Flutter', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final status = entry['status'];
      expect(_statuses, contains(status), reason: '$name: situação "$status"');
      if (status != 'missing') expect(entry['widget'], isA<String>(), reason: '$name: falta o widget');
    }
  });

  test('replaces (os widgets do Material que o do Giro substitui; a revisão de Dart do MCP aponta) só em giro', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final replaces = entry['replaces'];
      if (replaces == null) continue;
      expect(entry['status'], 'giro', reason: '$name: replaces só vale para componente giro');
      expect(replaces, isA<List<dynamic>>().having((l) => l.isNotEmpty, 'não vazia', isTrue), reason: name);
      for (final material in replaces as List<dynamic>) {
        expect(material, matches(RegExp(r'^[A-Z]\w*$')), reason: '$name: "$material" não é nome de widget');
      }
    }
  });

  test('componente giro: o widget é exportado pelo flutter_giro.dart', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      if (entry['status'] != 'giro') continue;
      final widget = entry['widget'] as String;
      expect(exported.contains(RegExp('class $widget\\b')), isTrue, reason: '$name: $widget não é exportado');
    }
  });

  test('componente giro ou theme: README com exemplo em Dart na seção Uso (o MCP tira dali)', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final status = entry['status'];
      final readme = entry['readme'] as String?;
      if (status == 'giro' || status == 'theme') expect(readme, isNotNull, reason: '$name: falta o readme');
      if (readme == null) continue;
      final file = File(readme);
      expect(file.existsSync(), isTrue, reason: '$name: $readme não existe');
      final uso = RegExp(r'^## Uso\s*$([\s\S]*?)(?=^## |\z)', multiLine: true).firstMatch(file.readAsStringSync())?.group(1);
      expect(uso, contains('```dart'), reason: '$name: $readme sem exemplo em Dart na seção Uso');
    }
  });

  test('componente theme: o applyGiroTheme dá tema ao widget; material: não mexe', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final status = entry['status'];
      if (status != 'theme' && status != 'material') continue;
      final widget = entry['widget'] as String;
      final themeOf = _themeOf[widget];
      if (themeOf == null) {
        expect(status, 'material', reason: '$name: $widget sem tema no Material; inclua em _themeOf se tiver');
        continue;
      }
      final themed = themeOf(giro) != themeOf(base);
      if (status == 'theme') {
        expect(themed, isTrue, reason: '$name: situação theme, mas o applyGiroTheme não tem tema para $widget');
      } else {
        expect(themed, isFalse, reason: '$name: o applyGiroTheme tem tema para $widget; a situação é theme');
      }
    }
  });
}
