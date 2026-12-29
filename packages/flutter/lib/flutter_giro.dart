// Giro Design System para Flutter.
//
// O app importa só este pacote. Ele reexporta o Material sem os widgets que o Giro substitui ou
// não usa: a lista sai do components.json (o `replaces` de cada componente e o `hidden`), e o
// components_status_test confere as duas. Os widgets do Material que ficam saem com o visual do
// Giro pelo `applyGiroTheme`; os componentes abaixo existem onde a API do Material não expressa
// a regra do Giro.
export 'package:flutter/material.dart'
    hide
        AlertDialog,
        Autocomplete,
        BottomAppBar,
        Card,
        CircleAvatar,
        DropdownButton,
        DropdownButtonFormField,
        DropdownMenu,
        ElevatedButton,
        ExpansionPanelList,
        ExpansionTile,
        FilledButton,
        FloatingActionButton,
        IconButton,
        MaterialBanner,
        OutlinedButton,
        PaginatedDataTable,
        PopupMenuButton,
        SearchBar,
        showModalBottomSheet,
        SimpleDialog,
        SnackBar,
        Stepper,
        TextButton,
        TextField,
        TextFormField;

// Tokens gerados dos JSON do @giro-ds/tokens: GiroTokens, GiroPalette, GiroColorScheme e
// Giro<Componente>Spec.
export 'src/tokens/tokens.dart';

// Tema do Giro para os widgets do Material.
export 'src/theme/giro_theme.dart';
export 'src/theme/giro_brand_contrast.dart' show GiroBrandContrastIssue, giroBrandContrastIssues;

// Componentes do Giro.
export 'src/components/autocomplete/giro_autocomplete.dart';
export 'src/components/avatar/giro_avatar.dart';
export 'src/components/bottom_sheet/giro_bottom_sheet.dart';
export 'src/components/buttons/giro_button.dart';
export 'src/components/callout/giro_callout.dart';
export 'src/components/card/giro_card.dart';
export 'src/components/dialogs/giro_dialog.dart';
export 'src/components/drawer/giro_drawer.dart';
export 'src/components/file_upload/giro_file_upload.dart';
export 'src/components/filter/giro_filter.dart';
export 'src/components/list_item/giro_expansion_tile.dart';
export 'src/components/menu/giro_menu.dart';
export 'src/components/popover/giro_popover.dart';
export 'src/components/quantity/giro_quantity.dart';
export 'src/components/search/giro_search.dart';
export 'src/components/select/giro_select.dart';
export 'src/components/table/giro_table_pagination.dart';
export 'src/components/text_area/giro_text_area.dart';
export 'src/components/text_field/giro_text_field.dart';
export 'src/components/toast/giro_toast.dart';
export 'src/components/verification_code/giro_verification_code.dart';
export 'src/types/giro_types.dart';
