import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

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

WidgetbookComponent switchStory() {
  return WidgetbookComponent(
    name: 'Switch',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.boolean(label: 'value', description: react('checked e defaultChecked'));
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: '${react('disabled')}. No Flutter, desabilitado é onChanged: null.',
            initialValue: true,
          );
          return _Switch(value: value, enabled: enabled);
        },
      ),
      WidgetbookUseCase(
        name: 'Estados',
        builder: (context) => const Wrap(
          spacing: GiroTokens.spaceGapMd,
          runSpacing: GiroTokens.spaceGapMd,
          children: [
            _Switch(value: false),
            _Switch(value: true),
            _Switch(value: false, enabled: false),
            _Switch(value: true, enabled: false),
          ],
        ),
      ),
    ],
  );
}
