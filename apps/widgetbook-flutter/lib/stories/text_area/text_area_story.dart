import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

Widget _wrap(Widget child) => SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: SizedBox(width: 400, child: child),
    );

WidgetbookComponent textAreaStory() {
  return WidgetbookComponent(
    name: 'TextArea',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final label = context.knobs.stringOrNull(
            label: 'label',
            description: 'Rótulo acima do campo.',
            initialValue: 'Observações',
          );
          final hintText = context.knobs.stringOrNull(
            label: 'hintText',
            description: 'Texto de exemplo com o campo vazio.',
            initialValue: 'Escreva aqui',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            description: 'Ajuda abaixo do campo.',
            initialValue: 'Aparece no pedido.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: 'Mensagem de erro; põe o campo em erro.',
            initialValue: null,
          );
          final maxLength = context.knobs.int.slider(
            label: 'maxLength',
            description: 'Máximo de caracteres; o que passar é cortado.',
            initialValue: 200,
            min: 10,
            max: 500,
          );
          final showCounter = context.knobs.boolean(
            label: 'showCounter',
            description: 'Mostra o contador, como "12/200", à direita da ajuda. Precisa de maxLength.',
            initialValue: true,
          );
          final minLines = context.knobs.intOrNull.slider(
            label: 'minLines',
            description: 'Linhas mínimas. Nulo usa a altura mínima do Giro.',
            initialValue: null,
            min: 1,
            max: 10,
          );
          final maxLines = context.knobs.intOrNull.slider(
            label: 'maxLines',
            description: 'Linhas antes de rolar. Nulo deixa o campo crescer com o texto.',
            initialValue: null,
            min: 2,
            max: 12,
          );
          final required = context.knobs.boolean(
            label: 'required',
            description: 'Asterisco no rótulo; o campo se anuncia obrigatório.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Desabilitado, o campo não recebe texto.',
            initialValue: true,
          );

          return _wrap(
            GiroTextArea(
              label: label,
              hintText: hintText,
              helperText: helperText,
              errorText: errorText,
              maxLength: maxLength,
              showCounter: showCounter,
              minLines: minLines,
              maxLines: maxLines != null && minLines != null && maxLines < minLines ? minLines : maxLines,
              required: required,
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => _wrap(
          const Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              GiroTextArea(label: 'Padrão', hintText: 'Escreva aqui', helperText: 'Texto de ajuda.'),
              SizedBox(height: 16),
              GiroTextArea(label: 'Com contador', hintText: 'Escreva aqui', maxLength: 200, showCounter: true),
              SizedBox(height: 16),
              GiroTextArea(label: 'Obrigatório com erro', required: true, errorText: 'Escreva uma observação.'),
              SizedBox(height: 16),
              GiroTextArea(label: 'Desabilitado', hintText: 'Escreva aqui', enabled: false),
            ],
          ),
        ),
      ),
    ],
  );
}
