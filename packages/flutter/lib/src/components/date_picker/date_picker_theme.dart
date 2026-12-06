import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../dialogs/dialog_theme.dart';

/// O seletor de data do Material (`showDatePicker`, `showDateRangePicker`) com o Giro: o
/// calendário do GiroCalendarSpec dentro da caixa do diálogo (GiroDialogSpec).
DatePickerThemeData giroDatePickerTheme(GiroCalendarSpec s, GiroDialogSpec dialog, TextStyle font) {
  final day = font.copyWith(fontSize: GiroCalendarSpec.cellFontSize, fontWeight: GiroCalendarSpec.fontWeight);
  final foreground = WidgetStateProperty.resolveWith<Color?>((states) {
    if (states.contains(WidgetState.disabled)) return s.colors.textDisabled;
    if (states.contains(WidgetState.selected)) return s.selectedColor;
    return s.color;
  });
  final background = WidgetStateProperty.resolveWith<Color?>(
    (states) => states.contains(WidgetState.selected) ? s.selectedBackground : null,
  );
  final overlay = WidgetStateProperty.resolveWith<Color?>(
    (states) => states.contains(WidgetState.selected) ? null : s.hoverBackground,
  );

  return DatePickerThemeData(
    backgroundColor: s.background,
    surfaceTintColor: Colors.transparent,
    shape: _dialogShape(dialog),
    // O cabeçalho ("Sáb., 5 de dez.") usa o título do diálogo: o papel do Material, maior,
    // quebra a linha na caixa estreita do seletor.
    headerForegroundColor: s.color,
    headerHeadlineStyle: giroDialogTitleStyle(dialog, font),
    headerHelpStyle: _caption(s, font),
    weekdayStyle: _caption(s, font),
    dayStyle: day,
    dayForegroundColor: foreground,
    dayBackgroundColor: background,
    dayOverlayColor: overlay,
    todayForegroundColor: WidgetStateProperty.resolveWith<Color?>((states) {
      if (states.contains(WidgetState.selected)) return s.selectedColor;
      return s.todayColor;
    }),
    todayBackgroundColor: background,
    todayBorder: BorderSide(color: s.selectedBorder, width: GiroCalendarSpec.dayBorderWidth),
    yearStyle: day,
    yearForegroundColor: foreground,
    yearBackgroundColor: background,
    yearOverlayColor: overlay,
    rangePickerBackgroundColor: s.background,
    rangePickerSurfaceTintColor: Colors.transparent,
    rangePickerHeaderForegroundColor: s.color,
    rangePickerHeaderHeadlineStyle: giroDialogTitleStyle(dialog, font),
    rangePickerHeaderHelpStyle: _caption(s, font),
    rangeSelectionBackgroundColor: s.rangeBackground,
    dividerColor: dialog.border,
  );
}

/// O seletor de hora do Material (`showTimePicker`) com o Giro: as cores do calendário (o
/// valor escolhido no fundo de marca suave, o ponteiro na cor de seleção) na caixa do diálogo.
TimePickerThemeData giroTimePickerTheme(GiroCalendarSpec s, GiroDialogSpec dialog, TextStyle font) {
  // O seletor de hora recebe Color: a WidgetStateColor resolve pelo estado.
  final selected = WidgetStateColor.resolveWith(
    (states) => states.contains(WidgetState.selected) ? s.rangeBackground : s.colors.surfaceSunken,
  );
  return TimePickerThemeData(
    backgroundColor: s.background,
    shape: _dialogShape(dialog),
    helpTextStyle: _caption(s, font),
    hourMinuteColor: selected,
    hourMinuteTextColor: s.color,
    dayPeriodColor: WidgetStateColor.resolveWith(
      (states) => states.contains(WidgetState.selected) ? s.rangeBackground : Colors.transparent,
    ),
    dayPeriodTextColor: s.color,
    dayPeriodBorderSide: BorderSide(color: dialog.border, width: GiroDialogSpec.borderWidth),
    dialBackgroundColor: s.colors.surfaceSunken,
    dialHandColor: s.selectedBackground,
    dialTextColor: WidgetStateColor.resolveWith(
      (states) => states.contains(WidgetState.selected) ? s.selectedColor : s.color,
    ),
    entryModeIconColor: s.colors.iconSecondary,
  );
}

ShapeBorder _dialogShape(GiroDialogSpec s) => RoundedRectangleBorder(
      borderRadius: const BorderRadius.all(Radius.circular(GiroDialogSpec.radius)),
      side: BorderSide(color: s.border, width: GiroDialogSpec.borderWidth),
    );

TextStyle _caption(GiroCalendarSpec s, TextStyle font) => font.copyWith(
      fontSize: GiroCalendarSpec.weekdayFontSize,
      fontWeight: GiroCalendarSpec.weekdayFontWeight,
      color: s.color,
    );
