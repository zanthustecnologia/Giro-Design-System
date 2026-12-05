// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroChip extends StatelessWidget {
  final String label;
  final VoidCallback? onDeleted;
  final VoidCallback? onTap;
  final Widget? avatar;
  final bool selected;

  const GiroChip({
    super.key,
    required this.label,
    this.onDeleted,
    this.onTap,
    this.avatar,
    this.selected = false,
  });

  @override
  Widget build(BuildContext context) {
    if (onDeleted != null) {
      return Chip(
        label: Text(label),
        avatar: avatar,
        onDeleted: onDeleted,
        backgroundColor: selected ? GiroColors.primary : GiroColors.gray100,
        labelStyle: TextStyle(
          color: selected ? GiroColors.onPrimary : GiroColors.onSurface,
          fontSize: GiroTypography.fontSizeSm,
        ),
        shape: RoundedRectangleBorder(
          borderRadius: GiroBorderRadius.borderRadiusFull,
        ),
      );
    }

    return FilterChip(
      label: Text(label),
      avatar: avatar,
      selected: selected,
      onSelected: onTap != null ? (_) => onTap!() : null,
      backgroundColor: GiroColors.gray100,
      selectedColor: GiroColors.primary,
      labelStyle: TextStyle(
        color: selected ? GiroColors.onPrimary : GiroColors.onSurface,
        fontSize: GiroTypography.fontSizeSm,
      ),
      shape: RoundedRectangleBorder(
        borderRadius: GiroBorderRadius.borderRadiusFull,
      ),
    );
  }
}
