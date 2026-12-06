import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _opcoes = ['Retirar na loja', 'Entrega padrão', 'Entrega expressa', 'Agendar entrega', 'Combinar depois'];

/// O grupo guarda a escolha, como o `RadioGroup` do app; o app monta os `Radio` e o layout
/// (`Column` ou `Row`).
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
      // Wrap: na horizontal, as opções quebram de linha em telas estreitas.
      child: Wrap(
        direction: widget.direction,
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
            label: 'Quantidade de opções',
            description: 'Quantos Radio o RadioGroup tem; cada um diz o próprio value.',
            initialValue: 3,
            min: 2,
            max: _opcoes.length,
          );
          final groupValue = context.knobs.intOrNull.slider(
            label: 'groupValue',
            description: 'O value da opção marcada, no RadioGroup. Sem valor, nenhuma vem marcada.',
            initialValue: 0,
            min: 0,
            max: _opcoes.length - 1,
          );
          final direction = context.knobs.object.segmented<Axis>(
            label: 'Direção',
            description: 'O layout do grupo, que o app monta: Column (vertical) ou Wrap (horizontal, quebra linha em telas estreitas).',
            options: const [Axis.vertical, Axis.horizontal],
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Com false, o Radio não responde ao toque e fica esmaecido.',
            initialValue: true,
          );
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
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          // Cada estado num grupo próprio, com um Radio só: marcado é o do value igual ao groupValue.
          Widget radio(String caption, {required bool checked, bool enabled = true}) {
            return RadioGroup<int>(
              groupValue: checked ? 0 : null,
              onChanged: (_) {},
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Radio<int>(value: 0, enabled: enabled),
                  Text(caption),
                ],
              ),
            );
          }

          return SingleChildScrollView(
            padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                radio('Desmarcado', checked: false),
                radio('Marcado', checked: true),
                radio('Desabilitado', checked: false, enabled: false),
                radio('Desabilitado e marcado', checked: true, enabled: false),
                const SizedBox(height: GiroTokens.spaceStackLg),
                const Text('Grupo na horizontal'),
                const _RadioGroup(count: 2, initial: 0, direction: Axis.horizontal, enabled: true),
              ],
            ),
          );
        },
      ),
    ],
  );
}
