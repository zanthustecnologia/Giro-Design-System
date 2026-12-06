import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do ListTile do Material, a partir do GiroListItemSpec: a linha do ListItem do React,
/// com a altura, o recuo, o canto e o texto dos tokens, e a cor de desabilitado.
ListTileThemeData giroListTileTheme(GiroListItemSpec s, TextStyle font) {
  final color = WidgetStateColor.resolveWith(
    (states) => states.contains(WidgetState.disabled) ? s.colorDisabled : s.color,
  );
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
