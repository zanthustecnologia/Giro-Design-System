import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// O `mode` do React: um toggle sozinho ou um grupo.
enum _Mode { simple, combined }

const _segments = [
  ('lista', 'Lista', FluentIcons.list_16_regular),
  ('grade', 'Grade', FluentIcons.grid_16_regular),
  ('mapa', 'Mapa', FluentIcons.map_16_regular),
];

/// O ToggleButton do React no Flutter: o SegmentedButton com o tema do Giro. Guarda a escolha,
/// para responder ao toque.
class _Segmented extends StatefulWidget {
  const _Segmented({
    required this.mode,
    required this.selected,
    required this.multiple,
    required this.emptySelectionAllowed,
    required this.label,
    required this.icon,
    required this.small,
    required this.enabled,
    super.key,
  });

  final _Mode mode;
  final Set<String> selected;
  final bool multiple;
  final bool emptySelectionAllowed;
  final String? label;
  final bool icon;
  final bool small;
  final bool enabled;

  @override
  State<_Segmented> createState() => _SegmentedState();
}

class _SegmentedState extends State<_Segmented> {
  late Set<String> _selected = widget.selected;

  @override
  Widget build(BuildContext context) {
    final simple = widget.mode == _Mode.simple;
    final segments = simple ? _segments.take(1) : _segments;
    return SegmentedButton<String>(
      segments: [
        for (final (index, (value, text, icon)) in segments.indexed)
          ButtonSegment(
            value: value,
            // O knob `label` troca o texto do primeiro segmento; nulo deixa só os ícones.
            label: widget.label == null ? null : Text(index == 0 ? widget.label! : text),
            icon: widget.icon || widget.label == null ? Icon(icon) : null,
            enabled: widget.enabled,
          ),
      ],
      selected: simple ? _selected.intersection({'lista'}) : _selected,
      multiSelectionEnabled: !simple && widget.multiple,
      // Sozinho, o toggle liga e desliga: precisa poder ficar sem escolha.
      emptySelectionAllowed: simple || widget.emptySelectionAllowed,
      showSelectedIcon: false,
      style: widget.small ? const ButtonStyle(visualDensity: VisualDensity(vertical: -1)) : null,
      onSelectionChanged: (s) => setState(() => _selected = s),
    );
  }
}

WidgetbookComponent segmentedButtonStory() {
  return WidgetbookComponent(
    name: 'ToggleButton',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final mode = context.knobs.object.segmented<_Mode>(
            label: 'segments',
            description: react('mode (simple = um segmento)'),
            options: _Mode.values,
            initialOption: _Mode.combined,
            labelBuilder: (value) => value.name,
          );
          final selected = context.knobs.object.dropdown<String>(
            label: 'selected',
            description: react('value e pressed'),
            options: ['nenhum', for (final (value, _, _) in _segments) value],
            initialOption: 'lista',
          );
          final multiple = context.knobs.boolean(
            label: 'multiSelectionEnabled',
            description: react('selectionType="multiple"'),
          );
          final emptySelectionAllowed = context.knobs.boolean(
            label: 'emptySelectionAllowed',
            description: react('requireSelection (o inverso)'),
          );
          final label = context.knobs.stringOrNull(
            label: 'label',
            description: react('label (nulo = iconOnly)'),
            initialValue: 'Lista',
          );
          final icon = context.knobs.boolean(label: 'icon', description: react('icon'), initialValue: true);
          final small = context.knobs.object.segmented<String>(
            label: 'style (visualDensity)',
            description: react('size'),
            options: const ['lg', 'sm'],
          );
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);

          return Padding(
            padding: const EdgeInsets.all(24),
            child: _Segmented(
              key: ValueKey((mode, selected, multiple, emptySelectionAllowed)),
              mode: mode,
              selected: selected == 'nenhum' ? const {} : {selected},
              multiple: multiple,
              emptySelectionAllowed: emptySelectionAllowed || selected == 'nenhum',
              label: label,
              icon: icon,
              small: small == 'sm',
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return const Padding(
            padding: EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _Segmented(
                  mode: _Mode.combined,
                  selected: {'lista'},
                  multiple: false,
                  emptySelectionAllowed: false,
                  label: 'Lista',
                  icon: true,
                  small: false,
                  enabled: true,
                ),
                SizedBox(height: 16),
                _Segmented(
                  mode: _Mode.combined,
                  selected: {'lista', 'mapa'},
                  multiple: true,
                  emptySelectionAllowed: true,
                  label: 'Lista',
                  icon: false,
                  small: true,
                  enabled: true,
                ),
                SizedBox(height: 16),
                _Segmented(
                  mode: _Mode.combined,
                  selected: {'grade'},
                  multiple: false,
                  emptySelectionAllowed: false,
                  label: null,
                  icon: true,
                  small: false,
                  enabled: true,
                ),
                SizedBox(height: 16),
                _Segmented(
                  mode: _Mode.simple,
                  selected: {'lista'},
                  multiple: false,
                  emptySelectionAllowed: true,
                  label: 'Lista',
                  icon: true,
                  small: false,
                  enabled: true,
                ),
                SizedBox(height: 16),
                _Segmented(
                  mode: _Mode.combined,
                  selected: {'lista'},
                  multiple: false,
                  emptySelectionAllowed: false,
                  label: 'Lista',
                  icon: true,
                  small: false,
                  enabled: false,
                ),
              ],
            ),
          );
        },
      ),
    ],
  );
}
