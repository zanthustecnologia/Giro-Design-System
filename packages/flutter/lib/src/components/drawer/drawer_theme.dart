import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tema do Drawer do Material, a partir do GiroDrawerSpec: o painel lateral do React, reto,
/// com borda, sem sombra, na largura do token, sobre o véu do Giro.
DrawerThemeData giroDrawerTheme(GiroDrawerSpec s) {
  final shape = RoundedRectangleBorder(side: BorderSide(color: s.border, width: GiroDrawerSpec.borderWidth));
  return DrawerThemeData(
    backgroundColor: s.background,
    surfaceTintColor: Colors.transparent,
    shadowColor: Colors.transparent,
    elevation: 0,
    scrimColor: s.overlay.withValues(alpha: GiroTokens.opacityScrim),
    width: GiroDrawerSpec.width,
    shape: shape,
    endShape: shape,
  );
}
