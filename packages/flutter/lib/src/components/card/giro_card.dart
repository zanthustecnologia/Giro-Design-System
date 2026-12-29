import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O fundo do [GiroCard].
enum GiroCardVariant {
  /// Fundo da superfície, com borda.
  outlined,

  /// Fundo rebaixado (`backgroundFilled`), sem borda. Só no Flutter.
  filled,
}

/// O Card do Giro: uma caixa com borda e canto dos tokens, e o recuo do conteúdo.
///
/// ```dart
/// GiroCard(
///   onTap: abrirPedido,
///   child: const Text('Pedido 1042'),
/// )
/// ```
///
/// Com [onTap], o card inteiro responde ao toque e a borda fica da marca no hover e no foco.
class GiroCard extends StatefulWidget {
  const GiroCard({
    required this.child,
    this.variant = GiroCardVariant.outlined,
    this.onTap,
    this.radius = GiroCardSpec.radius,
    this.padding = const EdgeInsets.all(GiroCardSpec.padding),
    super.key,
  });

  /// O conteúdo do card.
  final Widget child;

  /// O fundo: com borda (padrão) ou rebaixado.
  final GiroCardVariant variant;

  /// A ação do toque. Sem ela, o card não é clicável.
  final VoidCallback? onTap;

  /// O raio do canto, de um token (`GiroTokens.radius*`).
  final double radius;

  /// O recuo do conteúdo. `EdgeInsets.zero` para o conteúdo encostar na borda.
  final EdgeInsetsGeometry padding;

  @override
  State<GiroCard> createState() => _GiroCardState();
}

class _GiroCardState extends State<GiroCard> {
  var _hovered = false;
  var _focused = false;

  @override
  Widget build(BuildContext context) {
    final s = GiroCardSpec.of(context);
    final filled = widget.variant == GiroCardVariant.filled;
    final highlighted = widget.onTap != null && (_hovered || _focused);
    // O card filled tem a borda transparente: no hover, a borda aparece sem mexer no tamanho.
    final border =
        highlighted
            ? s.borderHover
            : filled
            ? Colors.transparent
            : s.borderDefault;
    final content = Padding(padding: widget.padding, child: widget.child);

    return Material(
      color: filled ? s.backgroundFilled : s.backgroundDefault,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(widget.radius),
        side: BorderSide(color: border, width: GiroCardSpec.borderWidth),
      ),
      clipBehavior: Clip.antiAlias,
      child:
          widget.onTap == null
              ? content
              : Semantics(
                button: true,
                child: InkWell(
                  onTap: widget.onTap,
                  onHover: (value) => setState(() => _hovered = value),
                  onFocusChange: (value) => setState(() => _focused = value),
                  // O hover e o foco do Giro são a borda da marca, sem o realce do Material.
                  hoverColor: Colors.transparent,
                  focusColor: Colors.transparent,
                  child: content,
                ),
              ),
    );
  }
}
