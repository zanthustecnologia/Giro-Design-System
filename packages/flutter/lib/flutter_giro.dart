// Giro Design System para Flutter.
//
// O pacote não reexporta o Material: importe `package:flutter/material.dart` no app.
// Os widgets do Material saem com o visual do Giro pelo `applyGiroTheme`; os componentes
// abaixo existem só onde a API do Material não expressa a regra do Giro.

// Tokens gerados dos mesmos JSON do React: GiroTokens, GiroPalette, GiroColorScheme e
// Giro<Componente>Spec.
export 'src/tokens/tokens.dart';

// Tema do Giro para os widgets do Material.
export 'src/theme/giro_theme.dart';
export 'src/theme/giro_brand_contrast.dart' show GiroBrandContrastIssue, giroBrandContrastIssues;

// Componentes do Giro.
export 'src/components/avatar/giro_avatar.dart';
export 'src/components/buttons/giro_button.dart';
export 'src/components/callout/giro_callout.dart';
export 'src/components/dialogs/giro_dialog.dart';
export 'src/components/drawer/giro_drawer.dart';
export 'src/components/file_upload/giro_file_upload.dart';
export 'src/components/filter/giro_filter.dart';
export 'src/components/popover/giro_popover.dart';
export 'src/components/quantity/giro_quantity.dart';
export 'src/components/search/giro_search.dart';
export 'src/components/select/giro_select.dart';
export 'src/components/text_area/giro_text_area.dart';
export 'src/components/text_field/giro_text_field.dart';
export 'src/components/toast/giro_toast.dart';
export 'src/components/verification_code/giro_verification_code.dart';
export 'src/types/giro_types.dart';
