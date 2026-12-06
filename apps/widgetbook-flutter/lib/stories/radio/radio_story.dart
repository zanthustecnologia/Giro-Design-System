import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

const _opcoes = ['Retirar na loja', 'Entrega padrão', 'Entrega expressa', 'Agendar entrega', 'Combinar depois'];

/// O grupo guarda a escolha, como o `RadioGroup` do app. O React monta o grupo com `items`; no
/// Flutter, o app monta os `Radio` e o layout (`Column` ou `Row`, o `orientation` do React).
class _RadioGroup extends StatefulWidget {
  const _RadioGroup({
    required this.count,
    required this.initial,
    required this.direction,
    required this.enabled,
    super.key,
  });

  final int count;
  final int? initial;
  final Axis direction;
  final bool enabled;

  @override
  State<_RadioGroup> createState() => _RadioGroupState();
}

class _RadioGroupState extends State<_RadioGroup> {
  late int? _selected = widget.initial;

  @override
  Widget build(BuildContext context) {
    // O RadioGroup guarda o valor do grupo (Flutter 3.32+); cada Radio só diz o próprio valor.
    return RadioGroup<int>(
      groupValue: _selected,
      onChanged: (v) => setState(() => _selected = v),
      child: Flex(
        direction: widget.direction,
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < widget.count; i++)
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Radio<int>(value: i, enabled: widget.enabled),
                Text(_opcoes[i]),
                if (widget.direction == Axis.horizontal) const SizedBox(width: 16),
              ],
            ),
        ],
      ),
    );
  }
}

WidgetbookComponent radioStory() {
  return WidgetbookComponent(
    name: 'Radio',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final count = context.knobs.int.slider(
            label: 'RadioGroup',
            description: '${react('items')}. No Flutter, cada item é um Radio dentro do RadioGroup.',
            initialValue: 3,
            min: 2,
            max: _opcoes.length,
          );
          final groupValue = context.knobs.intOrNull.slider(
            label: 'groupValue',
            description: react('defaultValue'),
            initialValue: 0,
            min: 0,
            max: _opcoes.length - 1,
          );
          final direction = context.knobs.object.segmented<Axis>(
            label: 'direction',
            description: react('orientation'),
            options: const [Axis.vertical, Axis.horizontal],
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);
          return Padding(
            padding: const EdgeInsets.all(32),
            child: _RadioGroup(
              key: ValueKey((count, groupValue)),
              count: count,
              initial: groupValue,
              direction: direction,
              enabled: enabled,
            ),
          );
        },
      ),
    ],
  );
}
