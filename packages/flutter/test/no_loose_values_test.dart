import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

// Cor e medida vêm dos tokens (lib/src/tokens, gerados). Este teste acusa valor solto no código
// escrito à mão: cor literal, cor do Material, ícone do Material e número. Comentários ficam de fora.
//
// Números permitidos em qualquer lugar: 0 e 1 (nada, um, proporção inteira) e 2 (metade).
// Outras exceções ficam aqui, cada uma com o motivo.
const _exceptions = {
  'lib/src/theme/giro_brand_contrast.dart': {
    '0.05': 'constante da fórmula de contraste da WCAG 2.x, não é medida de interface',
  },
  'lib/src/components/dialogs/giro_dialog.dart': {
    '1024': 'largura em que o diálogo fica compacto: media query no CSS, que não lê token',
    '0.5': 'altura máxima de metade da tela: 50vh no CSS, que não vira token',
  },
  'lib/src/components/drawer/giro_drawer.dart': {
    '768': 'largura em que o drawer ocupa a tela: media query no CSS, que não lê token',
  },
  'lib/src/components/toggle_button/toggle_button_theme.dart': {
    '40.0': 'altura mínima do TextButton do Material, de onde a densidade parte para dar a altura do token',
    '4.0': 'passo da densidade do Material (px por unidade)',
  },
  'lib/src/components/quantity/giro_quantity.dart': {
    '9999': 'máximo padrão do Quantity no React (maxValue = 9999): valor da prop, não token',
  },
  'lib/src/components/verification_code/giro_verification_code.dart': {
    '6': 'caixas do código no React (length = 6): valor da prop, não token',
  },
  'lib/src/components/file_upload/giro_file_upload.dart': {
    '18': 'caracteres do nome na miniatura no React (truncateFileName, maxChars = 18): regra do componente, não token',
    '3': 'traço e vão do border dashed dos navegadores (3x a espessura): o CSS não tem token para isso',
  },
  'lib/src/components/filter/giro_filter.dart': {
    '4': 'a busca aparece com mais de 4 itens, regra do Filter no React: comportamento, não token',
    '1900': 'limite do showDatePicker quando o app não passa mínimo: o calendário do React não tem limite',
    '2100': 'limite do showDatePicker quando o app não passa máximo: o calendário do React não tem limite',
  },
  'lib/src/components/table/giro_table_pagination.dart': {
    '10': 'opções de itens por página no React (pageSizeOptions = [10, 25, 50, 100]): valor da prop, não token',
    '25': 'opções de itens por página no React (pageSizeOptions): valor da prop, não token',
    '50': 'opções de itens por página no React (pageSizeOptions): valor da prop, não token',
    '100': 'opções de itens por página no React (pageSizeOptions): valor da prop, não token',
  },
  'lib/src/components/autocomplete/giro_autocomplete.dart': {
    '0.5': 'rola a lista até a sugestão marcada no meio (alignment do ensureVisible), como o Autocomplete do Material: posição, não medida',
  },
  'lib/src/components/toast/giro_toast.dart': {
    '5': 'tempo padrão do Toast no React (duration = 5000): valor da prop, não token',
  },
  'lib/src/components/list_item/giro_expansion_tile.dart': {
    '0.5': 'meia volta da seta ao abrir: rotate(180deg) no SCSS do React, ângulo e não medida',
  },
  'lib/src/components/dialogs/dialog_theme.dart': {
    '1.3': 'entrelinha da descrição: line-height 1.3 fixo no SCSS do React; a escala de entrelinha é em px',
  },
};

final _color = RegExp(r'Color\(0x|Colors\.(?!transparent\b)\w+');
// Os ícones do Giro são os Fluent (FluentIcons); os do Material (Icons) ficam de fora.
final _materialIcon = RegExp(r'(?<!Fluent)\bIcons\.\w+');
final _number = RegExp(r"(?<![\w.$'])\d+(\.\d+)?(?![\w'])");
const _allowed = {'0', '0.0', '1', '1.0', '2'};

void main() {
  test('o código escrito à mão não tem cor, medida nem ícone do Material solto', () {
    final found = <String>[];
    final files = Directory('lib')
        .listSync(recursive: true)
        .whereType<File>()
        .where((f) => f.path.endsWith('.dart'))
        .map((f) => f.path.replaceAll(r'\', '/'))
        .where((path) => !path.startsWith('lib/src/tokens/'));

    for (final path in files) {
      final allowed = _exceptions[path] ?? const {};
      final lines = File(path).readAsLinesSync();
      for (var i = 0; i < lines.length; i++) {
        final code = lines[i].split('//').first;
        for (final m in [..._color.allMatches(code), ..._materialIcon.allMatches(code)]) {
          found.add('$path:${i + 1}: ${m[0]}');
        }
        for (final m in _number.allMatches(code)) {
          if (_allowed.contains(m[0]) || allowed.containsKey(m[0])) continue;
          found.add('$path:${i + 1}: ${m[0]}');
        }
      }
    }

    expect(found, isEmpty, reason: 'Use um token (ou registre a exceção com o motivo):\n${found.join('\n')}');
  });
}
