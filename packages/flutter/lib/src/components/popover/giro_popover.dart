import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';
import '../../types/giro_types.dart';

/// Onde o Popover se alinha no lado escolhido (o `align` do React).
enum GiroPopoverAlign { start, center, end }

/// Abre e fecha um [GiroPopover] (o `open` e o `onOpenChange` do React).
class GiroPopoverController extends ChangeNotifier {
  bool _open = false;

  bool get isOpen => _open;

  void open() => _set(true);
  void close() => _set(false);
  void toggle() => _set(!_open);

  void _set(bool value) {
    if (value == _open) return;
    _open = value;
    notifyListeners();
  }
}

/// O Popover do Giro: uma caixa flutuante ao lado de um gatilho, como o Popover do React.
///
/// ```dart
/// GiroPopover(
///   side: GiroPosition.bottom,
///   content: const Padding(
///     padding: EdgeInsets.all(GiroTokens.spaceInsetMd),
///     child: Text('Detalhes do pedido'),
///   ),
///   builder: (context, popover) => GiroButton.outlined(text: 'Detalhes', onPressed: popover.toggle),
/// )
/// ```
///
/// O [builder] monta o gatilho e recebe o controle para abrir e fechar. Fecha com um toque fora
/// e com Esc; com [asAnchor], só pelo controle.
class GiroPopover extends StatefulWidget {
  const GiroPopover({
    required this.builder,
    required this.content,
    this.controller,
    this.onOpenChanged,
    this.side = GiroPosition.left,
    this.align = GiroPopoverAlign.start,
    this.sideOffset = GiroTokens.spaceGapXs,
    this.asAnchor = false,
    super.key,
  });

  /// O gatilho; chame `toggle`, `open` ou `close` do controle.
  final Widget Function(BuildContext context, GiroPopoverController popover) builder;

  /// O conteúdo da caixa. O recuo fica com ele, como no React.
  final Widget content;

  /// Para abrir e fechar de fora. Sem ele, o widget guarda o próprio.
  final GiroPopoverController? controller;

  /// Chamado ao abrir e ao fechar.
  final ValueChanged<bool>? onOpenChanged;

  /// O lado do gatilho onde a caixa aparece.
  final GiroPosition side;

  /// O alinhamento da caixa nesse lado.
  final GiroPopoverAlign align;

  /// A distância entre o gatilho e a caixa (o `sideOffset` do React, 8 px).
  final double sideOffset;

  /// O gatilho é só a âncora: a caixa abre e fecha pelo controle, não fecha com um toque fora e
  /// não leva o foco (o `asAnchor` do React).
  final bool asAnchor;

  @override
  State<GiroPopover> createState() => _GiroPopoverState();
}

class _GiroPopoverState extends State<GiroPopover> {
  GiroPopoverController? _own;
  final OverlayPortalController _portal = OverlayPortalController();
  final LayerLink _link = LayerLink();
  final Object _group = Object();

  GiroPopoverController get _controller => widget.controller ?? (_own ??= GiroPopoverController());

  @override
  void initState() {
    super.initState();
    _controller.addListener(_sync);
    if (_controller.isOpen) WidgetsBinding.instance.addPostFrameCallback((_) => _sync(notify: false));
  }

  @override
  void didUpdateWidget(GiroPopover old) {
    super.didUpdateWidget(old);
    if (widget.controller != old.controller) {
      (old.controller ?? _own)?.removeListener(_sync);
      _controller.addListener(_sync);
      WidgetsBinding.instance.addPostFrameCallback((_) => _sync(notify: false));
    }
  }

  @override
  void dispose() {
    _controller.removeListener(_sync);
    _own?.dispose();
    super.dispose();
  }

  void _sync({bool notify = true}) {
    if (!mounted) return;
    final open = _controller.isOpen;
    if (open == _portal.isShowing) return;
    open ? _portal.show() : _portal.hide();
    if (notify) widget.onOpenChanged?.call(open);
  }

  /// O canto do gatilho, o canto da caixa e o afastamento, para cada lado e alinhamento.
  (Alignment, Alignment, Offset) _anchors() {
    final a = switch (widget.align) {
      GiroPopoverAlign.start => -1.0,
      GiroPopoverAlign.center => 0.0,
      GiroPopoverAlign.end => 1.0,
    };
    final o = widget.sideOffset;
    return switch (widget.side) {
      GiroPosition.bottom => (Alignment(a, 1), Alignment(a, -1), Offset(0, o)),
      GiroPosition.top => (Alignment(a, -1), Alignment(a, 1), Offset(0, -o)),
      GiroPosition.right => (Alignment(1, a), Alignment(-1, a), Offset(o, 0)),
      GiroPosition.left || GiroPosition.none => (Alignment(-1, a), Alignment(1, a), Offset(-o, 0)),
    };
  }

  Widget _overlay(BuildContext context) {
    final s = GiroPopoverSpec.of(context);
    final (target, follower, offset) = _anchors();
    return Align(
      alignment: Alignment.topLeft,
      child: CompositedTransformFollower(
        link: _link,
        targetAnchor: target,
        followerAnchor: follower,
        offset: offset,
        showWhenUnlinked: false,
        child: TapRegion(
          groupId: _group,
          onTapOutside: widget.asAnchor ? null : (_) => _controller.close(),
          child: CallbackShortcuts(
            bindings: {const SingleActivator(LogicalKeyboardKey.escape): _controller.close},
            child: FocusScope(
              autofocus: !widget.asAnchor,
              child: Semantics(
                container: true,
                explicitChildNodes: true,
                child: Material(
                  type: MaterialType.transparency,
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      color: s.background,
                      borderRadius: BorderRadius.circular(GiroPopoverSpec.radius),
                      boxShadow: GiroTokens.shadowOverlay,
                    ),
                    child: widget.content,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return CompositedTransformTarget(
      link: _link,
      child: TapRegion(
        groupId: _group,
        child: OverlayPortal(
          controller: _portal,
          overlayChildBuilder: _overlay,
          child: widget.builder(context, _controller),
        ),
      ),
    );
  }
}
