import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O Quantity com o valor guardado, para os botões e a digitação mudarem o número.
class _Quantity extends StatefulWidget {
  const _Quantity({required this.decimal, required this.size, required this.enabled, super.key});

  final bool decimal;
  final GiroSize size;
  final bool enabled;

  @override
  State<_Quantity> createState() => _QuantityState();
}

class _QuantityState extends State<_Quantity> {
  double _value = 1;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        GiroQuantity(
          value: _value,
          decimal: widget.decimal,
          step: widget.decimal ? 0.5 : 1,
          max: 20,
          size: widget.size,
          enabled: widget.enabled,
          onChanged: (v) => setState(() => _value = v),
        ),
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
        name: 'Default',
        builder: (context) {
          final decimal = context.knobs.boolean(label: 'Decimais', initialValue: false);
          final size = context.knobs.object.dropdown<GiroSize>(
            label: 'Tamanho',
            options: const [GiroSize.lg, GiroSize.sm],
            initialOption: GiroSize.lg,
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);
          return Center(
            child: _Quantity(
              key: ValueKey((decimal, size, enabled)),
              decimal: decimal,
              size: size,
              enabled: enabled,
            ),
          );
        },
      ),
    ],
  );
}
