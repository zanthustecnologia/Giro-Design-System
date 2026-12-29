import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tema do Drawer do Material, a partir do GiroDrawerSpec: o painel lateral do Giro, reto,
/// com borda, sem sombra, sobre o véu do Giro. A largura do tema é a do menu do app
/// ([GiroNavigationDrawerSpec.width]), que deixa à vista uma faixa da página no celular; o
/// [GiroDrawer] passa a sua ([GiroDrawerSpec.width]).
DrawerThemeData giroDrawerTheme(GiroDrawerSpec s) {
  final shape = RoundedRectangleBorder(side: BorderSide(color: s.border, width: GiroDrawerSpec.borderWidth));
  return DrawerThemeData(
    backgroundColor: s.background,
    surfaceTintColor: Colors.transparent,
    shadowColor: Colors.transparent,
    elevation: 0,
    scrimColor: s.overlay.withValues(alpha: GiroTokens.opacityScrim),
    width: GiroNavigationDrawerSpec.width,
    shape: shape,
    endShape: shape,
  );
}
