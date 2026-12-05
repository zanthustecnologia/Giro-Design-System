// Código antigo: saiu da API pública na 0.3.0 (CHANGELOG) e não é exportado.
// Fica só como referência. Use o widget do Material com applyGiroTheme ou o
// componente Giro equivalente (GiroButton, GiroTextField, GiroSelect, GiroDialog).
// ignore_for_file: deprecated_member_use, deprecated_member_use_from_same_package

import 'package:flutter/material.dart';
import '../../tokens/tokens.dart';

@Deprecated('Saiu da API na 0.3.0. Use o widget do Material com applyGiroTheme ou o componente Giro equivalente.')
class GiroCard extends StatelessWidget {
  final Widget child;
  final EdgeInsets? padding;
  final VoidCallback? onTap;
  final Color? backgroundColor;
  final List<BoxShadow>? boxShadow;

  const GiroCard({
    super.key,
    required this.child,
    this.padding,
    this.onTap,
    this.backgroundColor,
    this.boxShadow,
  });

  @override
  Widget build(BuildContext context) {
    Widget card = Container(
      padding: padding ?? const EdgeInsets.all(GiroSpacing.md),
      decoration: BoxDecoration(
        color: backgroundColor ?? GiroColors.surface,
        borderRadius: GiroBorderRadius.borderRadiusLg,
        boxShadow: boxShadow ?? GiroShadows.shadowMd,
      ),
      child: child,
    );

    if (onTap != null) {
      card = InkWell(
        onTap: onTap,
        borderRadius: GiroBorderRadius.borderRadiusLg,
        child: card,
      );
    }

    return card;
  }
}
