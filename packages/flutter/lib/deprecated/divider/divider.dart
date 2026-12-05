// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroDivider extends StatelessWidget {
  final double? height;
  final double? thickness;
  final Color? color;

  const GiroDivider({
    super.key,
    this.height,
    this.thickness,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Divider(
      height: height ?? GiroSpacing.md,
      thickness: thickness ?? 1.0,
      color: color ?? GiroColors.gray300,
    );
  }
}

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroVerticalDivider extends StatelessWidget {
  final double? width;
  final double? thickness;
  final Color? color;

  const GiroVerticalDivider({
    super.key,
    this.width,
    this.thickness,
    this.color,
  });

  @override
  Widget build(BuildContext context) {
    return VerticalDivider(
      width: width ?? GiroSpacing.md,
      thickness: thickness ?? 1.0,
      color: color ?? GiroColors.gray300,
    );
  }
}
