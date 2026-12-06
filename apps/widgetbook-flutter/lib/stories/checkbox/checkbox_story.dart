import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// Checkbox que se marca no clique e volta ao valor do knob quando ele muda.
class _Checkbox extends StatefulWidget {
  const _Checkbox({required this.value, this.title, this.enabled = true});

  final bool? value;
  final String? title;
  final bool enabled;

  @override
  State<_Checkbox> createState() => _CheckboxState();
}

class _CheckboxState extends State<_Checkbox> {
  late bool? _value = widget.value;

  @override
  void didUpdateWidget(_Checkbox old) {
    super.didUpdateWidget(old);
    if (old.value != widget.value) _value = widget.value;
  }

  void _change(bool? value) => setState(() => _value = value);

  @override
  Widget build(BuildContext context) {
    final onChanged = widget.enabled ? _change : null;
    final title = widget.title;
    if (title == null) return Checkbox(tristate: widget.value == null, value: _value, onChanged: onChanged);
    return SizedBox(
      width: 320,
      child: CheckboxListTile(
        tristate: widget.value == null,
        value: _value,
        onChanged: onChanged,
        title: Text(title),
        controlAffinity: ListTileControlAffinity.leading,
      ),
    );
  }
}

WidgetbookComponent checkboxStory() {
  return WidgetbookComponent(
    name: 'Checkbox',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.object.segmented<bool?>(
            label: 'value',
            description: '${react('checked e indeterminate')}. Indeterminado é value null, com tristate.',
            options: const [false, true, null],
            labelBuilder: (value) => value == null ? 'indeterminado' : '$value',
          );
          final title = context.knobs.string(
            label: 'title',
            description: '${react('label')}. Com rótulo, o Flutter usa o CheckboxListTile.',
            initialValue: 'Aceito os termos',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: '${react('disabled')}. No Flutter, desabilitado é onChanged: null.',
            initialValue: true,
          );

          return _Checkbox(value: value, title: title.isEmpty ? null : title, enabled: enabled);
        },
      ),
      WidgetbookUseCase(
        name: 'Estados',
        builder: (context) => const Wrap(
          spacing: GiroTokens.spaceGapMd,
          runSpacing: GiroTokens.spaceGapMd,
          children: [
            _Checkbox(value: false),
            _Checkbox(value: true),
            _Checkbox(value: null),
            _Checkbox(value: false, enabled: false),
            _Checkbox(value: true, enabled: false),
            _Checkbox(value: null, enabled: false),
          ],
        ),
      ),
    ],
  );
}
