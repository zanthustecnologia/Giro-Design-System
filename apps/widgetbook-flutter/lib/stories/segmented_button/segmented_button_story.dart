import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:widgetbook/widgetbook.dart';

/// O ToggleButton do React no Flutter: o SegmentedButton com o tema do Giro.
class _Segmented extends StatefulWidget {
  const _Segmented({required this.multiple, required this.enabled, required this.small, super.key});

  final bool multiple;
  final bool enabled;
  final bool small;

  @override
  State<_Segmented> createState() => _SegmentedState();
}

class _SegmentedState extends State<_Segmented> {
  Set<String> _selected = {'lista'};

  @override
  Widget build(BuildContext context) {
    return SegmentedButton<String>(
      segments: const [
        ButtonSegment(value: 'lista', label: Text('Lista'), icon: Icon(FluentIcons.list_16_regular)),
        ButtonSegment(value: 'grade', label: Text('Grade'), icon: Icon(FluentIcons.grid_16_regular)),
        ButtonSegment(value: 'mapa', label: Text('Mapa'), icon: Icon(FluentIcons.map_16_regular)),
      ],
      selected: _selected,
      multiSelectionEnabled: widget.multiple,
      emptySelectionAllowed: widget.multiple,
      showSelectedIcon: false,
      style: widget.small ? const ButtonStyle(visualDensity: VisualDensity(vertical: -1)) : null,
      onSelectionChanged: widget.enabled ? (s) => setState(() => _selected = s) : null,
    );
  }
}

WidgetbookComponent segmentedButtonStory() {
  return WidgetbookComponent(
    name: 'Segmented Button',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final multiple = context.knobs.boolean(label: 'Vários ligados', initialValue: false);
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);
          final small = context.knobs.boolean(label: 'Tamanho sm', initialValue: false);
          return Center(
            child: _Segmented(
              key: ValueKey((multiple, enabled, small)),
              multiple: multiple,
              enabled: enabled,
              small: small,
            ),
          );
        },
      ),
    ],
  );
}
