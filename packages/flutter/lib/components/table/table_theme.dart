import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do DataTable do Material, a partir do GiroTableSpec: a tabela do TableV2 do React,
/// com borda e canto em volta, cabeçalho no fundo sutil, linhas de 44 px que crescem com o
/// conteúdo e fundo no hover.
DataTableThemeData giroDataTableTheme(GiroTableSpec s, TextStyle font) {
  final text = font.copyWith(fontSize: GiroTableSpec.fontSize, color: s.color);
  return DataTableThemeData(
    decoration: BoxDecoration(
      color: s.background,
      borderRadius: BorderRadius.circular(GiroTableSpec.radius),
      border: Border.all(color: s.border, width: GiroTableSpec.borderWidth),
    ),
    headingRowColor: WidgetStatePropertyAll(s.headBackground),
    headingRowHeight: GiroTableSpec.headHeight,
    headingTextStyle: text.copyWith(fontWeight: GiroTableSpec.headFontWeight),
    dataRowColor: WidgetStateProperty.resolveWith(
      (states) => states.contains(WidgetState.hovered) ? s.rowBackgroundHover : null,
    ),
    dataRowMinHeight: GiroTableSpec.rowHeight,
    dataRowMaxHeight: double.infinity,
    dataTextStyle: text,
    horizontalMargin: GiroTableSpec.cellPaddingInline,
    columnSpacing: GiroTableSpec.cellPaddingInline * 2,
    dividerThickness: GiroTableSpec.borderWidth,
  );
}
