import 'package:flutter/material.dart';
import '../../giro_font.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import '../../giro_field.dart';
import '../../tokens/giro_specs.dart';

class GiroTextField extends StatefulWidget {
  const GiroTextField({
    super.key,
    this.label,
    this.hintText,
    this.errorText,
    this.helperText,
    this.required = false,
    this.controller,
    this.onChanged,
    this.keyboardType,
    this.obscureText = false,
    this.enabled = true,
    this.suffixIcon,
    this.validator,
    this.onSaved,
    this.focusNode,
    this.onSubmitted,
  });

  final String? label;
  final String? hintText;
  final String? errorText;
  final String? helperText;
  final bool required;
  final TextEditingController? controller;
  final ValueChanged<String>? onChanged;
  final TextInputType? keyboardType;
  final bool obscureText;
  final bool enabled;
  final Widget? suffixIcon;

  /// Dentro de um [Form], `validate()` chama com o texto; o que voltar é o erro abaixo do campo
  /// (`null` é válido). O [errorText], quando vem, tem a preferência.
  final FormFieldValidator<String>? validator;

  /// Dentro de um [Form], `save()` chama com o texto.
  final FormFieldSetter<String>? onSaved;

  /// O foco do campo, para o app pedir ou acompanhar o foco. Sem ele, o campo cria o seu.
  final FocusNode? focusNode;

  /// Chamado com o texto quando a pessoa confirma no teclado (Enter, ou a ação do teclado virtual).
  final ValueChanged<String>? onSubmitted;

  @override
  State<GiroTextField> createState() => _GiroTextFieldState();
}

class _GiroTextFieldState extends State<GiroTextField> {
  late TextEditingController _controller;
  late FocusNode _focusNode;
  bool _hasFocus = false;
  bool _hasText = false;
  final _formField = GlobalKey<FormFieldState<String>>();

  /// O texto ao criar o campo: o `reset()` do Form volta para ele.
  late String _initialText;
  late String _text;

  @override
  void initState() {
    super.initState();
    _controller = widget.controller ?? TextEditingController();
    _focusNode = widget.focusNode ?? FocusNode();

    _hasText = _controller.text.isNotEmpty;
    _initialText = _text = _controller.text;

    _focusNode.addListener(_handleFocusChange);
    _controller.addListener(_handleTextChange);
  }

  @override
  void didUpdateWidget(GiroTextField oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.controller != oldWidget.controller) {
      _controller.removeListener(_handleTextChange);
      if (oldWidget.controller == null) {
        _controller.dispose(); // Dispose local controller if we are switching to external
      }
      
      _controller = widget.controller ?? TextEditingController();
      _controller.addListener(_handleTextChange);
      _hasText = _controller.text.isNotEmpty;
    }
    if (widget.focusNode != oldWidget.focusNode) {
      _focusNode.removeListener(_handleFocusChange);
      if (oldWidget.focusNode == null) _focusNode.dispose();
      _focusNode = widget.focusNode ?? FocusNode();
      _focusNode.addListener(_handleFocusChange);
      _hasFocus = _focusNode.hasFocus;
    }
  }

  @override
  void dispose() {
    _focusNode.removeListener(_handleFocusChange);
    _controller.removeListener(_handleTextChange);
    if (widget.focusNode == null) _focusNode.dispose();
    if (widget.controller == null) {
      _controller.dispose();
    }
    super.dispose();
  }

  void _handleFocusChange() {
    setState(() {
      _hasFocus = _focusNode.hasFocus;
    });
  }

  void _handleTextChange() {
    setState(() {
      _hasText = _controller.text.isNotEmpty;
    });
    // Só o texto conta para o Form; mudar a seleção não.
    if (_controller.text != _text) {
      _text = _controller.text;
      _formField.currentState?.didChange(_text);
    }
  }

  void _clearText() {
    _controller.clear();
    widget.onChanged?.call('');
  }

  @override
  Widget build(BuildContext context) {
    final field = giroTextFieldStyle(GiroTextFieldSpec.of(context));
    final font = giroFont(context);
    final validator = widget.validator;
    final onSaved = widget.onSaved;

    return GiroFormField<String>(
      key: _formField,
      enabled: widget.enabled,
      validator: validator == null ? null : (_) => validator(_controller.text),
      onSaved: onSaved == null ? null : (_) => onSaved(_controller.text),
      onRestore: () => _controller.text = _initialText,
      builder: (state) => _build(context, field, font, widget.errorText ?? state.errorText),
    );
  }

  Widget _build(BuildContext context, GiroFieldStyle field, TextStyle font, String? errorText) {
    final isError = errorText != null;

    Widget? suffix;
    if (_hasFocus && _hasText) {
      suffix = IconButton(
        icon: Icon(FluentIcons.dismiss_16_regular, size: field.iconSize),
        tooltip: MaterialLocalizations.of(context).deleteButtonTooltip,
        onPressed: _clearText,
      );
    } else if (widget.suffixIcon != null) {
      suffix = IconTheme.merge(data: IconThemeData(size: field.iconSize), child: widget.suffixIcon!);
    }

    return GiroFieldFrame(
      field: field,
      label: widget.label,
      helperText: widget.helperText,
      errorText: errorText,
      required: widget.required,
      enabled: widget.enabled,
      child: SizedBox(
        height: field.height,
        child: TextField(
          controller: _controller,
          focusNode: _focusNode,
          onChanged: widget.onChanged,
          onSubmitted: widget.onSubmitted,
          keyboardType: widget.keyboardType,
          obscureText: widget.obscureText,
          enabled: widget.enabled,
          style: giroFieldTextStyle(field, font, enabled: widget.enabled),
          decoration: InputDecoration(
            hintText: widget.hintText,
            // O erro aparece abaixo (GiroFieldFrame): aqui ele só marca o estado, sem mudar a altura.
            error: isError ? const SizedBox.shrink() : null,
            suffixIcon: suffix == null
                ? null
                : Padding(padding: EdgeInsetsDirectional.only(end: field.iconOffset), child: suffix),
            suffixIconConstraints: BoxConstraints(minHeight: field.height),
          ).applyDefaults(giroInputDecorationTheme(field, font)),
        ),
      ),
    );
  }
}
