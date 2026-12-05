// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroInput extends StatelessWidget {
  final TextEditingController? controller;
  final String? label;
  final String? hint;
  final String? errorText;
  final bool obscureText;
  final TextInputType? keyboardType;
  final ValueChanged<String>? onChanged;
  final VoidCallback? onTap;
  final bool readOnly;
  final Widget? prefixIcon;
  final Widget? suffixIcon;
  final int? maxLines;
  final int? minLines;

  const GiroInput({
    super.key,
    this.controller,
    this.label,
    this.hint,
    this.errorText,
    this.obscureText = false,
    this.keyboardType,
    this.onChanged,
    this.onTap,
    this.readOnly = false,
    this.prefixIcon,
    this.suffixIcon,
    this.maxLines = 1,
    this.minLines,
  });

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      obscureText: obscureText,
      keyboardType: keyboardType,
      onChanged: onChanged,
      onTap: onTap,
      readOnly: readOnly,
      maxLines: maxLines,
      minLines: minLines,
      decoration: InputDecoration(
        labelText: label,
        hintText: hint,
        errorText: errorText,
        prefixIcon: prefixIcon,
        suffixIcon: suffixIcon,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: GiroSpacing.md,
          vertical: GiroSpacing.sm,
        ),
        border: OutlineInputBorder(
          borderRadius: GiroBorderRadius.borderRadiusMd,
          borderSide: const BorderSide(color: GiroColors.gray300),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: GiroBorderRadius.borderRadiusMd,
          borderSide: const BorderSide(color: GiroColors.gray300),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: GiroBorderRadius.borderRadiusMd,
          borderSide: const BorderSide(color: GiroColors.primary, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: GiroBorderRadius.borderRadiusMd,
          borderSide: const BorderSide(color: GiroColors.error),
        ),
      ),
    );
  }
}
