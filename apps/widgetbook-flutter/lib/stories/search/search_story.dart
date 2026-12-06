import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// A busca com o texto num controller: o knob `controller.text` (o `value` do React) define o texto
/// de partida, e a última busca aparece embaixo.
class _Search extends StatefulWidget {
  const _Search({
    required this.value,
    required this.placeholder,
    required this.searchMode,
    required this.enabled,
    super.key,
  });

  final String value;
  final String placeholder;
  final GiroSearchMode searchMode;
  final bool enabled;

  @override
  State<_Search> createState() => _SearchState();
}

class _SearchState extends State<_Search> {
  late final _controller = TextEditingController(text: widget.value);
  String? _searched;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        GiroSearch(
          controller: _controller,
          placeholder: widget.placeholder,
          searchMode: widget.searchMode,
          enabled: widget.enabled,
          onSearch: (v) => setState(() => _searched = v),
        ),
        const SizedBox(height: GiroTokens.spaceStackMd),
        Text('Busca: ${_searched ?? '—'}'),
      ],
    );
  }
}

WidgetbookComponent searchStory() {
  return WidgetbookComponent(
    name: 'Search',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final value = context.knobs.string(label: 'controller.text', description: react('value'));
          final placeholder = context.knobs.string(
            label: 'placeholder',
            description: react('placeholder'),
            initialValue: 'Buscar pedido',
          );
          final searchMode = context.knobs.object.segmented<GiroSearchMode>(
            label: 'searchMode',
            description: react('searchMode'),
            options: GiroSearchMode.values,
            labelBuilder: (v) => v.name,
          );
          final enabled = context.knobs.boolean(label: 'enabled', description: react('disabled'), initialValue: true);
          return SizedBox(
            width: 360,
            child: _Search(
              key: ValueKey(value),
              value: value,
              placeholder: placeholder,
              searchMode: searchMode,
              enabled: enabled,
            ),
          );
        },
      ),
    ],
  );
}
