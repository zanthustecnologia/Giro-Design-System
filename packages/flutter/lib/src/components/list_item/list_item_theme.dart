import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// A cor do texto e do ícone do item, com a de desabilitado.
WidgetStateColor _color(GiroListItemSpec s) => WidgetStateColor.resolveWith(
      (states) => states.contains(WidgetState.disabled) ? s.colorDisabled : s.color,
    );

/// O tema do ListTile do Material, a partir do GiroListItemSpec: a linha do ListItem do Giro,
/// com a altura, o recuo, o canto e o texto dos tokens, e a cor de desabilitado.
ListTileThemeData giroListTileTheme(GiroListItemSpec s, TextStyle font) {
  final color = _color(s);
  return ListTileThemeData(
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroListItemSpec.radius)),
    contentPadding: const EdgeInsets.symmetric(horizontal: GiroListItemSpec.paddingInline),
    horizontalTitleGap: GiroListItemSpec.gap,
    minLeadingWidth: 0,
    minTileHeight: GiroListItemSpec.height,
    textColor: color,
    iconColor: color,
    titleTextStyle: font.copyWith(fontSize: GiroListItemSpec.titleFontSize, fontWeight: GiroListItemSpec.fontWeight),
    subtitleTextStyle: font.copyWith(fontSize: GiroListItemSpec.subtextFontSize, fontWeight: GiroListItemSpec.fontWeight),
  );
}

/// O tema do item com filhos (o `ExpansionTile` por dentro do [GiroExpansionTile]): a mesma
/// linha do ListTile, sem as linhas de cima e de baixo do Material, com os filhos recuados em
/// `childrenIndent` e a abertura no tempo dos tokens de movimento.
ExpansionTileThemeData giroExpansionTileTheme(GiroListItemSpec s) {
  final shape = RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroListItemSpec.radius));
  final color = _color(s);
  return ExpansionTileThemeData(
    tilePadding: const EdgeInsets.symmetric(horizontal: GiroListItemSpec.paddingInline),
    childrenPadding: const EdgeInsetsDirectional.only(start: GiroListItemSpec.childrenIndent),
    expandedAlignment: AlignmentDirectional.centerStart,
    shape: shape,
    collapsedShape: shape,
    textColor: color,
    collapsedTextColor: color,
    iconColor: color,
    collapsedIconColor: color,
    expansionAnimationStyle: const AnimationStyle(
      duration: GiroTokens.motionDurationExpand,
      reverseDuration: GiroTokens.motionDurationCollapse,
      curve: GiroTokens.motionEasingEnter,
      reverseCurve: GiroTokens.motionEasingExit,
    ),
  );
}
