import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do LinearProgressIndicator e do CircularProgressIndicator do Material, a partir do
/// GiroProgressIndicatorSpec: o progresso na cor da marca sobre a trilha na cor de linha, com as
/// pontas redondas e sem vão entre os dois. O vão, o ponto no fim da trilha e o recuo da trilha
/// do círculo (do desenho do Material 3 de 2024) ficam zerados, para o indicador sair igual
/// quando o Flutter trocar o desenho padrão.
ProgressIndicatorThemeData giroProgressIndicatorTheme(GiroProgressIndicatorSpec s) => ProgressIndicatorThemeData(
  color: s.color,
  linearTrackColor: s.trackColor,
  circularTrackColor: s.trackColor,
  linearMinHeight: GiroProgressIndicatorSpec.linearHeight,
  borderRadius: const BorderRadius.all(Radius.circular(GiroProgressIndicatorSpec.radius)),
  strokeWidth: GiroProgressIndicatorSpec.circularStrokeWidth,
  strokeCap: StrokeCap.round,
  constraints: const BoxConstraints(
    minWidth: GiroProgressIndicatorSpec.circularSize,
    minHeight: GiroProgressIndicatorSpec.circularSize,
  ),
  trackGap: 0,
  stopIndicatorRadius: 0,
  stopIndicatorColor: Colors.transparent,
  circularTrackPadding: EdgeInsets.zero,
);
