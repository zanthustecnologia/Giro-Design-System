import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do SnackBar do Material, a partir do GiroToastSpec: a caixa escura do Toast,
/// flutuando, sem sombra. Vale para todo SnackBar do app; o [GiroToast] monta por cima o ícone,
/// o título e o botão de fechar.
SnackBarThemeData giroSnackBarTheme(GiroToastSpec s, TextStyle font) => SnackBarThemeData(
      backgroundColor: s.background,
      contentTextStyle: font.copyWith(
        fontSize: GiroToastSpec.titleFontSize,
        fontWeight: GiroToastSpec.titleFontWeight,
        color: s.color,
      ),
      actionTextColor: s.iconInfo,
      closeIconColor: s.closeColor,
      elevation: 0,
      behavior: SnackBarBehavior.floating,
      // O tema tem um recuo só: o das telas de 360 a 1024 px (os tokens têm também o das
      // telas maiores e menores).
      insetPadding: const EdgeInsets.all(GiroToastSpec.viewportPaddingMd),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroToastSpec.radius)),
    );
