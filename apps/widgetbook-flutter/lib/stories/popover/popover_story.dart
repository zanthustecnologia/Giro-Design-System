import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

import '../../knobs.dart';

/// O Popover com um controle: o knob `open` abre e fecha de fora, como o `open` do React.
class _PopoverPlayground extends StatefulWidget {
  const _PopoverPlayground({
    required this.open,
    required this.side,
    required this.align,
    required this.sideOffset,
    required this.asAnchor,
    required this.content,
  });

  final bool open;
  final GiroPosition side;
  final GiroPopoverAlign align;
  final double sideOffset;
  final bool asAnchor;
  final String content;

  @override
  State<_PopoverPlayground> createState() => _PopoverPlaygroundState();
}

class _PopoverPlaygroundState extends State<_PopoverPlayground> {
  final _controller = GiroPopoverController();

  @override
  void initState() {
    super.initState();
    _sync();
  }

  @override
  void didUpdateWidget(_PopoverPlayground oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.open != widget.open) _sync();
  }

  // Depois do quadro: o controle abre o overlay, que não pode mudar durante o build.
  void _sync() => WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) widget.open ? _controller.open() : _controller.close();
      });

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GiroPopover(
      controller: _controller,
      side: widget.side,
      align: widget.align,
      sideOffset: widget.sideOffset,
      asAnchor: widget.asAnchor,
      content: SizedBox(
        width: 240,
        child: Padding(
          padding: const EdgeInsets.all(GiroTokens.spaceInsetMd),
          child: Text(widget.content),
        ),
      ),
      builder: (context, popover) => GiroButton.outlined(text: 'Detalhes', onPressed: popover.toggle),
    );
  }
}

WidgetbookComponent popoverStory() {
  return WidgetbookComponent(
    name: 'Popover',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final content = context.knobs.string(
            label: 'content',
            description: react('content'),
            initialValue: 'Entrega prevista para amanhã, das 8h às 12h.',
          );
          final side = context.knobs.object.dropdown<GiroPosition>(
            label: 'side',
            description: react('side'),
            options: const [GiroPosition.top, GiroPosition.right, GiroPosition.bottom, GiroPosition.left],
            initialOption: GiroPosition.bottom,
            labelBuilder: (value) => value.name,
          );
          final align = context.knobs.object.segmented<GiroPopoverAlign>(
            label: 'align',
            description: react('align'),
            options: GiroPopoverAlign.values,
            labelBuilder: (value) => value.name,
          );
          final sideOffset = context.knobs.double.slider(
            label: 'sideOffset',
            description: react('sideOffset'),
            initialValue: GiroTokens.spaceGapXs,
            min: 0,
            max: 32,
            divisions: 8,
          );
          final open = context.knobs.boolean(label: 'controller', description: react('open'));
          final asAnchor = context.knobs.boolean(label: 'asAnchor', description: react('asAnchor'));

          return _PopoverPlayground(
            open: open,
            side: side,
            align: align,
            sideOffset: sideOffset,
            asAnchor: asAnchor,
            content: content,
          );
        },
      ),
    ],
  );
}
