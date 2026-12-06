import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// O código num controller: o knob `controller.text` (o `value` do React) define o código de
/// partida, e o código completo aparece embaixo.
class _Code extends StatefulWidget {
  const _Code({required this.value, required this.builder, super.key});

  final String value;
  final Widget Function(TextEditingController controller, ValueChanged<String> onCompleted) builder;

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
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        widget.builder(_controller, (v) => setState(() => _completed = v)),
        const SizedBox(height: GiroTokens.spaceStackMd),
        Text('Completo: ${_completed ?? '—'}'),
      ],
    );
  }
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
            description: react('length'),
            initialValue: 6,
            min: 4,
            max: 8,
          );
          final validationType = context.knobs.object.segmented<GiroVerificationCodeType>(
            label: 'validationType',
            description: react('validationType'),
            options: GiroVerificationCodeType.values,
            labelBuilder: (v) => v.name,
          );
          final value = context.knobs.string(label: 'controller.text', description: react('value / defaultValue'));
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: react('hasError + errorMessage'),
            initialValue: null,
          );
          final readOnly = context.knobs.boolean(label: 'readOnly', description: react('readOnly'));
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);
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
    ],
  );
}
