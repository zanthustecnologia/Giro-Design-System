import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';
import '../../types/giro_types.dart';
import '../buttons/giro_button.dart';

/// O Quantity do Giro: o campo de quantidade do React, com os botões de menos e mais em volta
/// do número.
///
/// ```dart
/// GiroQuantity(
///   value: _quantidade,
///   onChanged: (v) => setState(() => _quantidade = v),
/// )
///
/// // Com casas decimais (peso, por exemplo)
/// GiroQuantity(value: _peso, decimal: true, step: 0.5, onChanged: (v) => _peso = v)
/// ```
///
/// O valor fica entre [min] e [max]. No campo, as setas para cima e para baixo somam e tiram
/// [step]; Home vai ao mínimo e End ao máximo (sem decimais); Esc desfaz o que foi digitado.
class GiroQuantity extends StatefulWidget {
  const GiroQuantity({
    this.value = 0,
    this.onChanged,
    this.min = 0,
    this.max = 9999,
    this.step = 1,
    this.decimal = false,
    this.decimalPlaces = 2,
    this.decimalSeparator = ',',
    this.size = GiroSize.lg,
    this.inputSize,
    this.enabled = true,
    this.decrementLabel = 'Diminuir quantidade',
    this.incrementLabel = 'Aumentar quantidade',
    this.inputLabel = 'Quantidade',
    super.key,
  }) : assert(size == GiroSize.lg || size == GiroSize.sm, 'O Quantity tem os tamanhos lg e sm');

  /// O valor. Fora de [min] e [max], fica no limite.
  final double value;

  /// Chamado quando o valor muda, pelos botões, pelo teclado ou pelo que se digita.
  final ValueChanged<double>? onChanged;

  /// O menor valor (o `minValue` do React).
  final double min;

  /// O maior valor (o `maxValue` do React).
  final double max;

  /// Quanto os botões e as setas somam ou tiram (o `valueIncrement` do React).
  final double step;

  /// Aceita casas decimais.
  final bool decimal;

  /// Quantas casas decimais mostrar, com [decimal].
  final int decimalPlaces;

  /// O separador decimal: `,` ou `.`.
  final String decimalSeparator;

  /// `GiroSize.lg` ou `GiroSize.sm`: o tamanho dos botões, do texto e do espaço entre eles.
  final GiroSize size;

  /// A largura do campo em caracteres. Sem ela, o campo acompanha o número.
  final int? inputSize;

  /// Com `false`, o campo e os botões ficam desabilitados e esmaecidos.
  final bool enabled;

  /// O nome do botão de menos, para o leitor de tela.
  final String decrementLabel;

  /// O nome do botão de mais, para o leitor de tela.
  final String incrementLabel;

  /// O nome do campo, para o leitor de tela.
  final String inputLabel;

  @override
  State<GiroQuantity> createState() => _GiroQuantityState();
}

class _GiroQuantityState extends State<GiroQuantity> {
  late double _value = _clamp(widget.value);
  late final TextEditingController _controller = TextEditingController(text: _format(_value));
  final FocusNode _focus = FocusNode();

  @override
  void initState() {
    super.initState();
    _focus.addListener(() {
      if (!mounted) return;
      if (!_focus.hasFocus) _commit();
      setState(() {});
    });
  }

  @override
  void didUpdateWidget(GiroQuantity old) {
    super.didUpdateWidget(old);
    if (widget.value != old.value ||
        widget.min != old.min ||
        widget.max != old.max ||
        widget.decimal != old.decimal ||
        widget.decimalPlaces != old.decimalPlaces ||
        widget.decimalSeparator != old.decimalSeparator) {
      _value = _clamp(widget.value);
      _controller.text = _format(_value);
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    _focus.dispose();
    super.dispose();
  }

  double _clamp(double v) {
    final clamped = v.clamp(widget.min, widget.max).toDouble();
    // Arredonda nas casas mostradas: 0,1 + 0,2 vira 0,3, não 0,30000000000000004.
    return widget.decimal ? double.parse(clamped.toStringAsFixed(widget.decimalPlaces)) : clamped;
  }

  String _format(double v) => widget.decimal
      ? v.toStringAsFixed(widget.decimalPlaces).replaceAll('.', widget.decimalSeparator)
      : v.round().toString();

  double? _parse(String text) => widget.decimal
      ? double.tryParse(text.replaceAll(widget.decimalSeparator, '.'))
      : int.tryParse(text)?.toDouble();

  /// Põe [v] (no limite) como valor, reescreve o campo e avisa se mudou.
  void _set(double v) {
    final next = _clamp(v);
    final changed = next != _value;
    setState(() {
      _value = next;
      _controller.text = _format(next);
    });
    if (changed) widget.onChanged?.call(next);
  }

  void _typed(String text) {
    final parsed = _parse(text);
    if (parsed == null) {
      setState(() {});
      return;
    }
    final next = _clamp(parsed);
    setState(() => _value = next);
    widget.onChanged?.call(next);
  }

  /// Ao sair do campo ou no Enter: o texto vira o valor, formatado e no limite.
  void _commit() {
    final parsed = _parse(_controller.text);
    if (parsed == null) {
      setState(() => _controller.text = _format(_value));
    } else {
      _set(parsed);
    }
  }

  void _revert() {
    _controller.text = _format(_value);
    _focus.unfocus();
  }

  @override
  Widget build(BuildContext context) {
    final s = GiroQuantitySpec.of(context);
    final lg = widget.size == GiroSize.lg;
    final enabled = widget.enabled;
    final style = giroFont(context).copyWith(
      fontSize: lg ? GiroQuantitySpec.inputFontSizeLg : GiroQuantitySpec.inputFontSizeSm,
      fontWeight: GiroQuantitySpec.inputFontWeight,
      color: enabled ? s.inputColorDefault : s.inputColorDisabled,
    );
    final gap = lg ? GiroQuantitySpec.gapLg : GiroQuantitySpec.gapSm;
    final canDecrease = enabled && _value > widget.min;
    final canIncrease = enabled && _value < widget.max;

    // A largura do campo: o número digitado, ou [inputSize] caracteres (o `size` do input no React).
    final sample = widget.inputSize != null
        ? '0' * widget.inputSize!
        : (_controller.text.isEmpty ? '0' : _controller.text);
    final painter = TextPainter(
      text: TextSpan(text: sample, style: style),
      textDirection: TextDirection.ltr,
      textScaler: MediaQuery.textScalerOf(context),
    )..layout();
    // + 2: o cursor do campo.
    final width = painter.width + 2 + 2 * GiroQuantitySpec.inputPaddingInline;
    painter.dispose();

    final input = Semantics(
      label: widget.inputLabel,
      increasedValue: canIncrease ? _format(_clamp(_value + widget.step)) : null,
      decreasedValue: canDecrease ? _format(_clamp(_value - widget.step)) : null,
      onIncrease: canIncrease ? () => _set(_value + widget.step) : null,
      onDecrease: canDecrease ? () => _set(_value - widget.step) : null,
      child: CallbackShortcuts(
        bindings: {
          const SingleActivator(LogicalKeyboardKey.arrowUp): () => _set(_value + widget.step),
          const SingleActivator(LogicalKeyboardKey.arrowDown): () => _set(_value - widget.step),
          const SingleActivator(LogicalKeyboardKey.home): () => _set(widget.min),
          if (!widget.decimal) const SingleActivator(LogicalKeyboardKey.end): () => _set(widget.max),
          const SingleActivator(LogicalKeyboardKey.escape): _revert,
        },
        child: SizedBox(
          width: width,
          child: TextField(
            controller: _controller,
            focusNode: _focus,
            enabled: enabled,
            textAlign: TextAlign.center,
            style: style,
            decoration: const InputDecoration.collapsed(hintText: null).copyWith(
              contentPadding: const EdgeInsets.symmetric(horizontal: GiroQuantitySpec.inputPaddingInline),
            ),
            keyboardType: TextInputType.numberWithOptions(decimal: widget.decimal),
            inputFormatters: [
              FilteringTextInputFormatter.allow(
                RegExp(widget.decimal ? '[\\d${RegExp.escape(widget.decimalSeparator)}]' : r'\d'),
              ),
              // Um separador decimal só.
              TextInputFormatter.withFunction(
                (old, next) => next.text.split(widget.decimalSeparator).length > 2 ? old : next,
              ),
            ],
            onChanged: _typed,
            onSubmitted: (_) => _commit(),
          ),
        ),
      ),
    );

    return Opacity(
      opacity: enabled ? 1 : GiroQuantitySpec.disabledOpacity,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          GiroButton.outlined(
            text: widget.decrementLabel,
            iconOnly: true,
            icon: const Icon(FluentIcons.subtract_16_regular),
            size: widget.size,
            disable: !canDecrease,
            onPressed: canDecrease ? () => _set(_value - widget.step) : null,
          ),
          SizedBox(width: gap),
          // O contorno do foco fica por fora do campo, sem mudar o tamanho (o `outline-offset`).
          Stack(
            clipBehavior: Clip.none,
            children: [
              input,
              if (_focus.hasFocus)
                Positioned(
                  left: -GiroQuantitySpec.focusOutlineOffset,
                  top: -GiroQuantitySpec.focusOutlineOffset,
                  right: -GiroQuantitySpec.focusOutlineOffset,
                  bottom: -GiroQuantitySpec.focusOutlineOffset,
                  child: IgnorePointer(
                    child: DecoratedBox(
                      decoration: BoxDecoration(
                        border: Border.all(color: s.focusOutlineColor, width: GiroQuantitySpec.focusOutlineWidth),
                        borderRadius: BorderRadius.circular(GiroQuantitySpec.focusRadius),
                      ),
                    ),
                  ),
                ),
            ],
          ),
          SizedBox(width: gap),
          GiroButton.outlined(
            text: widget.incrementLabel,
            iconOnly: true,
            icon: const Icon(FluentIcons.add_16_regular),
            size: widget.size,
            disable: !canIncrease,
            onPressed: canIncrease ? () => _set(_value + widget.step) : null,
          ),
        ],
      ),
    );
  }
}
