import 'dart:convert';
import 'dart:io';

import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

// components.json diz a situação de cada componente do Giro no Flutter. O Hub e o MCP leem
// dele; este teste confere que ele bate com o código:
// - `giro`: o widget existe e é exportado pelo flutter_giro.dart;
// - `theme`: o applyGiroTheme dá tema ao widget do Material;
// - `material`: o applyGiroTheme não mexe no tema do widget (senão, a situação é `theme`).
// `replaces` (em `giro` e `theme`) lista os widgets do Material que o componente substitui, e
// `hidden`, os que o Giro não usa: o flutter_giro.dart reexporta o Material sem todos eles.
// `replacedBy` diz o widget do Giro de um substituído, quando não é o `widget` do componente.
// `flutterOnly: true` marca o componente do Giro que só existe no Flutter, próprio (`giro`) ou um widget
// do Material com o tema do Giro (`theme`); o Hub o mostra sem React.
// a lista `flutterOnly` da raiz são os widgets do Material que o Giro ainda vai integrar.

/// O tema do Material de cada widget que aparece no components.json.
final Map<String, Object? Function(ThemeData)> _themeOf = {
  'AppBar': (t) => t.appBarTheme,
  'Badge': (t) => t.badgeTheme,
  'Card': (t) => t.cardTheme,
  'Checkbox': (t) => t.checkboxTheme,
  'Chip': (t) => t.chipTheme,
  'DataTable': (t) => t.dataTableTheme,
  'Divider': (t) => t.dividerTheme,
  'Drawer': (t) => t.drawerTheme,
  'LinearProgressIndicator': (t) => t.progressIndicatorTheme,
  'ListTile': (t) => t.listTileTheme,
  'MenuAnchor': (t) => t.menuTheme,
  'NavigationBar': (t) => t.navigationBarTheme,
  'NavigationDrawer': (t) => t.navigationDrawerTheme,
  'NavigationRail': (t) => t.navigationRailTheme,
  'Radio': (t) => t.radioTheme,
  'SearchBar': (t) => t.searchBarTheme,
  'SegmentedButton': (t) => t.segmentedButtonTheme,
  'showDatePicker': (t) => t.datePickerTheme,
  'Slider': (t) => t.sliderTheme,
  'showTimePicker': (t) => t.timePickerTheme,
  'SnackBar': (t) => t.snackBarTheme,
  'TabBar': (t) => t.tabBarTheme,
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
  final library = File('lib/flutter_giro.dart').readAsStringSync();
  final exported = RegExp(r"^export '(src/[^']+)'", multiLine: true)
      .allMatches(library)
      .map((m) => File('lib/${m.group(1)}').readAsStringSync())
      .join('\n');

  test('cada componente tem uma situação conhecida, e widget quando existe no Flutter', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final status = entry['status'];
      expect(_statuses, contains(status), reason: '$name: situação "$status"');
      if (status != 'missing') expect(entry['widget'], isA<String>(), reason: '$name: falta o widget');
    }
  });

  test('replaces (os widgets do Material que o do Giro substitui; a revisão de Dart do MCP aponta) só em giro ou theme', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final replaces = entry['replaces'];
      if (replaces == null) continue;
      expect(entry['status'], anyOf('giro', 'theme'), reason: '$name: replaces só vale para componente giro ou theme');
      expect(replaces, isA<List<dynamic>>().having((l) => l.isNotEmpty, 'não vazia', isTrue), reason: name);
      for (final material in replaces as List<dynamic>) {
        expect(material, matches(RegExp(r'^[A-Za-z]\w*$')), reason: '$name: "$material" não é nome de widget nem de função');
      }
    }
  });

  test('replacedBy aponta, para um substituído, um widget do Giro que o flutter_giro exporta', () {
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final replacedBy = entry['replacedBy'] as Map<String, dynamic>?;
      if (replacedBy == null) continue;
      for (final MapEntry(key: material, value: giro) in replacedBy.entries) {
        expect(entry['replaces'], contains(material), reason: '$name: $material não está no replaces');
        expect(exported, contains('class $giro '), reason: '$name: $giro não é exportado pelo flutter_giro');
      }
    }
  });

  test('o flutter_giro.dart reexporta o Material sem os substituídos (replaces) e os ocultos (hidden)', () {
    final expected = <String>{
      ...(json['hidden'] as List<dynamic>).cast<String>(),
      for (final entry in components.values) ...((entry['replaces'] as List<dynamic>?) ?? const []).cast<String>(),
    };
    final hide = RegExp(r"export 'package:flutter/material\.dart'\s+hide([^;]+);").firstMatch(library);
    expect(hide, isNotNull, reason: 'o flutter_giro.dart não reexporta o Material com hide');
    final hidden = hide!.group(1)!.split(',').map((name) => name.trim()).where((name) => name.isNotEmpty).toSet();
    expect(hidden, expected);
  });

  test('só no Flutter: componente giro ou theme, fora da lista do que falta integrar', () {
    final toIntegrate = (json['flutterOnly'] as List<dynamic>).cast<String>();
    for (final MapEntry(key: name, value: entry) in components.entries) {
      final only = entry['flutterOnly'];
      if (only == null) continue;
      expect(only, isTrue, reason: '$name: flutterOnly é true ou não aparece');
      expect(entry['status'], anyOf('giro', 'theme'), reason: '$name: só no Flutter, o componente é do Giro ou tem o tema dele');
      expect(toIntegrate, isNot(contains(name)), reason: '$name: já integrado, sai da lista flutterOnly da raiz');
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
