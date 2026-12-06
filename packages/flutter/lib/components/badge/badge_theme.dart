import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Badge do Material, a partir do GiroBadgeSpec: o contador de alerta do React, com o
/// tamanho do número e o do ponto sem número.
BadgeThemeData giroBadgeTheme(GiroBadgeSpec s, TextStyle font) => BadgeThemeData(
      backgroundColor: s.backgroundDefault,
      textColor: s.colorDefault,
      smallSize: GiroBadgeSpec.dotSize,
      largeSize: GiroBadgeSpec.size,
      textStyle: font.copyWith(fontSize: GiroBadgeSpec.fontSize, fontWeight: GiroBadgeSpec.fontWeight),
      padding: const EdgeInsets.symmetric(horizontal: GiroBadgeSpec.paddingInline),
    );
