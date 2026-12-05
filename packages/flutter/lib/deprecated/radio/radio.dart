// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroRadio<T> extends StatelessWidget {
  final T value;
  final T? groupValue;
  final ValueChanged<T?>? onChanged;
  final String? label;
  final bool disabled;

  const GiroRadio({
    super.key,
    required this.value,
    this.groupValue,
    this.onChanged,
    this.label,
    this.disabled = false,
  });

  @override
  Widget build(BuildContext context) {
    final radio = Radio<T>(
      value: value,
      groupValue: groupValue,
      onChanged: disabled ? null : onChanged,
      activeColor: GiroColors.primary,
    );

    if (label != null) {
      return Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          radio,
          const SizedBox(width: GiroSpacing.sm),
          GestureDetector(
            onTap: disabled
                ? null
                : () => onChanged?.call(value),
            child: Text(
              label!,
              style: TextStyle(
                color: disabled ? GiroColors.gray400 : GiroColors.onBackground,
                fontSize: GiroTypography.fontSizeMd,
              ),
            ),
          ),
        ],
      );
    }

    return radio;
  }
}
