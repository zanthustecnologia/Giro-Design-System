// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroDropdown<T> extends StatelessWidget {
  final T? value;
  final List<DropdownMenuItem<T>> items;
  final ValueChanged<T?>? onChanged;
  final String? hint;
  final bool disabled;

  const GiroDropdown({
    super.key,
    this.value,
    required this.items,
    this.onChanged,
    this.hint,
    this.disabled = false,
  });

  @override
  Widget build(BuildContext context) {
    return DropdownButtonFormField<T>(
      value: value,
      items: items,
      onChanged: disabled ? null : onChanged,
      hint: hint != null ? Text(hint!) : null,
      decoration: InputDecoration(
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
      ),
    );
  }
}
