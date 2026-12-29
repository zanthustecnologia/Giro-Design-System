import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do NavigationDrawer do Material, a partir do GiroNavigationDrawerSpec: os destinos na
/// altura do token, o indicador da marca atrás do escolhido e o ícone e o rótulo nas cores dos
/// tokens (normal, escolhido e desabilitado). A caixa (fundo, borda e véu) é a do Drawer do
/// Giro: o fundo vem do [GiroDrawerSpec], e o resto, do tema do Drawer, que tem a largura do
/// menu ([GiroNavigationDrawerSpec.width]).
NavigationDrawerThemeData giroNavigationDrawerTheme(GiroNavigationDrawerSpec s, GiroDrawerSpec drawer, TextStyle font) {
  Color pick(Set<WidgetState> states, {required Color normal, required Color selected, required Color disabled}) =>
      states.contains(WidgetState.disabled)
          ? disabled
          : states.contains(WidgetState.selected)
          ? selected
          : normal;

  return NavigationDrawerThemeData(
    backgroundColor: drawer.background,
    surfaceTintColor: Colors.transparent,
    shadowColor: Colors.transparent,
    elevation: 0,
    tileHeight: GiroNavigationDrawerSpec.itemHeight,
    indicatorColor: s.indicatorBackground,
    indicatorShape: RoundedRectangleBorder(
      borderRadius: BorderRadius.circular(GiroNavigationDrawerSpec.indicatorRadius),
    ),
    iconTheme: WidgetStateProperty.resolveWith(
      (states) => IconThemeData(
        size: GiroNavigationDrawerSpec.iconSize,
        color: pick(states, normal: s.iconColor, selected: s.iconColorSelected, disabled: s.iconColorDisabled),
      ),
    ),
    labelTextStyle: WidgetStateProperty.resolveWith(
      (states) => font.copyWith(
        fontSize: GiroNavigationDrawerSpec.labelFontSize,
        fontWeight: GiroNavigationDrawerSpec.labelFontWeight,
        color: pick(states, normal: s.labelColor, selected: s.labelColorSelected, disabled: s.labelColorDisabled),
      ),
    ),
  );
}
