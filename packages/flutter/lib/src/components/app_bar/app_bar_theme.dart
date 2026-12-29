import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tema do AppBar do Material, a partir do GiroAppBarSpec: a barra do topo na superfície,
/// com uma linha embaixo no lugar da sombra, o título à esquerda e os ícones dos tokens. A
/// barra não muda de cor quando o conteúdo rola por baixo.
AppBarThemeData giroAppBarTheme(GiroAppBarSpec s, TextStyle font) => AppBarThemeData(
  backgroundColor: s.background,
  foregroundColor: s.titleColor,
  surfaceTintColor: Colors.transparent,
  shadowColor: Colors.transparent,
  elevation: 0,
  scrolledUnderElevation: 0,
  shape: Border(bottom: BorderSide(color: s.border, width: GiroAppBarSpec.borderWidth)),
  toolbarHeight: GiroAppBarSpec.height,
  titleSpacing: GiroAppBarSpec.paddingInline,
  centerTitle: false,
  iconTheme: IconThemeData(color: s.iconColor, size: GiroTokens.sizeIconLg),
  actionsIconTheme: IconThemeData(color: s.iconColor, size: GiroTokens.sizeIconLg),
  actionsPadding: const EdgeInsetsDirectional.only(end: GiroTokens.spaceInsetXs),
  titleTextStyle: font.copyWith(
    color: s.titleColor,
    fontSize: GiroAppBarSpec.titleFontSize,
    fontWeight: GiroAppBarSpec.titleFontWeight,
  ),
);
