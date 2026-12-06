import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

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

/// Um exemplo com a legenda em cima.
Widget _sample(String caption, Widget child) {
  return Padding(
    padding: const EdgeInsets.only(bottom: GiroTokens.spaceStackLg),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(caption),
        const SizedBox(height: GiroTokens.spaceStackXs),
        child,
      ],
    ),
  );
}

WidgetbookComponent fileUploadStory() {
  var next = 0;
  Future<List<GiroFile>> pick() async => [_amostras[next++ % _amostras.length]];

  return WidgetbookComponent(
    name: 'FileUpload',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final description = context.knobs.string(
            label: 'description',
            description: 'A instrução na área vazia, também lida pelo leitor de tela.',
            initialValue: 'Toque para escolher um arquivo',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            description: 'A ajuda abaixo da área, como os tipos e o tamanho aceitos.',
            initialValue: 'Até 1 MB por arquivo.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: 'Com texto, a área fica com erro e a mensagem toma o lugar da ajuda.',
            initialValue: null,
          );
          final descriptionErrorText = context.knobs.string(
            label: 'descriptionErrorText',
            description: 'O texto sob o ícone de erro, na área vazia.',
            initialValue: 'Falha ao subir um ou mais arquivos.',
          );
          final accept = context.knobs.string(
            label: 'accept',
            description: 'Os tipos aceitos, separados por vírgula: .pdf, image/*. Vazio aceita todos.',
          );
          final multiple = context.knobs.boolean(
            label: 'multiple',
            description: 'Aceita vários arquivos; sem isso, um novo troca o anterior.',
            initialValue: true,
          );
          final maxFileSize = context.knobs.object.dropdown<String>(
            label: 'maxFileSize',
            description: 'O tamanho máximo de cada arquivo. O que passar fica de fora, com erro.',
            options: _tamanhos.keys.toList(),
            initialOption: '1 MB',
          );
          final maxFiles = context.knobs.int.slider(
            label: 'maxFiles',
            description: 'Quantos arquivos no máximo, com multiple ligado.',
            initialValue: 3,
            min: 1,
            max: 5,
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, a área não abre o seletor e fica esmaecida.',
            initialValue: true,
          );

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
              onPick: pick,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _sample(
                  'Vazio, com ajuda',
                  GiroFileUpload(
                    description: 'Toque para escolher um arquivo',
                    helperText: 'PDF ou imagem, até 1 MB.',
                    onPick: pick,
                  ),
                ),
                _sample(
                  'Com arquivos',
                  GiroFileUpload(
                    description: 'Toque para escolher um arquivo',
                    multiple: true,
                    files: _amostras.take(2).toList(),
                    onChanged: (_) {},
                    onPick: pick,
                  ),
                ),
                _sample(
                  'Com erro',
                  GiroFileUpload(
                    description: 'Toque para escolher um arquivo',
                    errorText: 'O arquivo passa de 1 MB.',
                    descriptionErrorText: 'Falha ao subir um ou mais arquivos.',
                    onPick: pick,
                  ),
                ),
                _sample(
                  'Desabilitado',
                  GiroFileUpload(
                    description: 'Toque para escolher um arquivo',
                    enabled: false,
                    onPick: pick,
                  ),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}
