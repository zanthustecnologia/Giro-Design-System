import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tema do Switch do Material, a partir do GiroSwitchSpec. O trilho e o polegar têm o
/// tamanho do Material; as cores e a borda são as do Giro.
SwitchThemeData giroSwitchTheme(GiroSwitchSpec s) => SwitchThemeData(
      trackColor: WidgetStateProperty.resolveWith((states) {
        final on = states.contains(WidgetState.selected);
        if (states.contains(WidgetState.disabled)) return on ? s.backgroundCheckedDisabled : s.backgroundDisabled;
        if (states.contains(WidgetState.hovered)) return on ? s.backgroundCheckedHover : s.backgroundHover;
        return on ? s.backgroundChecked : s.backgroundDefault;
      }),
      thumbColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.selected) ? s.thumbBackgroundChecked : s.thumbBackgroundDefault,
      ),
      trackOutlineColor: WidgetStateProperty.resolveWith(
        (states) => states.contains(WidgetState.selected) ? Colors.transparent : s.border,
      ),
      trackOutlineWidth: const WidgetStatePropertyAll(GiroSwitchSpec.borderWidth),
      // O trilho já muda no hover; no foco e ao pressionar, o anel de foco do Giro, translúcido.
      overlayColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return Colors.transparent;
        if (states.contains(WidgetState.focused) || states.contains(WidgetState.pressed)) {
          return s.focusOutlineColor.withValues(alpha: GiroTokens.opacityPressed);
        }
        return Colors.transparent;
      }),
      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
    );
