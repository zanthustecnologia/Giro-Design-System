import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// O Widgetbook não tem seletor de arquivos: cada toque "escolhe" um destes, em ordem.
const _amostras = [
  GiroFile(name: 'contrato-de-prestacao.pdf', size: 120000),
  GiroFile(name: 'planilha.xlsx', size: 48000),
  GiroFile(name: 'notas.txt', size: 900),
  GiroFile(name: 'video-da-loja.mp4', size: 9000000),
];

/// Tamanhos máximos para o knob, em bytes.
const _tamanhos = <String, int?>{
  'sem limite': null,
  '100 KB': 100 * 1024,
  '1 MB': 1024 * 1024,
  '5 MB': 5 * 1024 * 1024,
};

WidgetbookComponent fileUploadStory() {
  var next = 0;
  return WidgetbookComponent(
    name: 'FileUpload',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final description = context.knobs.string(
            label: 'description',
            description: react('description'),
            initialValue: 'Toque para escolher um arquivo',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            description: react('helperText'),
            initialValue: 'Até 1 MB por arquivo.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: react('error + errorMessage'),
            initialValue: null,
          );
          final descriptionErrorText = context.knobs.string(
            label: 'descriptionErrorText',
            description: react('descriptionErrorMessage'),
            initialValue: 'Falha ao subir um ou mais arquivos.',
          );
          final accept = context.knobs.string(
            label: 'accept',
            description: '${react('accept')}. Separe por vírgula: .pdf, image/*',
          );
          final multiple = context.knobs.boolean(label: 'multiple', description: react('multiple'), initialValue: true);
          final maxFileSize = context.knobs.object.dropdown<String>(
            label: 'maxFileSize',
            description: react('maxFileSize'),
            options: _tamanhos.keys.toList(),
            initialOption: '1 MB',
          );
          final maxFiles = context.knobs.int.slider(
            label: 'maxFiles',
            description: react('maxFilesQuantity'),
            initialValue: 3,
            min: 1,
            max: 5,
          );
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);

          final types = accept.split(',').map((a) => a.trim()).where((a) => a.isNotEmpty).toList();
          return Padding(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: GiroFileUpload(
              // As regras valem na escolha: ao mudá-las, a lista recomeça.
              key: ValueKey((multiple, maxFileSize, maxFiles, accept)),
              description: description,
              helperText: helperText,
              errorText: errorText,
              descriptionErrorText: descriptionErrorText,
              accept: types.isEmpty ? null : types,
              multiple: multiple,
              maxFileSize: _tamanhos[maxFileSize],
              maxFiles: maxFiles,
              enabled: enabled,
              onPick: () async => [_amostras[next++ % _amostras.length]],
            ),
          );
        },
      ),
    ],
  );
}
