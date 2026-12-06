import 'package:flutter/material.dart';
import '../../src/giro_font.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import '../../src/giro_field.dart';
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

  @override
  State<GiroTextField> createState() => _GiroTextFieldState();
}

class _GiroTextFieldState extends State<GiroTextField> {
  late TextEditingController _controller;
  late FocusNode _focusNode;
  bool _hasFocus = false;
  bool _hasText = false;

  @override
  void initState() {
    super.initState();
    _controller = widget.controller ?? TextEditingController();
    _focusNode = FocusNode();
    
    _hasText = _controller.text.isNotEmpty;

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
  }

  @override
  void dispose() {
    _focusNode.removeListener(_handleFocusChange);
    _controller.removeListener(_handleTextChange);
    _focusNode.dispose();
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
  }

  void _clearText() {
    _controller.clear();
    widget.onChanged?.call('');
  }

  @override
  Widget build(BuildContext context) {
    final field = giroTextFieldStyle(GiroTextFieldSpec.of(context));
    final font = giroFont(context);
    final isError = widget.errorText != null;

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

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (widget.label != null)
          GiroFieldLabel(text: widget.label!, required: widget.required, error: isError, enabled: widget.enabled),
        SizedBox(
          height: field.height,
          child: TextField(
            controller: _controller,
            focusNode: _focusNode,
            onChanged: widget.onChanged,
            keyboardType: widget.keyboardType,
            obscureText: widget.obscureText,
            enabled: widget.enabled,
            style: giroFieldTextStyle(field, font, enabled: widget.enabled),
            decoration: InputDecoration(
              hintText: widget.hintText,
              // O erro aparece abaixo (GiroFieldHelper): aqui ele só marca o estado, sem mudar a altura.
              error: isError ? const SizedBox.shrink() : null,
              suffixIcon: suffix == null
                  ? null
                  : Padding(padding: EdgeInsetsDirectional.only(end: field.iconOffset), child: suffix),
              suffixIconConstraints: BoxConstraints(minHeight: field.height),
            ).applyDefaults(giroInputDecorationTheme(field, font)),
          ),
        ),
        if (widget.errorText != null || widget.helperText != null)
          GiroFieldHelper(
            field: field,
            text: widget.errorText ?? widget.helperText!,
            error: isError,
            enabled: widget.enabled,
          ),
      ],
    );
  }
}
