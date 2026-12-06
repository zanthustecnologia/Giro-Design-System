import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Radio do Material, a partir do GiroRadioSpec. O Material pinta o anel e o
/// indicador com a mesma cor: marcado, a do indicador; desmarcado, a da borda.
RadioThemeData giroRadioTheme(GiroRadioSpec s) => RadioThemeData(
      fillColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) {
          return states.contains(WidgetState.selected) ? s.indicatorBackgroundDisabled : s.borderDisabled;
        }
        return states.contains(WidgetState.selected) ? s.indicatorBackgroundDefault : s.borderDefault;
      }),
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.pressed)) return s.wrapperBackgroundPressed;
        if (states.contains(WidgetState.hovered) || states.contains(WidgetState.focused)) {
          return s.wrapperBackgroundHover;
        }
        return Colors.transparent;
      }),
      splashRadius: GiroRadioSpec.wrapperSize / 2,
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
      visualDensity: VisualDensity.compact,
    );
