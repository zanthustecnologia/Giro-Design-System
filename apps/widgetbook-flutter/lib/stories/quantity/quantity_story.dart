import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// O Quantity com o valor guardado, para os botões e a digitação mudarem o número. O knob `value`
/// define o valor de partida. Com [showValue], o valor aparece embaixo.
class _Quantity extends StatefulWidget {
  const _Quantity({required this.builder, required this.initial, this.showValue = true, super.key});

  final Widget Function(double value, ValueChanged<double> onChanged) builder;
  final double initial;
  final bool showValue;

  @override
  State<_Quantity> createState() => _QuantityState();
}

class _QuantityState extends State<_Quantity> {
  late double _value = widget.initial;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        widget.builder(_value, (v) => setState(() => _value = v)),
        if (widget.showValue) ...[
          const SizedBox(height: GiroTokens.spaceStackMd),
          Text('Valor: $_value'),
        ],
      ],
    );
  }
}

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

/// Um Quantity que guarda o próprio valor, para as variações.
Widget _quantity(
  double initial, {
  GiroSize size = GiroSize.lg,
  bool decimal = false,
  double step = 1,
  int? inputSize,
  bool enabled = true,
}) {
  return _Quantity(
    initial: initial,
    showValue: false,
    builder: (value, onChanged) => GiroQuantity(
      value: value,
      onChanged: onChanged,
      max: 20,
      size: size,
      decimal: decimal,
      step: step,
      inputSize: inputSize,
      enabled: enabled,
    ),
  );
}

WidgetbookComponent quantityStory() {
  return WidgetbookComponent(
    name: 'Quantity',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.double.input(
            label: 'value',
            description: 'O valor de partida. Fora de min e max, fica no limite.',
            initialValue: 1,
          );
          final min = context.knobs.double.input(
            label: 'min',
            description: 'O menor valor: no limite, o botão de menos fica desabilitado.',
            initialValue: 0,
          );
          final max = context.knobs.double.input(
            label: 'max',
            description: 'O maior valor: no limite, o botão de mais fica desabilitado.',
            initialValue: 20,
          );
          final step = context.knobs.double.input(
            label: 'step',
            description: 'Quanto os botões e as setas do teclado somam ou tiram.',
            initialValue: 1,
          );
          final decimal = context.knobs.boolean(
            label: 'decimal',
            description: 'Aceita casas decimais, para peso e medida.',
          );
          final decimalPlaces = context.knobs.int.slider(
            label: 'decimalPlaces',
            description: 'Quantas casas decimais mostrar, com decimal ligado.',
            initialValue: 2,
            min: 1,
            max: 4,
          );
          final decimalSeparator = context.knobs.object.segmented<String>(
            label: 'decimalSeparator',
            description: 'O separador das casas decimais.',
            options: const [',', '.'],
          );
          final size = context.knobs.object.segmented<GiroSize>(
            label: 'size',
            description: 'O tamanho dos botões, do texto e do espaço entre eles.',
            options: const [GiroSize.lg, GiroSize.sm],
            labelBuilder: (v) => v.name,
          );
          final inputSize = context.knobs.intOrNull.input(
            label: 'inputSize',
            description: 'A largura do campo em caracteres. Sem valor, o campo acompanha o número.',
            initialValue: null,
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, o campo e os botões ficam desabilitados e esmaecidos.',
            initialValue: true,
          );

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
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _sample('Grande (lg)', _quantity(1)),
                _sample('Pequeno (sm)', _quantity(1, size: GiroSize.sm)),
                _sample('No mínimo: o menos fica desabilitado', _quantity(0)),
                _sample('Decimal', _quantity(1.5, decimal: true, step: 0.5)),
                _sample('Largura fixa (inputSize: 4)', _quantity(1, inputSize: 4)),
                _sample('Desabilitado', _quantity(3, enabled: false)),
              ],
            ),
          );
        },
      ),
    ],
  );
}
