import 'package:widgetbook/widgetbook.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'docs/home_page.dart';
import 'docs/nav_header.dart';
import 'docs/usage_story.dart';
import 'sample/sample_page.dart';

import 'stories/app_bar/app_bar_story.dart';
import 'stories/autocomplete/autocomplete_story.dart';
import 'stories/avatars/avatars_story.dart';
import 'stories/badges/badges_story.dart';
import 'stories/bottom_sheet/bottom_sheet_story.dart';
import 'stories/buttons/buttons_story.dart';
import 'stories/callout/callout_story.dart';
import 'stories/cards/cards_story.dart';
import 'stories/checkbox/checkbox_story.dart';
import 'stories/chips/chips_story.dart';
import 'stories/date_picker/date_picker_story.dart';
import 'stories/dialogs/dialogs_story.dart';
import 'stories/divider/divider_story.dart';
import 'stories/drawer/drawer_story.dart';
import 'stories/file_upload/file_upload_story.dart';
import 'stories/filter/filter_story.dart';
import 'stories/list_tile/list_tile_story.dart';
import 'stories/menu/menu_story.dart';
import 'stories/navigation_bar/navigation_bar_story.dart';
import 'stories/navigation_drawer/navigation_drawer_story.dart';
import 'stories/navigation_rail/navigation_rail_story.dart';
import 'stories/popover/popover_story.dart';
import 'stories/search/search_story.dart';
import 'stories/segmented_button/segmented_button_story.dart';
import 'stories/snackbar/snackbar_story.dart';
import 'stories/progress_indicator/progress_indicator_story.dart';
import 'stories/quantity/quantity_story.dart';
import 'stories/radio/radio_story.dart';
import 'stories/slider/slider_story.dart';
import 'stories/switch/switch_story.dart';
import 'stories/tab_bar/tab_bar_story.dart';
import 'stories/table/table_story.dart';
import 'stories/time_picker/time_picker_story.dart';
import 'stories/select/select_story.dart';
import 'stories/text_field/text_field_story.dart';
import 'stories/text_area/text_area_story.dart';
import 'stories/tooltips/tooltips_story.dart';
import 'stories/verification_code/verification_code_story.dart';

void main() {
  // O Playground de temas do Hub abre só a lista de componentes, num quadro: /widgetbook/?amostra=componentes.
  if (Uri.base.queryParameters['amostra'] == 'componentes') {
    runApp(const GiroSampleApp());
    return;
  }
  runApp(const WidgetbookApp());
}

/// Árvore do Widgetbook. "Componentes" tem os componentes do Giro, com os nomes do catálogo
/// (`components.json`). Cada um abre no Playground, com um knob por parâmetro; em seguida vem o Uso,
/// com o código do README e o link para o Hub.
List<WidgetbookNode> giroDirectories() => [
      WidgetbookCategory(
        name: 'Componentes',
        children: [
          appBarStory(),
          autocompleteStory(),
          avatarsStory(),
          badgesStory(),
          bottomSheetStory(),
          buttonsStory(),
          calloutStory(),
          cardsStory(),
          checkboxStory(),
          chipsStory(),
          datePickerStory(),
          dialogsStory(),
          dividerStory(),
          drawerStory(),
          fileUploadStory(),
          filterStory(),
          listTileStory(),
          menuStory(),
          navigationBarStory(),
          navigationDrawerStory(),
          navigationRailStory(),
          popoverStory(),
          progressIndicatorStory(),
          quantityStory(),
          radioStory(),
          searchStory(),
          selectStory(),
          sliderStory(),
          switchStory(),
          tabBarStory(),
          tableStory(),
          textAreaStory(),
          textFieldStory(),
          timePickerStory(),
          snackbarStory(),
          segmentedButtonStory(),
          tooltipsStory(),
          verificationCodeStory(),
        ].map(withUsage).toList(),
      ),
    ];

class WidgetbookApp extends StatelessWidget {
  const WidgetbookApp({super.key, this.initialRoute = '/'});

  /// Story aberta ao iniciar, como `/?path=componentes/button/playground` (usado nos testes).
  final String initialRoute;

  @override
  Widget build(BuildContext context) {
    return Widgetbook.material(
      initialRoute: initialRoute,
      home: const GiroHomePage(),
      header: const GiroNavHeader(),
      directories: giroDirectories(),
      addons: [
        ThemeAddon<ThemeData>(
          themes: [
            WidgetbookTheme(
              name: 'Giro claro',
              data: applyGiroTheme(ThemeData.light()),
            ),
            WidgetbookTheme(
              name: 'Giro escuro',
              data: applyGiroTheme(ThemeData.dark()),
            ),
            WidgetbookTheme(
              name: 'Marca de exemplo claro',
              data: applyGiroTheme(ThemeData.light(), brand: _exampleBrand),
            ),
            WidgetbookTheme(
              name: 'Marca de exemplo escuro',
              data: applyGiroTheme(ThemeData.dark(), brand: _exampleBrand),
            ),
          ],
          // O fundo é um Material, não o ColoredBox do MaterialThemeAddon: em cima de um ColoredBox,
          // o hover e o toque do ListTile (Checkbox, ListItem) não aparecem.
          themeBuilder: (context, theme, child) => Theme(
            data: theme,
            child: Material(color: theme.scaffoldBackgroundColor, child: child),
          ),
        ),
        // O aparelho como um app em pt-BR: textos do Material em português (Cancelar, OK, meses).
        // Fica antes do Viewport para valer também no Navigator do aparelho, onde as stories abrem
        // diálogos e seletores (useRootNavigator: false); o Navigator raiz é o do Widgetbook, que
        // ocupa a janela inteira.
        BuilderAddon(
          name: 'Idioma',
          builder: (context, child) => Localizations(
            locale: const Locale('pt', 'BR'),
            delegates: GlobalMaterialLocalizations.delegates,
            child: child,
          ),
        ),
        ViewportAddon([
          IosViewports.iPhone13,
          AndroidViewports.samsungGalaxyS20,
          WindowsViewports.desktop,
        ]),
        TextScaleAddon(min: 1.0, max: 2.0),
        // Mostra o que o leitor de tela anuncia de cada elemento.
        // ignore: experimental_member_use
        SemanticsAddon(),
      ],
      appBuilder: (context, child) {
        return Scaffold(
          body: Center(
            child: child,
          ),
        );
      },
    );
  }
}

/// Marca de exemplo (a "Roxo" do Playground de temas do Hub, que passa no contraste): mostra
/// os componentes seguindo a marca do produto.
const _exampleBrand = GiroBrand(
  brandPrimary100: Color(0xFFEDE9FE),
  brandPrimary300: Color(0xFFA78BFA),
  brandPrimary500: Color(0xFF7C3AED),
  brandPrimary600: Color(0xFF6B28D2),
  brandPrimary700: Color(0xFF4C1D95),
  brandPrimaryOn: Color(0xFFFFFFFF),
);
