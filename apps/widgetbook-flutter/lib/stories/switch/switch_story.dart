import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

/// Switch que liga no clique e volta ao valor do knob quando ele muda.
class _Switch extends StatefulWidget {
  const _Switch({required this.value, this.enabled = true});

  final bool value;
  final bool enabled;

  @override
  State<_Switch> createState() => _SwitchState();
}

class _SwitchState extends State<_Switch> {
  late bool _value = widget.value;

  @override
  void didUpdateWidget(_Switch old) {
    super.didUpdateWidget(old);
    if (old.value != widget.value) _value = widget.value;
  }

  @override
  Widget build(BuildContext context) {
    return Switch(
      value: _value,
      onChanged: widget.enabled ? (value) => setState(() => _value = value) : null,
    );
  }
}

/// Exemplo com a legenda embaixo, nas Variações.
class _Labeled extends StatelessWidget {
  const _Labeled(this.text, this.child);

  final String text;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        child,
        const SizedBox(height: GiroTokens.spaceStack2xs),
        Text(text, style: Theme.of(context).textTheme.labelMedium),
      ],
    );
  }
}

WidgetbookComponent switchStory() {
  return WidgetbookComponent(
    name: 'Switch',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.boolean(
            label: 'value',
            description: 'Ligado ou desligado. O toque também troca.',
          );
          final enabled = context.knobs.boolean(
            label: 'Habilitado',
            description: 'Sem onChanged (null), o Switch fica desabilitado.',
            initialValue: true,
          );
          return _Switch(value: value, enabled: enabled);
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => const Wrap(
          spacing: GiroTokens.spaceGapLg,
          runSpacing: GiroTokens.spaceGapMd,
          children: [
            _Labeled('Desligado', _Switch(value: false)),
            _Labeled('Ligado', _Switch(value: true)),
            _Labeled('Desligado, desabilitado', _Switch(value: false, enabled: false)),
            _Labeled('Ligado, desabilitado', _Switch(value: true, enabled: false)),
          ],
        ),
      ),
    ],
  );
}
