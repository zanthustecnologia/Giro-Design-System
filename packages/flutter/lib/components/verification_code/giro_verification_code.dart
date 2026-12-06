import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../src/giro_font.dart';
import '../../tokens/giro_specs.dart';

/// O que o código aceita (o `validationType` do React).
enum GiroVerificationCodeType { numeric, alphanumeric, alpha }

/// O VerificationCode do Giro: o código de verificação do React, uma caixa por caractere.
///
/// ```dart
/// GiroVerificationCode(
///   length: 6,
///   onCompleted: (codigo) => verificar(codigo),
///   errorText: _erro,
/// )
/// ```
///
/// Por baixo há um campo só, com o código inteiro: colar, apagar e o preenchimento automático do
/// código que chega por SMS funcionam como num campo de texto. As caixas só mostram os caracteres.
class GiroVerificationCode extends StatefulWidget {
  const GiroVerificationCode({
    this.length = 6,
    this.validationType = GiroVerificationCodeType.numeric,
    this.controller,
    this.onChanged,
    this.onCompleted,
    this.errorText,
    this.enabled = true,
    this.readOnly = false,
    this.autofocus = false,
    this.semanticLabel = 'Código de verificação',
    super.key,
  }) : assert(length > 0, 'O código precisa de ao menos uma caixa');

  /// Quantas caixas (caracteres).
  final int length;

  /// Números, letras ou os dois.
  final GiroVerificationCodeType validationType;

  /// Guarda o código. Sem ele, o widget guarda o próprio.
  final TextEditingController? controller;

  /// Chamado a cada caractere digitado ou apagado.
  final ValueChanged<String>? onChanged;

  /// Chamado quando todas as caixas estão preenchidas (o `onAutoSubmit` do React).
  final ValueChanged<String>? onCompleted;

  /// Com texto, as caixas ficam com a borda de erro e a mensagem aparece embaixo. Com `''`, só a
  /// borda (o `hasError` sem `errorMessage` do React).
  final String? errorText;

  /// Com `false`, as caixas ficam desabilitadas.
  final bool enabled;

  /// Mostra o código sem deixar mudar.
  final bool readOnly;

  /// Já abre com o foco (e o teclado).
  final bool autofocus;

  /// O nome do campo para o leitor de tela.
  final String semanticLabel;

  @override
  State<GiroVerificationCode> createState() => _GiroVerificationCodeState();
}

class _GiroVerificationCodeState extends State<GiroVerificationCode> {
  TextEditingController? _own;
  final FocusNode _focus = FocusNode();
  int? _hovered;

  TextEditingController get _controller => widget.controller ?? (_own ??= TextEditingController());

  @override
  void initState() {
    super.initState();
    _controller.addListener(_rebuild);
    _focus.addListener(_rebuild);
  }

  @override
  void didUpdateWidget(GiroVerificationCode old) {
    super.didUpdateWidget(old);
    if (widget.controller != old.controller) {
      (old.controller ?? _own)?.removeListener(_rebuild);
      _controller.addListener(_rebuild);
    }
  }

  @override
  void dispose() {
    _controller.removeListener(_rebuild);
    _own?.dispose();
    _focus.dispose();
    super.dispose();
  }

  void _rebuild() {
    if (mounted) setState(() {});
  }

  void _changed(String value) {
    widget.onChanged?.call(value);
    if (value.length == widget.length) widget.onCompleted?.call(value);
  }

  void _tap() {
    if (_focus.hasFocus) {
      // Já com foco, o toque traz o teclado de volta, se a pessoa o fechou.
      SystemChannels.textInput.invokeMethod<void>('TextInput.show');
    } else {
      _focus.requestFocus();
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = GiroVerificationCodeSpec.of(context);
    final font = giroFont(context).copyWith(fontSize: GiroVerificationCodeSpec.inputFontSize);
    final text = _controller.text;
    final enabled = widget.enabled;
    final error = widget.errorText != null;
    final active = _focus.hasFocus ? math.min(text.length, widget.length - 1) : -1;
    final numeric = widget.validationType == GiroVerificationCodeType.numeric;
    final allowed = switch (widget.validationType) {
      GiroVerificationCodeType.numeric => RegExp(r'\d'),
      GiroVerificationCodeType.alphanumeric => RegExp(r'[a-zA-Z\d]'),
      GiroVerificationCodeType.alpha => RegExp('[a-zA-Z]'),
    };

    Widget box(int i) {
      final focused = i == active;
      final Color border;
      if (!enabled) {
        border = s.inputBorderDisabled;
      } else if (error) {
        border = s.inputBorderError;
      } else if (focused) {
        border = s.inputBorderFocus;
      } else if (_hovered == i) {
        border = s.inputBorderHover;
      } else {
        border = s.inputBorderDefault;
      }
      return MouseRegion(
        cursor: enabled ? SystemMouseCursors.text : SystemMouseCursors.forbidden,
        onEnter: (_) => setState(() => _hovered = i),
        onExit: (_) => setState(() => _hovered = null),
        child: Container(
          width: GiroVerificationCodeSpec.inputWidth,
          height: GiroVerificationCodeSpec.inputHeight,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            border: Border.all(
              color: border,
              width: focused
                  ? GiroVerificationCodeSpec.inputBorderWidthFocus
                  : GiroVerificationCodeSpec.inputBorderWidthDefault,
            ),
            borderRadius: BorderRadius.circular(GiroVerificationCodeSpec.inputRadius),
          ),
          child: Text(
            i < text.length ? text[i] : '',
            style: font.copyWith(color: enabled ? s.colors.textPrimary : s.inputColorDisabled),
          ),
        ),
      );
    }

    // O campo de verdade, por baixo das caixas: guarda o código e fala com o teclado e o leitor
    // de tela, sem aparecer.
    final field = TextSelectionTheme(
      data: const TextSelectionThemeData(selectionColor: Colors.transparent),
      child: Semantics(
        label: widget.semanticLabel,
        child: TextField(
          controller: _controller,
          focusNode: _focus,
          enabled: enabled,
          readOnly: widget.readOnly,
          autofocus: widget.autofocus,
          showCursor: false,
          autocorrect: false,
          enableSuggestions: false,
          style: font.copyWith(color: Colors.transparent),
          decoration: const InputDecoration.collapsed(hintText: null),
          keyboardType: numeric ? TextInputType.number : TextInputType.text,
          autofillHints: const [AutofillHints.oneTimeCode],
          inputFormatters: [
            FilteringTextInputFormatter.allow(allowed),
            LengthLimitingTextInputFormatter(widget.length),
          ],
          onChanged: _changed,
        ),
      ),
    );

    final boxes = SizedBox(
      width: widget.length * GiroVerificationCodeSpec.inputWidth +
          (widget.length - 1) * GiroVerificationCodeSpec.gap,
      height: GiroVerificationCodeSpec.inputHeight,
      child: Stack(
        children: [
          Positioned.fill(child: field),
          Positioned.fill(
            child: ExcludeSemantics(
              child: GestureDetector(
                onTap: enabled && !widget.readOnly ? _tap : null,
                child: Row(
                  spacing: GiroVerificationCodeSpec.gap,
                  children: [for (var i = 0; i < widget.length; i++) box(i)],
                ),
              ),
            ),
          ),
        ],
      ),
    );

    final message = widget.errorText;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        boxes,
        if (message != null && message.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(top: GiroVerificationCodeSpec.errorMarginTop),
            child: Semantics(
              liveRegion: true,
              child: Text(
                message,
                style: giroFont(context).copyWith(
                  fontSize: GiroVerificationCodeSpec.errorFontSize,
                  fontWeight: GiroVerificationCodeSpec.errorFontWeight,
                  color: s.errorColor,
                ),
              ),
            ),
          ),
      ],
    );
  }
}
