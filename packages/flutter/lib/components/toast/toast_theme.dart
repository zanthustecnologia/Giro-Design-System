import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do SnackBar do Material, a partir do GiroToastSpec: a caixa escura do Toast do React,
/// flutuando, sem sombra. Vale para todo SnackBar do app; o [GiroToast] monta por cima o ícone,
/// o título e o botão de fechar do React.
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
      // O React usa 48, 32 ou 16 conforme a largura da tela; o tema tem um valor só: o do meio,
      // o das telas de 360 a 1024 px.
      insetPadding: const EdgeInsets.all(GiroToastSpec.viewportPaddingMd),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroToastSpec.radius)),
    );
