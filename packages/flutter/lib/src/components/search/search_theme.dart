import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do SearchBar do Material, a partir do GiroSearchSpec: o campo de busca do React, com
/// a altura, o canto e a borda de cada estado (hover, foco, desabilitado), sem sombra.
SearchBarThemeData giroSearchBarTheme(GiroSearchSpec s, TextStyle font) {
  final text = font.copyWith(fontSize: GiroSearchSpec.fontSize, fontWeight: GiroSearchSpec.fontWeight);
  return SearchBarThemeData(
    elevation: const WidgetStatePropertyAll(0),
    backgroundColor: WidgetStatePropertyAll(s.background),
    shadowColor: const WidgetStatePropertyAll(Colors.transparent),
    surfaceTintColor: const WidgetStatePropertyAll(Colors.transparent),
    // A borda já muda no hover e no foco, como no React: sem a camada do Material por cima.
    overlayColor: const WidgetStatePropertyAll(Colors.transparent),
    side: WidgetStateProperty.resolveWith((states) {
      if (states.contains(WidgetState.disabled)) {
        return BorderSide(color: s.borderDisabled, width: GiroSearchSpec.borderWidthDefault);
      }
      if (states.contains(WidgetState.focused)) {
        return BorderSide(color: s.borderFocus, width: GiroSearchSpec.borderWidthFocus);
      }
      if (states.contains(WidgetState.hovered)) {
        return BorderSide(color: s.borderHover, width: GiroSearchSpec.borderWidthDefault);
      }
      return BorderSide(color: s.borderDefault, width: GiroSearchSpec.borderWidthDefault);
    }),
    shape: WidgetStatePropertyAll(
      RoundedRectangleBorder(borderRadius: BorderRadius.circular(GiroSearchSpec.radius)),
    ),
    padding: const WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: GiroSearchSpec.paddingInline)),
    textStyle: WidgetStateProperty.resolveWith(
      (states) => text.copyWith(color: states.contains(WidgetState.disabled) ? s.colorDisabled : s.colorDefault),
    ),
    hintStyle: WidgetStateProperty.resolveWith(
      (states) => text.copyWith(color: states.contains(WidgetState.disabled) ? s.colorDisabled : s.colorPlaceholder),
    ),
    constraints: const BoxConstraints(minHeight: GiroSearchSpec.height, maxHeight: GiroSearchSpec.height),
  );
}
