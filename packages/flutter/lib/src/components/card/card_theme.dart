import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Card do Material, a partir do GiroCardSpec: borda e canto do Giro, sem sombra e
/// sem margem, como o `.card` do React. O recuo do conteúdo fica com quem monta o card
/// ([GiroCardSpec.padding]): o Card do Material não tem padding.
CardThemeData giroCardTheme(GiroCardSpec s) => CardThemeData(
      color: s.colors.surfaceDefault,
      surfaceTintColor: Colors.transparent,
      shadowColor: Colors.transparent,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(GiroCardSpec.radius),
        side: BorderSide(color: s.borderDefault, width: GiroCardSpec.borderWidth),
      ),
    );
