import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O Widgetbook não tem seletor de arquivos: cada toque "escolhe" um destes, em ordem.
const _amostras = [
  GiroFile(name: 'contrato-de-prestacao.pdf', size: 120000),
  GiroFile(name: 'planilha.xlsx', size: 48000),
  GiroFile(name: 'notas.txt', size: 900),
  GiroFile(name: 'video-da-loja.mp4', size: 9000000),
];

WidgetbookComponent fileUploadStory() {
  var next = 0;
  return WidgetbookComponent(
    name: 'File Upload',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final multiple = context.knobs.boolean(label: 'Vários', initialValue: true);
          final limit = context.knobs.boolean(label: 'Até 1 MB por arquivo', initialValue: true);
          final error = context.knobs.stringOrNull(label: 'Erro', initialValue: null);
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);

          return Center(
            child: Padding(
              padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
              child: GiroFileUpload(
                key: ValueKey((multiple, limit)),
                description: 'Toque para escolher um arquivo',
                helperText: limit ? 'Até 1 MB por arquivo.' : null,
                errorText: error,
                multiple: multiple,
                maxFiles: 3,
                maxFileSize: limit ? 1024 * 1024 : null,
                enabled: enabled,
                onPick: () async => [_amostras[next++ % _amostras.length]],
              ),
            ),
          );
        },
      ),
    ],
  );
}
