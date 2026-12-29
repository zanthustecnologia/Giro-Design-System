import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do NavigationRail do Material, a partir do GiroNavigationRailSpec: a coluna de
/// navegação das janelas largas, com a largura mínima do destino do token, sem sombra, com o indicador da marca
/// atrás do destino escolhido e o ícone e o rótulo nas cores dos tokens. O rótulo aparece
/// sempre.
NavigationRailThemeData giroNavigationRailTheme(GiroNavigationRailSpec s, TextStyle font) {
  TextStyle label(Color color) => font.copyWith(
    fontSize: GiroNavigationRailSpec.labelFontSize,
    fontWeight: GiroNavigationRailSpec.labelFontWeight,
    color: color,
  );
  return NavigationRailThemeData(
    backgroundColor: s.background,
    elevation: 0,
    minWidth: GiroNavigationRailSpec.minWidth,
    useIndicator: true,
    indicatorColor: s.indicatorBackground,
    indicatorShape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroNavigationRailSpec.indicatorRadius)),
    labelType: NavigationRailLabelType.all,
    selectedIconTheme: IconThemeData(size: GiroNavigationRailSpec.iconSize, color: s.iconColorSelected),
    unselectedIconTheme: IconThemeData(size: GiroNavigationRailSpec.iconSize, color: s.iconColor),
    selectedLabelTextStyle: label(s.labelColorSelected),
    unselectedLabelTextStyle: label(s.labelColor),
  );
}
