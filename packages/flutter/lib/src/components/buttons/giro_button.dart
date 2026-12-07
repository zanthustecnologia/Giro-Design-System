import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../types/giro_types.dart';
import 'button_theme.dart';

enum GiroButtonVariant {
  filled,
  outlined,
  text,
}

class GiroButton extends StatelessWidget {
  // Construtor BASE
  const GiroButton({
    required this.text,
    required this.onPressed,
    this.variant = GiroButtonVariant.filled,
    this.size = GiroSize.lg,
    this.iconPosition = GiroPosition.left,
    this.icon,
    this.iconOnly = false,
    this.fullWidth = false,
    this.enabled = true,
    this.loading = false,
    super.key,
  })  : _bar = false,
        assert(
          iconPosition == GiroPosition.left ||
              iconPosition == GiroPosition.right ||
              iconPosition == GiroPosition.none,
          'GiroButton only supports left, right, or none for iconPosition.',
        ),
        assert(
          size == GiroSize.lg || size == GiroSize.sm,
          'GiroButton only supports lg or sm for size.',
        ),
        assert(
          variant == GiroButtonVariant.filled ||
              variant == GiroButtonVariant.outlined ||
              variant == GiroButtonVariant.text,
          'GiroButton only supports filled, outlined, or text for variant.',
        );

  // Construtor FILLED
  const GiroButton.filled({
    required String text,
    required VoidCallback? onPressed,
    GiroSize size = GiroSize.lg,
    GiroPosition iconPosition = GiroPosition.left,
    Widget? icon,
    bool iconOnly = false,
    bool fullWidth = false,
    bool enabled = true,
    bool loading = false,
    Key? key,
  }) : this(
          variant: GiroButtonVariant.filled,
          text: text,
          onPressed: onPressed,
          size: size,
          iconPosition: iconPosition,
          icon: icon,
          iconOnly: iconOnly,
          fullWidth: fullWidth,
          enabled: enabled,
          loading: loading,
          key: key,
        );

  // Construtor OUTLINED
  const GiroButton.outlined({
    required String text,
    required VoidCallback? onPressed,
    GiroSize size = GiroSize.lg,
    GiroPosition iconPosition = GiroPosition.left,
    Widget? icon,
    bool iconOnly = false,
    bool fullWidth = false,
    bool enabled = true,
    bool loading = false,
    Key? key,
  }) : this(
          variant: GiroButtonVariant.outlined,
          text: text,
          onPressed: onPressed,
          size: size,
          iconPosition: iconPosition,
          icon: icon,
          iconOnly: iconOnly,
          fullWidth: fullWidth,
          enabled: enabled,
          loading: loading,
          key: key,
        );

  // Construtor TEXT
  const GiroButton.text({
    required String text,
    required VoidCallback? onPressed,
    GiroSize size = GiroSize.lg,
    GiroPosition iconPosition = GiroPosition.left,
    Widget? icon,
    bool iconOnly = false,
    bool fullWidth = false,
    bool enabled = true,
    bool loading = false,
    Key? key,
  }) : this(
          variant: GiroButtonVariant.text,
          text: text,
          onPressed: onPressed,
          size: size,
          iconPosition: iconPosition,
          icon: icon,
          iconOnly: iconOnly,
          fullWidth: fullWidth,
          enabled: enabled,
          loading: loading,
          key: key,
        );

  /// Botão de barra, só com ícone, para as ações do `AppBar` e de outras barras: o ícone no
  /// tamanho e na cor do `IconTheme` em volta (no `AppBar`, os do token `appBar.icon`), sem
  /// a cor da marca, e o hover do botão de texto. O `text` é o nome acessível. Só no Flutter.
  const GiroButton.bar({
    required this.text,
    required Widget this.icon,
    required this.onPressed,
    this.enabled = true,
    super.key,
  })  : variant = GiroButtonVariant.text,
        size = GiroSize.lg,
        iconPosition = GiroPosition.left,
        iconOnly = true,
        fullWidth = false,
        loading = false,
        _bar = true;

  bool get _isLg => size == GiroSize.lg;
  bool get _hasIcon =>
      icon != null && !iconOnly && iconPosition != GiroPosition.none;
  bool get _iconRight => iconPosition == GiroPosition.right;

  final GiroButtonVariant variant; // 'filled' | 'outlined' | 'text'
  final GiroSize size; // 'lg' | 'sm'
  final GiroPosition iconPosition; // 'left' | 'right' | 'none'

  final VoidCallback? onPressed;
  final String text;
  final Widget? icon;

  final bool iconOnly;
  final bool fullWidth;
  final bool enabled;

  /// Carregando: o spinner toma o lugar do conteúdo, o botão mantém a largura e as cores e
  /// não responde ao toque.
  final bool loading;

  /// Botão de barra ([GiroButton.bar]).
  final bool _bar;

  @override
  Widget build(BuildContext context) {
    final spec = GiroButtonSpec.of(context);
    final font = giroFont(context);
    final height = _isLg ? GiroButtonSpec.lgHeight : GiroButtonSpec.smHeight;
    final square = _isLg ? GiroButtonSpec.lgIconSize : GiroButtonSpec.smIconSize;
    final minWidth = iconOnly ? square : (_isLg ? GiroButtonSpec.lgMinWidth : GiroButtonSpec.smMinWidth);

    final local = ButtonStyle(
      minimumSize: WidgetStatePropertyAll(Size(minWidth, height)),
      maximumSize: WidgetStatePropertyAll(Size(double.infinity, height)),
      fixedSize: iconOnly ? WidgetStatePropertyAll(Size(square, square)) : null,
      padding: WidgetStatePropertyAll(iconOnly ? EdgeInsets.zero : _padding()),
    );
    final onTap = enabled ? onPressed : null;
    // Carregando, o botão ignora o toque sem ficar com as cores de desabilitado.
    final busy = loading && onTap != null;
    final child = busy
        ? Stack(
            alignment: Alignment.center,
            children: [
              Opacity(opacity: 0, alwaysIncludeSemantics: true, child: _buildChild()),
              const ExcludeSemantics(child: _GiroSpinner()),
            ],
          )
        : _buildChild();

    final Widget button = _bar
        ? TextButton(
            onPressed: onTap,
            style: local.merge(giroBarButtonStyle(spec, font, IconTheme.of(context))),
            child: child,
          )
        : switch (variant) {
            GiroButtonVariant.filled =>
              FilledButton(onPressed: busy ? _ignore : onTap, style: local.merge(giroFilledButtonStyle(spec, font)), child: child),
            GiroButtonVariant.outlined =>
              OutlinedButton(onPressed: busy ? _ignore : onTap, style: local.merge(giroOutlinedButtonStyle(spec, font)), child: child),
            GiroButtonVariant.text =>
              TextButton(onPressed: busy ? _ignore : onTap, style: local.merge(giroTextButtonStyle(spec, font)), child: child),
          };

    final Widget result = busy ? IgnorePointer(child: button) : button;
    if (fullWidth) return SizedBox(width: double.infinity, height: height, child: result);
    return result;
  }

  static void _ignore() {}

  /// Espaço interno de cada lado. Com ícone, o lado do ícone é menor.
  EdgeInsetsDirectional _padding() {
    final (double side, double iconSide) = switch ((variant, _isLg)) {
      (GiroButtonVariant.text, true) => (GiroButtonSpec.textLgPaddingInline, GiroButtonSpec.textLgPaddingInline),
      (GiroButtonVariant.text, false) => (GiroButtonSpec.textSmPaddingInline, GiroButtonSpec.textSmPaddingInlineIcon),
      (_, true) => (GiroButtonSpec.lgPaddingInline, GiroButtonSpec.lgPaddingInlineIcon),
      (_, false) => (GiroButtonSpec.smPaddingInline, GiroButtonSpec.smPaddingInlineIcon),
    };
    if (!_hasIcon) return EdgeInsetsDirectional.symmetric(horizontal: side);
    return _iconRight
        ? EdgeInsetsDirectional.only(start: side, end: iconSide)
        : EdgeInsetsDirectional.only(start: iconSide, end: side);
  }

  Widget _buildChild() {
    if (iconOnly && icon != null) {
      // Só ícone: o text vira o nome acessível do botão (leitores de tela).
      return Semantics(label: text, child: icon);
    }
    if (!_hasIcon) return Text(text);

    const gap = SizedBox(width: GiroButtonSpec.gap);
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: _iconRight ? [Text(text), gap, icon!] : [icon!, gap, Text(text)],
    );
  }
}

/// O spinner do botão carregando: o `spinner_ios` do Fluent, uma volta por segundo. Com a
/// redução de movimento do sistema ligada, fica parado.
class _GiroSpinner extends StatefulWidget {
  const _GiroSpinner();

  @override
  State<_GiroSpinner> createState() => _GiroSpinnerState();
}

class _GiroSpinnerState extends State<_GiroSpinner> with SingleTickerProviderStateMixin {
  late final _turns = AnimationController(vsync: this, duration: const Duration(seconds: 1));

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (MediaQuery.disableAnimationsOf(context)) {
      _turns.stop();
    } else if (!_turns.isAnimating) {
      _turns.repeat();
    }
  }

  @override
  void dispose() {
    _turns.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) =>
      RotationTransition(turns: _turns, child: const Icon(FluentIcons.spinner_ios_16_regular));
}
