import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema da NavigationBar do Material, a partir do GiroNavigationBarSpec: a barra de baixo no
/// fundo suave, sem sombra, com o indicador da marca atrás do destino escolhido e o ícone e o
/// rótulo nas cores dos tokens (normal, escolhido e desabilitado). O rótulo aparece sempre.
NavigationBarThemeData giroNavigationBarTheme(GiroNavigationBarSpec s, TextStyle font) {
  Color pick(Set<WidgetState> states, {required Color normal, required Color selected, required Color disabled}) =>
      states.contains(WidgetState.disabled)
          ? disabled
          : states.contains(WidgetState.selected)
          ? selected
          : normal;

  return NavigationBarThemeData(
    height: GiroNavigationBarSpec.height,
    backgroundColor: s.background,
    surfaceTintColor: Colors.transparent,
    shadowColor: Colors.transparent,
    elevation: 0,
    indicatorColor: s.indicatorBackground,
    indicatorShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroNavigationBarSpec.indicatorRadius)),
    labelBehavior: NavigationDestinationLabelBehavior.alwaysShow,
    iconTheme: WidgetStateProperty.resolveWith(
      (states) => IconThemeData(
        size: GiroNavigationBarSpec.iconSize,
        color: pick(states, normal: s.iconColor, selected: s.iconColorSelected, disabled: s.iconColorDisabled),
      ),
    ),
    labelTextStyle: WidgetStateProperty.resolveWith(
      (states) => font.copyWith(
        fontSize: GiroNavigationBarSpec.labelFontSize,
        fontWeight: GiroNavigationBarSpec.labelFontWeight,
        color: pick(states, normal: s.labelColor, selected: s.labelColorSelected, disabled: s.labelColorDisabled),
      ),
    ),
  );
}
