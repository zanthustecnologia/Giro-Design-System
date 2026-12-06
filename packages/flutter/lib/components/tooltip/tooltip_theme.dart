import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Tooltip do Material, a partir do GiroTooltipSpec: a caixa escura do React, com o
/// texto, o recuo e o canto dos tokens.
TooltipThemeData giroTooltipTheme(GiroTooltipSpec s, TextStyle font) => TooltipThemeData(
      decoration: BoxDecoration(
        color: s.background,
        borderRadius: BorderRadius.circular(GiroTooltipSpec.radius),
      ),
      textStyle: font.copyWith(fontSize: GiroTooltipSpec.fontSize, color: s.color),
      padding: const EdgeInsets.symmetric(
        vertical: GiroTooltipSpec.paddingBlock,
        horizontal: GiroTooltipSpec.paddingInline,
      ),
    );
