import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Slider e do RangeSlider do Material, a partir do GiroSliderSpec: a trilha fina com a
/// parte escolhida na cor da marca, a bolinha da marca sem sombra, o halo suave no hover, no foco
/// e no arraste, e o balão do valor nas cores do Tooltip. As formas ficam fixas no tema, para o
/// slider sair igual quando o Flutter trocar o desenho padrão (o do Material 3 de 2024).
SliderThemeData giroSliderTheme(GiroSliderSpec s, TextStyle font) {
  const thumbRadius = GiroSliderSpec.thumbSize / 2;
  return SliderThemeData(
    trackHeight: GiroSliderSpec.trackHeight,
    activeTrackColor: s.trackColorActive,
    inactiveTrackColor: s.trackColor,
    disabledActiveTrackColor: s.trackColorActiveDisabled,
    disabledInactiveTrackColor: s.trackColorDisabled,
    activeTickMarkColor: s.tickColorActive,
    inactiveTickMarkColor: s.tickColor,
    disabledActiveTickMarkColor: s.tickColor,
    disabledInactiveTickMarkColor: s.tickColor,
    thumbColor: s.thumbColor,
    disabledThumbColor: s.thumbColorDisabled,
    overlappingShapeStrokeColor: s.trackColor,
    overlayColor: s.haloColor,
    valueIndicatorColor: s.valueIndicatorBackground,
    valueIndicatorTextStyle: font.copyWith(
      color: s.valueIndicatorColor,
      fontSize: GiroSliderSpec.valueIndicatorFontSize,
    ),
    trackShape: const RoundedRectSliderTrackShape(),
    thumbShape: const RoundSliderThumbShape(
      enabledThumbRadius: thumbRadius,
      disabledThumbRadius: thumbRadius,
      elevation: 0,
      pressedElevation: 0,
    ),
    overlayShape: const RoundSliderOverlayShape(overlayRadius: GiroSliderSpec.haloSize / 2),
    tickMarkShape: const RoundSliderTickMarkShape(),
    valueIndicatorShape: const RectangularSliderValueIndicatorShape(),
    rangeTrackShape: const RoundedRectRangeSliderTrackShape(),
    rangeThumbShape: const RoundRangeSliderThumbShape(
      enabledThumbRadius: thumbRadius,
      disabledThumbRadius: thumbRadius,
      elevation: 0,
      pressedElevation: 0,
    ),
    rangeTickMarkShape: const RoundRangeSliderTickMarkShape(),
    rangeValueIndicatorShape: const RectangularRangeSliderValueIndicatorShape(),
  );
}
