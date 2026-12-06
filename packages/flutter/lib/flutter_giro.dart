// Giro Design System para Flutter.
//
// O pacote não reexporta o Material: importe `package:flutter/material.dart` no app.
// Os widgets do Material saem com o visual do Giro pelo `applyGiroTheme`; os componentes
// abaixo existem só onde a API do Material não expressa a regra do Giro.

// Tokens gerados dos mesmos JSON do React: GiroTokens, GiroPalette, GiroColorScheme e
// Giro<Componente>Spec.
export 'tokens/tokens.dart';

// Tema do Giro para os widgets do Material.
export 'theme/giro_theme.dart';
export 'theme/giro_brand_contrast.dart' show GiroBrandContrastIssue, giroBrandContrastIssues;

// Componentes do Giro.
export 'components/avatar/giro_avatar.dart';
export 'components/buttons/giro_button.dart';
export 'components/callout/giro_callout.dart';
export 'components/dialogs/giro_dialog.dart';
export 'components/drawer/giro_drawer.dart';
export 'components/file_upload/giro_file_upload.dart';
export 'components/filter/giro_filter.dart';
export 'components/popover/giro_popover.dart';
export 'components/quantity/giro_quantity.dart';
export 'components/search/giro_search.dart';
export 'components/select/giro_select.dart';
export 'components/text_area/giro_text_area.dart';
export 'components/text_field/giro_text_field.dart';
export 'components/toast/giro_toast.dart';
export 'components/verification_code/giro_verification_code.dart';
export 'types/giro_types.dart';
