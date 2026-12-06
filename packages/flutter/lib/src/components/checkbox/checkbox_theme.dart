import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Checkbox do Material, a partir do GiroCheckboxSpec. A caixa tem o tamanho do
/// Material (18 px, o mesmo do React); a área de toque vem da densidade compacta (40 px).
CheckboxThemeData giroCheckboxTheme(GiroCheckboxSpec s) => CheckboxThemeData(
      fillColor: WidgetStateProperty.resolveWith((states) {
        if (!states.contains(WidgetState.selected)) return Colors.transparent;
        return states.contains(WidgetState.disabled) ? s.backgroundDisabled : s.backgroundChecked;
      }),
      checkColor: WidgetStatePropertyAll(s.iconColor),
      side: WidgetStateBorderSide.resolveWith((states) {
        final color = states.contains(WidgetState.disabled)
            ? s.borderDisabled
            : states.contains(WidgetState.selected)
                ? s.borderChecked
                : s.borderDefault;
        return BorderSide(color: color, width: GiroCheckboxSpec.borderWidth);
      }),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.all(Radius.circular(GiroCheckboxSpec.radius)),
      ),
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.pressed)) return s.wrapperBackgroundPressed;
        if (states.contains(WidgetState.hovered) || states.contains(WidgetState.focused)) {
          return s.wrapperBackgroundHover;
        }
        return Colors.transparent;
      }),
      splashRadius: GiroCheckboxSpec.wrapperSize / 2,
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
      visualDensity: VisualDensity.compact,
    );
