import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';
import '../../tokens/giro_tokens.dart';

/// O tema das folhas de baixo (o GiroBottomSheet, o Select e o Filter), a partir do
/// GiroBottomSheetSpec: fundo, véu, alça e os cantos de cima arredondados.
BottomSheetThemeData giroBottomSheetTheme(GiroBottomSheetSpec s) => BottomSheetThemeData(
  backgroundColor: s.background,
  modalBackgroundColor: s.background,
  surfaceTintColor: Colors.transparent,
  modalBarrierColor: s.overlay.withValues(alpha: GiroTokens.opacityScrim),
  dragHandleColor: s.handleColor,
  showDragHandle: true,
  clipBehavior: Clip.antiAlias,
  shape: const RoundedRectangleBorder(
    borderRadius: BorderRadius.vertical(top: Radius.circular(GiroBottomSheetSpec.radius)),
  ),
);
