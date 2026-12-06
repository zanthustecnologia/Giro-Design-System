import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema dos chips do Material (Chip, ChoiceChip, FilterChip, InputChip), a partir do
/// GiroChipsSpec. Selecionado, o chip usa o fundo suave da marca.
///
/// O Flutter não muda o espaço interno conforme o chip tem ícone. Para sair como no React
/// (o espaço interno de cada lado sem ícone; o espaço do ícone entre ícone e texto), o chip
/// leva o espaço do ícone e o rótulo leva o resto.
ChipThemeData giroChipsTheme(GiroChipsSpec s, TextStyle font) {
  final label = font.copyWith(
    fontSize: GiroChipsSpec.fontSize,
    fontWeight: GiroChipsSpec.fontWeight,
    color: WidgetStateColor.resolveWith(
      (states) => states.contains(WidgetState.disabled) ? s.colorDisabled : s.colorDefault,
    ),
  );
  return ChipThemeData(
    backgroundColor: s.backgroundDefault,
    selectedColor: s.backgroundBrand,
    disabledColor: s.backgroundDisabled,
    checkmarkColor: s.colorDefault,
    deleteIconColor: s.colorDefault,
    labelStyle: label,
    secondaryLabelStyle: label,
    padding: const EdgeInsets.symmetric(
      horizontal: GiroChipsSpec.iconPaddingInline,
      vertical: GiroChipsSpec.paddingBlock,
    ),
    labelPadding: const EdgeInsets.symmetric(
      horizontal: GiroChipsSpec.paddingInline - GiroChipsSpec.iconPaddingInline,
    ),
    shape: const StadiumBorder(),
    side: BorderSide.none,
    iconTheme: IconThemeData(size: GiroChipsSpec.iconSize, color: s.colorDefault),
    elevation: 0,
    pressElevation: 0,
    showCheckmark: true,
  );
}
