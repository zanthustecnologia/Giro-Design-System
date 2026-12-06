import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do SegmentedButton do Material, a partir do GiroToggleButtonSpec: o ToggleButton do
/// React (grupo de botões, um ou mais ligados). Ligado, o segmento tem o fundo da marca;
/// desligado, o fundo da superfície e o texto da marca; o hover e o pressionado escurecem o fundo.
///
/// O segmento ligado mostra o ícone de check do Fluent. O React não tem check: para ficar igual,
/// passe `showSelectedIcon: false` ao SegmentedButton.
SegmentedButtonThemeData giroSegmentedButtonTheme(GiroToggleButtonSpec s, TextStyle font) {
  return SegmentedButtonThemeData(
    selectedIcon: const Icon(FluentIcons.checkmark_24_regular),
    style: ButtonStyle(
      backgroundColor: WidgetStateProperty.resolveWith((states) {
        final on = states.contains(WidgetState.selected);
        if (states.contains(WidgetState.disabled)) return on ? s.onBackgroundDisabled : s.offBackgroundDisabled;
        if (states.contains(WidgetState.pressed)) return on ? s.onBackgroundPressed : s.offBackgroundPressed;
        if (states.contains(WidgetState.hovered)) return on ? s.onBackgroundHover : s.offBackgroundHover;
        return on ? s.onBackgroundDefault : s.offBackgroundDefault;
      }),
      foregroundColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return s.offColorDisabled;
        return states.contains(WidgetState.selected) ? s.onColorDefault : s.offColorDefault;
      }),
      iconColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.disabled)) return s.offColorDisabled;
        return states.contains(WidgetState.selected) ? s.onColorDefault : s.offColorDefault;
      }),
      // O fundo já muda no hover e ao pressionar, como no React: sem a camada do Material.
      overlayColor: const WidgetStatePropertyAll(Colors.transparent),
      // O SegmentedButton desenha uma borda só, em volta do grupo e entre os segmentos.
      side: WidgetStateProperty.resolveWith(
        (states) => BorderSide(
          color: states.contains(WidgetState.disabled) ? s.offBorderDisabled : s.offBorderDefault,
          width: GiroToggleButtonSpec.offBorderWidth,
        ),
      ),
      shape: WidgetStatePropertyAll(
        RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroToggleButtonSpec.radius)),
      ),
      textStyle: WidgetStatePropertyAll(
        font.copyWith(fontSize: GiroToggleButtonSpec.fontSize, fontWeight: GiroToggleButtonSpec.fontWeight),
      ),
      iconSize: const WidgetStatePropertyAll(GiroToggleButtonSpec.iconSize),
      padding: const WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: GiroToggleButtonSpec.paddingInline)),
      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      // O SegmentedButton não aceita minimumSize nem fixedSize: cada segmento é um TextButton de
      // altura mínima [_materialHeight], que só a densidade muda. Esta densidade dá a altura lg.
      visualDensity: const VisualDensity(vertical: (GiroToggleButtonSpec.lgHeight - _materialHeight) / _densityStep),
    ),
  );
}

/// Altura mínima do TextButton do Material, que o SegmentedButton usa em cada segmento.
const double _materialHeight = 40.0;

/// Quanto cada unidade de densidade muda a altura do botão no Material.
const double _densityStep = 4.0;
