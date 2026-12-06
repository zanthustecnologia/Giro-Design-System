import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// O Quantity com o valor guardado, para os botões e a digitação mudarem o número. O knob `value`
/// define o valor de partida.
class _Quantity extends StatefulWidget {
  const _Quantity({required this.builder, required this.initial, super.key});

  final Widget Function(double value, ValueChanged<double> onChanged) builder;
  final double initial;

  @override
  State<_Quantity> createState() => _QuantityState();
}

class _QuantityState extends State<_Quantity> {
  late double _value = widget.initial;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        widget.builder(_value, (v) => setState(() => _value = v)),
        const SizedBox(height: GiroTokens.spaceStackMd),
        Text('Valor: $_value'),
      ],
    );
  }
}

WidgetbookComponent quantityStory() {
  return WidgetbookComponent(
    name: 'Quantity',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.double.input(label: 'value', description: react('value'), initialValue: 1);
          final min = context.knobs.double.input(label: 'min', description: react('minValue'), initialValue: 0);
          final max = context.knobs.double.input(label: 'max', description: react('maxValue'), initialValue: 20);
          final step = context.knobs.double.input(label: 'step', description: react('valueIncrement'), initialValue: 1);
          final decimal = context.knobs.boolean(label: 'decimal', description: react('decimal'));
          final decimalPlaces = context.knobs.int.slider(
            label: 'decimalPlaces',
            description: react('decimalPlaces'),
            initialValue: 2,
            min: 1,
            max: 4,
          );
          final decimalSeparator = context.knobs.object.segmented<String>(
            label: 'decimalSeparator',
            description: react('decimalSeparator'),
            options: const [',', '.'],
          );
          final size = context.knobs.object.segmented<GiroSize>(
            label: 'size',
            description: react('size'),
            options: const [GiroSize.lg, GiroSize.sm],
            labelBuilder: (v) => v.name,
          );
          final inputSize = context.knobs.intOrNull.input(
            label: 'inputSize',
            description: react('inputSize'),
            initialValue: null,
          );
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);

          return _Quantity(
            key: ValueKey(value),
            initial: value,
            builder: (current, onChanged) => GiroQuantity(
              value: current,
              onChanged: onChanged,
              min: min,
              max: max,
              step: step,
              decimal: decimal,
              decimalPlaces: decimalPlaces,
              decimalSeparator: decimalSeparator,
              size: size,
              inputSize: inputSize,
              enabled: enabled,
            ),
          );
        },
      ),
    ],
  );
}
