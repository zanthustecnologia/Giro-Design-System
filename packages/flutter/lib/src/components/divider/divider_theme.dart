import 'package:flutter/material.dart';

import '../../tokens/giro_specs.dart';

/// O tema do Divider e do VerticalDivider do Material, a partir do GiroDividerSpec: a linha fina
/// na cor de borda do Giro, com o espaço do token em volta.
DividerThemeData giroDividerTheme(GiroDividerSpec s) =>
    DividerThemeData(color: s.color, thickness: GiroDividerSpec.thickness, space: GiroDividerSpec.space);
