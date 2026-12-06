import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O véu atrás do diálogo: o `scrim` do Giro na opacidade de véu.
Color giroDialogBarrier(GiroDialogSpec s) => s.overlay.withValues(alpha: GiroTokens.opacityScrim);

/// O tema dos diálogos (AlertDialog, Dialog, GiroDialog), a partir do GiroDialogSpec.
DialogThemeData giroDialogTheme(GiroDialogSpec s, TextStyle font) => DialogThemeData(
      backgroundColor: s.background,
      surfaceTintColor: Colors.transparent,
      barrierColor: giroDialogBarrier(s),
      shape: RoundedRectangleBorder(
        borderRadius: const BorderRadius.all(Radius.circular(GiroDialogSpec.radius)),
        side: BorderSide(color: s.border, width: GiroDialogSpec.borderWidth),
      ),
      titleTextStyle: giroDialogTitleStyle(s, font),
      contentTextStyle: giroDialogDescriptionStyle(s, font),
    );

TextStyle giroDialogTitleStyle(GiroDialogSpec s, TextStyle font) => font.copyWith(
      fontSize: GiroDialogSpec.titleFontSize,
      fontWeight: GiroDialogSpec.titleFontWeight,
      color: s.titleColor,
    );

TextStyle giroDialogDescriptionStyle(GiroDialogSpec s, TextStyle font) => font.copyWith(
      fontSize: GiroDialogSpec.descriptionFontSize,
      fontWeight: GiroDialogSpec.descriptionFontWeight,
      height: _descriptionLineHeight,
      color: s.descriptionColor,
    );

/// A entrelinha da descrição no React (`line-height: 1.3` no SCSS). Não há token: a escala de
/// entrelinha é em px e não tem o valor (20,8 px para 16 px).
const double _descriptionLineHeight = 1.3;
