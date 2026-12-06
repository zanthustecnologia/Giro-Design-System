import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../giro_field.dart';
import '../../giro_font.dart';
import '../../tokens/giro_specs.dart';

/// O TextArea do Giro: o campo de várias linhas, com a mesma moldura do
/// [GiroTextField] (rótulo, ajuda, erro) e o contador de caracteres.
///
/// ```dart
/// GiroTextArea(
///   label: 'Observações',
///   hintText: 'Escreva aqui',
///   maxLength: 200,
///   showCounter: true,
///   onChanged: (texto) => _obs = texto,
/// )
/// ```
///
/// O campo começa com a altura mínima do token e cresce com o texto; [maxLines] põe um teto,
/// e daí para frente ele rola.
class GiroTextArea extends StatefulWidget {
  const GiroTextArea({
    this.label,
    this.hintText,
    this.helperText,
    this.errorText,
    this.required = false,
    this.controller,
    this.onChanged,
    this.maxLength,
    this.showCounter = false,
    this.minLines,
    this.maxLines,
    this.enabled = true,
    this.validator,
    this.onSaved,
    super.key,
  });

  final String? label;

  /// O texto de exemplo, com o campo vazio.
  final String? hintText;

  /// A ajuda, abaixo do campo.
  final String? helperText;

  /// Com texto, o campo fica com erro e a mensagem toma o lugar da ajuda.
  final String? errorText;

  /// Marca o rótulo com o asterisco e o campo como obrigatório para o leitor de tela.
  final bool required;

  final TextEditingController? controller;
  final ValueChanged<String>? onChanged;

  /// O máximo de caracteres; o que passar é cortado.
  final int? maxLength;

  /// Mostra "12/200" à direita da ajuda; precisa de [maxLength].
  final bool showCounter;

  /// Linhas mínimas. Sem elas, a altura mínima do token (`minHeight`).
  final int? minLines;

  /// Linhas máximas antes de rolar. Sem elas, o campo cresce com o texto.
  final int? maxLines;

  final bool enabled;

  /// Dentro de um [Form], `validate()` chama com o texto; o que voltar é o erro abaixo do campo
  /// (`null` é válido). O [errorText], quando vem, tem a preferência.
  final FormFieldValidator<String>? validator;

  /// Dentro de um [Form], `save()` chama com o texto.
  final FormFieldSetter<String>? onSaved;

  @override
  State<GiroTextArea> createState() => _GiroTextAreaState();
}

class _GiroTextAreaState extends State<GiroTextArea> {
  TextEditingController? _own;
  final _formField = GlobalKey<FormFieldState<String>>();

  /// O texto ao criar o campo: o `reset()` do Form volta para ele.
  late String _initialText;
  late String _text;

  TextEditingController get _controller => widget.controller ?? (_own ??= TextEditingController());

  @override
  void initState() {
    super.initState();
    _initialText = _text = _controller.text;
    _controller.addListener(_rebuild);
  }

  @override
  void didUpdateWidget(GiroTextArea old) {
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
    super.dispose();
  }

  void _rebuild() {
    // Só o contador depende do texto.
    if (mounted && widget.showCounter) setState(() {});
    // Só o texto conta para o Form; mudar a seleção não.
    if (_controller.text != _text) {
      _text = _controller.text;
      _formField.currentState?.didChange(_text);
    }
  }

  @override
  Widget build(BuildContext context) {
    final field = giroTextAreaStyle(GiroTextAreaSpec.of(context));
    final font = giroFont(context);
    final max = widget.maxLength;
    final inset = field.borderWidth;
    final validator = widget.validator;
    final onSaved = widget.onSaved;

    return GiroFormField<String>(
      key: _formField,
      enabled: widget.enabled,
      validator: validator == null ? null : (_) => validator(_controller.text),
      onSaved: onSaved == null ? null : (_) => onSaved(_controller.text),
      onRestore: () => _controller.text = _initialText,
      builder: (state) => _build(field, font, max, inset, widget.errorText ?? state.errorText),
    );
  }

  Widget _build(GiroFieldStyle field, TextStyle font, int? max, double inset, String? errorText) {
    return GiroFieldFrame(
      field: field,
      label: widget.label,
      helperText: widget.helperText,
      errorText: errorText,
      required: widget.required,
      enabled: widget.enabled,
      counter: widget.showCounter && max != null ? '${_controller.text.characters.length}/$max' : null,
      child: ConstrainedBox(
        constraints: BoxConstraints(minHeight: field.height),
        child: TextField(
          controller: _controller,
          onChanged: widget.onChanged,
          enabled: widget.enabled,
          keyboardType: TextInputType.multiline,
          minLines: widget.minLines,
          maxLines: widget.maxLines,
          inputFormatters: [if (max != null) LengthLimitingTextInputFormatter(max)],
          style: giroFieldTextStyle(field, font, enabled: widget.enabled)
              .copyWith(height: GiroTextAreaSpec.lineHeight),
          decoration: InputDecoration(
            hintText: widget.hintText,
            // O erro aparece abaixo (GiroFieldFrame): aqui ele só marca o estado.
            error: errorText != null ? const SizedBox.shrink() : null,
            // A borda fica por fora do recuo do texto.
            contentPadding: EdgeInsets.symmetric(
              horizontal: GiroTextAreaSpec.paddingInline + inset,
              vertical: GiroTextAreaSpec.paddingBlock + inset,
            ),
          ).applyDefaults(giroInputDecorationTheme(field, font)),
        ),
      ),
    );
  }
}
