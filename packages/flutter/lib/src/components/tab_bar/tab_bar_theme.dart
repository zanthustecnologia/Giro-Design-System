import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema da TabBar do Material, a partir do GiroTabBarSpec: as abas sobre uma linha fina, o
/// traço da marca embaixo da aba escolhida (na largura da aba), o rótulo nas cores dos tokens e
/// o fundo suave no hover e no toque.
TabBarThemeData giroTabBarTheme(GiroTabBarSpec s, TextStyle font) {
  final label = font.copyWith(fontSize: GiroTabBarSpec.labelFontSize, fontWeight: GiroTabBarSpec.labelFontWeight);
  return TabBarThemeData(
    indicatorColor: s.indicatorColor,
    indicator: UnderlineTabIndicator(
      borderSide: BorderSide(color: s.indicatorColor, width: GiroTabBarSpec.indicatorWidth),
    ),
    indicatorSize: TabBarIndicatorSize.tab,
    dividerColor: s.dividerColor,
    dividerHeight: GiroTabBarSpec.dividerWidth,
    labelColor: s.labelColorSelected,
    unselectedLabelColor: s.labelColor,
    labelStyle: label,
    unselectedLabelStyle: label,
    labelPadding: const EdgeInsets.symmetric(horizontal: GiroTabBarSpec.paddingInline),
    overlayColor: WidgetStateProperty.resolveWith(
      (states) =>
          states.contains(WidgetState.pressed)
              ? s.backgroundPressed
              : states.contains(WidgetState.hovered) || states.contains(WidgetState.focused)
              ? s.backgroundHover
              : null,
    ),
  );
}
