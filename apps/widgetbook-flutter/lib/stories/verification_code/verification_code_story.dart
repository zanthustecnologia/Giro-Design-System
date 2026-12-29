import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O código num controller: o knob "Código inicial" define o código de
/// partida e, no Playground, o código completo aparece embaixo.
class _Code extends StatefulWidget {
  const _Code({required this.value, required this.builder, this.showCompleted = true, super.key});

  final String value;
  final Widget Function(TextEditingController controller, ValueChanged<String> onCompleted) builder;
  final bool showCompleted;

  @override
  State<_Code> createState() => _CodeState();
}

class _CodeState extends State<_Code> {
  late final _controller = TextEditingController(text: widget.value);
  String? _completed;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final field = widget.builder(_controller, (v) => setState(() => _completed = v));
    if (!widget.showCompleted) {
      return field;
    }
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        field,
        const SizedBox(height: GiroTokens.spaceStackMd),
        Text('Completo: ${_completed ?? '—'}'),
      ],
    );
  }
}

/// Um exemplo das Variações: legenda e o campo com o código de partida.
Widget _variation(
  BuildContext context,
  String caption,
  String value,
  Widget Function(TextEditingController controller) builder,
) {
  return Padding(
    padding: const EdgeInsets.only(bottom: GiroTokens.spaceStackLg),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(caption, style: Theme.of(context).textTheme.labelMedium),
        const SizedBox(height: GiroTokens.spaceStackXs),
        _Code(value: value, showCompleted: false, builder: (controller, _) => builder(controller)),
      ],
    ),
  );
}

WidgetbookComponent verificationCodeStory() {
  return WidgetbookComponent(
    name: 'VerificationCode',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final length = context.knobs.int.slider(
            label: 'length',
            description: 'Quantas caixas o código tem.',
            initialValue: 6,
            min: 4,
            max: 8,
          );
          final validationType = context.knobs.object.dropdown<GiroVerificationCodeType>(
            label: 'validationType',
            description: 'Que caracteres cada caixa aceita: só números, letras e números ou só letras.',
            options: GiroVerificationCodeType.values,
            labelBuilder: (v) => v.name,
          );
          final value = context.knobs.string(
            label: 'Código inicial',
            description: 'Código já preenchido ao abrir: o texto do controller.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: "Borda de erro e a mensagem embaixo. Vazio ('') dá só a borda.",
            initialValue: null,
          );
          final readOnly = context.knobs.boolean(
            label: 'readOnly',
            description: 'Mostra o código sem deixar mudar.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Desabilitado, as caixas não recebem foco nem texto.',
            initialValue: true,
          );
          return _Code(
            key: ValueKey((length, validationType, value)),
            value: value,
            builder: (controller, onCompleted) => GiroVerificationCode(
              controller: controller,
              onCompleted: onCompleted,
              length: length,
              validationType: validationType,
              errorText: errorText,
              readOnly: readOnly,
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _variation(
                  context,
                  'Vazio',
                  '',
                  (controller) => GiroVerificationCode(controller: controller),
                ),
                _variation(
                  context,
                  'Preenchido',
                  '482915',
                  (controller) => GiroVerificationCode(controller: controller),
                ),
                _variation(
                  context,
                  'Quatro caixas, letras e números',
                  'A7',
                  (controller) => GiroVerificationCode(
                    controller: controller,
                    length: 4,
                    validationType: GiroVerificationCodeType.alphanumeric,
                  ),
                ),
                _variation(
                  context,
                  'Com erro',
                  '482916',
                  (controller) => GiroVerificationCode(controller: controller, errorText: 'Código incorreto.'),
                ),
                _variation(
                  context,
                  'Só leitura',
                  '482915',
                  (controller) => GiroVerificationCode(controller: controller, readOnly: true),
                ),
                _variation(
                  context,
                  'Desabilitado',
                  '',
                  (controller) => GiroVerificationCode(controller: controller, enabled: false),
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}
