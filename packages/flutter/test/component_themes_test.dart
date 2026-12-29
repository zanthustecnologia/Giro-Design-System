import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

const _purple = GiroBrand(
  brandPrimary100: Color(0xFFEDE9FE),
  brandPrimary300: Color(0xFFA78BFA),
  brandPrimary500: Color(0xFF7C3AED),
  brandPrimary600: Color(0xFF6B28D2),
  brandPrimary700: Color(0xFF4C1D95),
);

/// Os três temas que todo componente precisa seguir.
final _themes = {
  'claro': applyGiroTheme(ThemeData.light()),
  'escuro': applyGiroTheme(ThemeData.dark()),
  'outra marca': applyGiroTheme(ThemeData.light(), brand: _purple),
};

GiroColorScheme _colors(ThemeData theme) => theme.extension<GiroColorScheme>()!;

Widget _app(ThemeData theme, Widget child) => MaterialApp(
      theme: theme,
      home: Scaffold(body: SingleChildScrollView(child: child)),
    );

void main() {
  for (final MapEntry(key: name, value: theme) in _themes.entries) {
    group('tema $name', () {
      final colors = _colors(theme);

      test('botões do Material: cores do GiroButtonSpec, hover no tom 600', () {
        final spec = GiroButtonSpec(colors);
        final filled = theme.filledButtonTheme.style!;

        expect(filled.backgroundColor!.resolve({}), spec.filledBackgroundDefault);
        expect(filled.backgroundColor!.resolve({WidgetState.hovered}), colors.interactivePrimaryHover);
        expect(filled.foregroundColor!.resolve({}), spec.filledColorDefault);
        expect(theme.outlinedButtonTheme.style!.side!.resolve({})!.color, spec.outlinedBorderDefault);
        expect(theme.textButtonTheme.style!.foregroundColor!.resolve({}), spec.textColorDefault);
      });

      test('campos, seleção e diálogo: cores dos Specs', () {
        final field = GiroTextFieldSpec(colors);
        final border = theme.inputDecorationTheme.border! as WidgetStateProperty<InputBorder?>;

        expect(theme.inputDecorationTheme.fillColor, field.background);
        expect(border.resolve({})!.borderSide.color, field.borderDefault);
        expect(border.resolve({WidgetState.hovered})!.borderSide.color, field.borderHover);
        expect(border.resolve({WidgetState.focused})!.borderSide.width, GiroTextFieldSpec.borderWidthFocus);
        expect(border.resolve({WidgetState.error})!.borderSide.color, field.borderError);

        expect(theme.checkboxTheme.fillColor!.resolve({WidgetState.selected}), GiroCheckboxSpec(colors).backgroundChecked);
        expect(theme.radioTheme.fillColor!.resolve({WidgetState.selected}), GiroRadioSpec(colors).indicatorBackgroundDefault);
        expect(theme.switchTheme.trackColor!.resolve({WidgetState.selected}), GiroSwitchSpec(colors).backgroundChecked);
        expect(theme.chipTheme.selectedColor, GiroChipsSpec(colors).backgroundBrand);
        expect(theme.dialogTheme.backgroundColor, GiroDialogSpec(colors).background);
      });

      test('seletores de data e hora: o calendário do Giro na caixa do diálogo', () {
        final calendar = GiroCalendarSpec(colors);

        expect(theme.datePickerTheme.backgroundColor, calendar.background);
        expect(theme.datePickerTheme.dayBackgroundColor!.resolve({WidgetState.selected}), calendar.selectedBackground);
        expect(theme.datePickerTheme.todayForegroundColor!.resolve({}), calendar.todayColor);
        expect(theme.datePickerTheme.rangeSelectionBackgroundColor, calendar.rangeBackground);
        expect(theme.datePickerTheme.headerHeadlineStyle!.fontSize, GiroDialogSpec.titleFontSize);
        expect(theme.timePickerTheme.backgroundColor, calendar.background);
        expect(theme.timePickerTheme.dialHandColor, calendar.selectedBackground);
        // O Material pinta o AM/PM escolhido com a terciária, que o Giro não tem: vai a marca.
        expect(theme.colorScheme.tertiaryContainer, colors.surfaceBrandSubtle);
      });

      test('menus: a caixa e os itens do GiroMenuSpec', () {
        final menu = GiroMenuSpec(colors);
        final style = theme.menuTheme.style!;
        final item = theme.menuButtonTheme.style!;

        expect(style.backgroundColor!.resolve({}), menu.background);
        expect((style.shape!.resolve({})! as RoundedRectangleBorder).side.color, menu.border);
        expect(style.minimumSize!.resolve({})!.width, GiroMenuSpec.minWidth);
        expect(item.minimumSize!.resolve({})!.height, GiroMenuSpec.itemHeight);
        expect(item.backgroundColor!.resolve({WidgetState.hovered}), menu.itemBackgroundHover);
        expect(item.foregroundColor!.resolve({WidgetState.disabled}), menu.itemColorDisabled);
        expect(theme.popupMenuTheme.color, menu.background);
        expect(theme.dropdownMenuTheme.menuStyle!.backgroundColor!.resolve({}), menu.background);
      });

      test('card: borda e canto do GiroCardSpec, sem sombra nem margem, como o React', () {
        final card = theme.cardTheme;
        final shape = card.shape! as RoundedRectangleBorder;

        expect(shape.side.color, GiroCardSpec(colors).borderDefault);
        expect(shape.side.width, GiroCardSpec.borderWidth);
        expect(shape.borderRadius, BorderRadius.circular(GiroCardSpec.radius));
        expect(card.elevation, 0);
        expect(card.margin, EdgeInsets.zero);
        expect(card.color, colors.surfaceDefault);
      });

      test('tooltip: caixa, texto e recuo do GiroTooltipSpec', () {
        final tooltip = theme.tooltipTheme;
        final box = tooltip.decoration! as BoxDecoration;

        expect(box.color, GiroTooltipSpec(colors).background);
        expect(box.borderRadius, BorderRadius.circular(GiroTooltipSpec.radius));
        expect(tooltip.textStyle!.color, GiroTooltipSpec(colors).color);
        expect(tooltip.textStyle!.fontSize, GiroTooltipSpec.fontSize);
        expect(tooltip.padding, const EdgeInsets.symmetric(vertical: GiroTooltipSpec.paddingBlock, horizontal: GiroTooltipSpec.paddingInline));
      });

      test('snackbar: a caixa do Toast do React, flutuando e sem sombra', () {
        final snack = theme.snackBarTheme;

        expect(snack.backgroundColor, GiroToastSpec(colors).background);
        expect(snack.contentTextStyle!.color, GiroToastSpec(colors).color);
        expect(snack.contentTextStyle!.fontSize, GiroToastSpec.titleFontSize);
        expect(snack.behavior, SnackBarBehavior.floating);
        expect(snack.elevation, 0);
        expect((snack.shape! as RoundedRectangleBorder).borderRadius, BorderRadius.circular(GiroToastSpec.radius));
      });

      testWidgets('GiroToast: ícone e cor do tipo, título e fechar', (tester) async {
        await tester.pumpWidget(_app(
          theme,
          Builder(
            builder: (context) => TextButton(
              onPressed: () => ScaffoldMessenger.of(context).showSnackBar(
                GiroToast(title: 'Pedido salvo', type: GiroToastType.success),
              ),
              child: const Text('Mostrar'),
            ),
          ),
        ));
        await tester.tap(find.text('Mostrar'));
        await tester.pumpAndSettle();

        expect(find.text('Pedido salvo'), findsOneWidget);
        final icon = tester.widget<Icon>(find.byIcon(FluentIcons.checkmark_circle_20_filled));
        expect(icon.color, GiroToastSpec(colors).iconSuccess);
        expect(tester.getSize(find.byType(SnackBar)).height, greaterThanOrEqualTo(GiroToastSpec.minHeight));

        await tester.tap(find.byIcon(FluentIcons.dismiss_16_filled));
        await tester.pumpAndSettle();
        expect(find.text('Pedido salvo'), findsNothing);
      });

      testWidgets('GiroCallout: fundo da variante, altura com título e fechar', (tester) async {
        final spec = GiroCalloutSpec(colors);
        var closed = 0;
        await tester.pumpWidget(_app(theme, Column(children: [
          const GiroCallout(text: 'Só texto'),
          GiroCallout(
            variant: GiroCalloutVariant.alert,
            icon: FluentIcons.warning_24_regular,
            title: 'Atenção',
            text: 'Confira os campos.',
            onDismiss: () => closed++,
          ),
        ])));

        BoxDecoration box(String text) => tester
            .widget<Container>(find.ancestor(of: find.text(text), matching: find.byType(Container)).first)
            .decoration! as BoxDecoration;
        expect(box('Só texto').color, spec.backgroundDefault);
        expect(box('Atenção').color, spec.backgroundAlert);
        // Com uma linha, o conteúdo já passa da altura mínima, como no React; o título sobe o mínimo.
        Container box2(String text) =>
            tester.widget<Container>(find.ancestor(of: find.text(text), matching: find.byType(Container)).first);
        expect(box2('Só texto').constraints!.minHeight, GiroCalloutSpec.minHeight);
        expect(box2('Atenção').constraints!.minHeight, GiroCalloutSpec.minHeightWithTitle);
        expect(tester.widget<Icon>(find.byIcon(FluentIcons.warning_24_regular)).color, spec.color);
        expect(find.byIcon(FluentIcons.dismiss_24_regular), findsOneWidget);

        await tester.tap(find.byIcon(FluentIcons.dismiss_24_regular));
        expect(closed, 1);
      });

      test('badge: cores e tamanhos do GiroBadgeSpec (o número e o ponto)', () {
        final badge = theme.badgeTheme;

        expect(badge.backgroundColor, GiroBadgeSpec(colors).backgroundDefault);
        expect(badge.textColor, GiroBadgeSpec(colors).colorDefault);
        expect(badge.largeSize, GiroBadgeSpec.size);
        expect(badge.smallSize, GiroBadgeSpec.dotSize);
        expect(badge.textStyle!.fontSize, GiroBadgeSpec.fontSize);
      });

      test('drawer: painel reto, com borda, sem sombra e na largura do menu do app', () {
        final drawer = theme.drawerTheme;
        final shape = drawer.endShape! as RoundedRectangleBorder;

        expect(drawer.backgroundColor, GiroDrawerSpec(colors).background);
        expect(drawer.width, GiroNavigationDrawerSpec.width);
        expect(drawer.elevation, 0);
        expect(shape.side.color, GiroDrawerSpec(colors).border);
        expect(shape.borderRadius, BorderRadius.zero);
      });

      testWidgets('GiroDrawer: título, conteúdo, rodapé e fechar; tela inteira no celular', (tester) async {
        final scaffold = GlobalKey<ScaffoldState>();
        await tester.pumpWidget(MaterialApp(
          theme: theme,
          home: Scaffold(
            key: scaffold,
            endDrawer: const GiroDrawer(title: 'Filtros', footer: Text('Rodapé'), child: Text('Conteúdo')),
            body: const SizedBox.shrink(),
          ),
        ));

        tester.view.physicalSize = const Size(1200, 800);
        tester.view.devicePixelRatio = 1;
        addTearDown(tester.view.reset);
        scaffold.currentState!.openEndDrawer();
        await tester.pumpAndSettle();
        expect(find.text('Filtros'), findsOneWidget);
        expect(find.text('Conteúdo'), findsOneWidget);
        expect(find.text('Rodapé'), findsOneWidget);
        expect(tester.getSize(find.byType(Drawer)).width, GiroDrawerSpec.width);

        await tester.tap(find.byIcon(FluentIcons.dismiss_16_regular));
        await tester.pumpAndSettle();
        expect(find.text('Filtros'), findsNothing);

        tester.view.physicalSize = const Size(400, 800);
        await tester.pumpAndSettle();
        scaffold.currentState!.openEndDrawer();
        await tester.pumpAndSettle();
        expect(tester.getSize(find.byType(Drawer)).width, 400);
      });

      test('list tile: altura, recuo, canto e cores do GiroListItemSpec', () {
        final tile = theme.listTileTheme;

        expect(tile.minTileHeight, GiroListItemSpec.height);
        expect(tile.contentPadding, const EdgeInsets.symmetric(horizontal: GiroListItemSpec.paddingInline));
        expect(tile.horizontalTitleGap, GiroListItemSpec.gap);
        expect((tile.shape! as RoundedRectangleBorder).borderRadius, BorderRadius.circular(GiroListItemSpec.radius));
        expect(tile.titleTextStyle!.fontSize, GiroListItemSpec.titleFontSize);
        expect(tile.subtitleTextStyle!.fontSize, GiroListItemSpec.subtextFontSize);
      });

      testWidgets('list tile desabilitado: texto na cor de desabilitado do Giro', (tester) async {
        await tester.pumpWidget(_app(theme, const Column(children: [
          ListTile(title: Text('Ativo')),
          ListTile(title: Text('Inativo'), enabled: false),
        ])));
        final spec = GiroListItemSpec(colors);
        Color? colorOf(String text) => tester.widget<RichText>(find.descendant(of: find.text(text), matching: find.byType(RichText))).text.style?.color;

        expect(colorOf('Ativo'), spec.color);
        expect(colorOf('Inativo'), spec.colorDisabled);
        expect(tester.getSize(find.byType(ListTile).first).height, GiroListItemSpec.height);
      });

      test('search bar: borda de cada estado, altura e sem sombra, como o React', () {
        final bar = theme.searchBarTheme;
        final spec = GiroSearchSpec(colors);

        expect(bar.side!.resolve({})!.color, spec.borderDefault);
        expect(bar.side!.resolve({WidgetState.hovered})!.color, spec.borderHover);
        expect(bar.side!.resolve({WidgetState.focused})!.color, spec.borderFocus);
        expect(bar.side!.resolve({WidgetState.focused})!.width, GiroSearchSpec.borderWidthFocus);
        expect(bar.side!.resolve({WidgetState.disabled})!.color, spec.borderDisabled);
        expect(bar.elevation!.resolve({}), 0);
        expect(bar.constraints!.maxHeight, GiroSearchSpec.height);
        expect(bar.hintStyle!.resolve({})!.color, spec.colorPlaceholder);
      });

      testWidgets('GiroSearch: busca a cada letra ou no Enter, e limpa', (tester) async {
        final searched = <String>[];
        await tester.pumpWidget(_app(theme, Column(children: [
          GiroSearch(placeholder: 'Na hora', onSearch: searched.add),
          GiroSearch(placeholder: 'No Enter', searchMode: GiroSearchMode.onEnter, onSearch: searched.add),
        ])));

        await tester.enterText(find.byType(TextField).first, 'ab');
        await tester.pump();
        expect(searched, ['ab']);
        await tester.tap(find.byIcon(FluentIcons.dismiss_16_regular));
        await tester.pump();
        expect(searched, ['ab', '']);
        expect(find.byIcon(FluentIcons.dismiss_16_regular), findsNothing);

        searched.clear();
        await tester.enterText(find.byType(TextField).last, 'pedido');
        expect(searched, isEmpty);
        await tester.testTextInput.receiveAction(TextInputAction.done);
        expect(searched, ['pedido']);
        expect(tester.getSize(find.byType(SearchBar).first).height, GiroSearchSpec.height);
      });

      testWidgets('data table: borda, cabeçalho sutil, altura e hover do TableV2 do React', (tester) async {
        final table = theme.dataTableTheme;
        final spec = GiroTableSpec(colors);
        final decoration = table.decoration! as BoxDecoration;

        expect(decoration.color, spec.background);
        expect(decoration.border!.top.color, spec.border);
        expect(table.headingRowColor!.resolve({}), spec.headBackground);
        expect(table.headingTextStyle!.fontWeight, GiroTableSpec.headFontWeight);
        expect(table.dataTextStyle!.color, spec.color);
        expect(table.dataRowColor!.resolve({WidgetState.hovered}), spec.rowBackgroundHover);
        expect(table.dataRowColor!.resolve({}), isNull);
        expect(table.horizontalMargin, GiroTableSpec.cellPaddingInline);

        await tester.pumpWidget(_app(theme, DataTable(
          columns: const [DataColumn(label: Text('Produto')), DataColumn(label: Text('Preço'))],
          rows: const [DataRow(cells: [DataCell(Text('Café')), DataCell(Text('12,90'))])],
        )));
        // Cabeçalho e uma linha, sem espaço a mais: as duas alturas dos tokens.
        expect(tester.getSize(find.byType(Table)).height, GiroTableSpec.headHeight + GiroTableSpec.rowHeight);
      });

      test('segmented button: o ToggleButton do React, ligado na marca e desligado na superfície', () {
        final style = theme.segmentedButtonTheme.style!;
        final spec = GiroToggleButtonSpec(colors);

        expect(style.backgroundColor!.resolve({WidgetState.selected}), spec.onBackgroundDefault);
        expect(style.backgroundColor!.resolve({WidgetState.selected, WidgetState.hovered}), spec.onBackgroundHover);
        expect(style.backgroundColor!.resolve({}), spec.offBackgroundDefault);
        expect(style.backgroundColor!.resolve({WidgetState.hovered}), spec.offBackgroundHover);
        expect(style.foregroundColor!.resolve({WidgetState.selected}), spec.onColorDefault);
        expect(style.foregroundColor!.resolve({}), spec.offColorDefault);
        expect(style.foregroundColor!.resolve({WidgetState.disabled}), spec.offColorDisabled);
        expect(style.side!.resolve({})!.color, spec.offBorderDefault);
      });

      testWidgets('segmented button: altura lg do React', (tester) async {
        await tester.pumpWidget(_app(theme, SegmentedButton<int>(
          segments: const [ButtonSegment(value: 1, label: Text('Lista')), ButtonSegment(value: 2, label: Text('Grade'))],
          selected: const {1},
          showSelectedIcon: false,
          onSelectionChanged: (_) {},
        )));
        expect(tester.getSize(find.byType(SegmentedButton<int>)).height, GiroToggleButtonSpec.lgHeight);

        // O tamanho sm do README: densidade -1.
        await tester.pumpWidget(_app(theme, SegmentedButton<int>(
          segments: const [ButtonSegment(value: 1, label: Text('Lista'))],
          selected: const {1},
          style: const ButtonStyle(visualDensity: VisualDensity(vertical: -1)),
          onSelectionChanged: (_) {},
        )));
        expect(tester.getSize(find.byType(SegmentedButton<int>)).height, GiroToggleButtonSpec.smHeight);
      });

      test('densidade padrão em qualquer plataforma, como o React', () {
        expect(theme.visualDensity, VisualDensity.standard);
      });

      test('switch ligado e desabilitado: o trilho do React', () {
        final track = theme.switchTheme.trackColor!.resolve({WidgetState.selected, WidgetState.disabled});
        expect(track, GiroSwitchSpec(colors).backgroundCheckedDisabled);
        expect(track, colors.surfaceBrandSubtle);
      });

      testWidgets('os componentes do Giro e do Material desenham sem erro', (tester) async {
        tester.view.physicalSize = const Size(1200, 2400);
        addTearDown(tester.view.reset);

        await tester.pumpWidget(_app(theme, const _Showcase()));
        expect(tester.takeException(), isNull);

        final button = tester.widget<FilledButton>(find.byType(FilledButton).first);
        expect(button.style!.backgroundColor!.resolve({}), GiroButtonSpec(colors).filledBackgroundDefault);

        final decorator = tester.widget<InputDecorator>(find.byType(InputDecorator).first);
        expect(decorator.decoration.fillColor, GiroTextFieldSpec(colors).background);

        await tester.tap(find.text('Abrir diálogo'));
        await tester.pumpAndSettle();
        expect(find.text('Descartar alterações?'), findsOneWidget);
        expect(tester.takeException(), isNull);
      });
    });
  }

  testWidgets('sem o applyGiroTheme, os componentes do Giro ainda saem com o Giro', (tester) async {
    await tester.pumpWidget(_app(ThemeData.dark(), const _Showcase()));

    final dark = GiroColorScheme.dark();
    final button = tester.widget<FilledButton>(find.byType(FilledButton).first);
    expect(button.style!.backgroundColor!.resolve({}), GiroButtonSpec(dark).filledBackgroundDefault);
    final decorator = tester.widget<InputDecorator>(find.byType(InputDecorator).first);
    expect(decorator.decoration.fillColor, GiroTextFieldSpec(dark).background);
  });

  testWidgets('campo com erro: borda e texto de erro do Spec, sem mudar a altura', (tester) async {
    final theme = _themes['escuro']!;
    await tester.pumpWidget(_app(theme, const GiroTextField(label: 'E-mail', errorText: 'E-mail inválido')));

    final field = GiroTextFieldSpec(_colors(theme));
    final decorator = tester.widget<InputDecorator>(find.byType(InputDecorator));
    expect(decorator.decoration.errorText, isNull);
    expect(decorator.decoration.error, isNotNull);
    expect(tester.getSize(find.byType(TextField)).height, GiroTextFieldSpec.height);
    expect(tester.widget<Text>(find.text('E-mail inválido')).style!.color, field.helperColorError);
  });

  testWidgets('campo: recuo do texto do React e placeholder e ajuda claros quando desabilitado',
      (tester) async {
    final theme = _themes['claro']!;
    await tester.pumpWidget(_app(
      theme,
      const GiroTextField(hintText: 'Placeholder', helperText: 'Ajuda', enabled: false),
    ));

    final field = GiroTextFieldSpec(_colors(theme));
    final inset = tester.getTopLeft(find.text('Placeholder')).dx - tester.getTopLeft(find.byType(InputDecorator)).dx;
    expect(inset, GiroTextFieldSpec.paddingInline + GiroTextFieldSpec.borderWidthDefault);
    final hint = tester.widget<Text>(find.text('Placeholder')).style!;
    expect(hint.color, field.colorDisabled);
    expect(tester.widget<Text>(find.text('Ajuda')).style!.color, field.colorDisabled);
  });

  for (final (screen, width) in [(1280.0, GiroDialogSpec.width), (390.0, GiroDialogSpec.widthCompact)]) {
    testWidgets('diálogo em tela de $screen px: conteúdo com a largura do token, como no React', (tester) async {
      tester.view.physicalSize = Size(screen, 900);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      await tester.pumpWidget(_app(
        _themes['claro']!,
        GiroDialog(title: 'Confirmar ação', textPrimaryAction: 'Confirmar', onPrimaryAction: () {}),
      ));

      final box = tester.getSize(find.descendant(of: find.byType(GiroDialog), matching: find.byType(Material)).first);
      expect(box.width, width + 2 * (GiroDialogSpec.padding + GiroDialogSpec.borderWidth));
    });
  }

  testWidgets('voltar, fechar e seta do submenu com os ícones Fluent', (tester) async {
    await tester.pumpWidget(_app(_themes['claro']!, const Row(children: [BackButton(), CloseButton()])));

    expect(find.byIcon(FluentIcons.arrow_left_24_regular), findsOneWidget);
    expect(find.byIcon(FluentIcons.dismiss_24_regular), findsOneWidget);
    expect(_themes['claro']!.menuTheme.submenuIcon!.resolve({}), isA<Icon>().having((i) => i.icon, 'icon', FluentIcons.chevron_right_16_regular));
  });

  testWidgets('menu no desktop: largura mínima e altura do item do React, sem a densidade compacta',
      (tester) async {
    await tester.pumpWidget(_app(
      _themes['claro']!,
      MenuAnchor(
        crossAxisUnconstrained: false,
        builder: (context, controller, _) => TextButton(onPressed: controller.open, child: const Text('Abrir')),
        menuChildren: [MenuItemButton(onPressed: () {}, child: const Text('Editar'))],
      ),
    ));
    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();

    final item = find.ancestor(of: find.text('Editar'), matching: find.byType(MenuItemButton));
    final panel = find.ancestor(of: item, matching: find.byType(Material)).first;
    expect(tester.getSize(panel).width, GiroMenuSpec.minWidth);
    expect(tester.getSize(item).height, GiroMenuSpec.itemHeight);
  }, variant: TargetPlatformVariant.only(TargetPlatform.windows));
}

/// Uma tela com cada componente do Giro e os widgets do Material que o tema cobre.
class _Showcase extends StatelessWidget {
  const _Showcase();

  @override
  Widget build(BuildContext context) {
    return Builder(
      builder: (context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          GiroButton.filled(text: 'Salvar', onPressed: () {}),
          GiroButton.outlined(text: 'Cancelar', onPressed: () {}, icon: const Icon(Icons.close)),
          GiroButton.text(text: 'Ver mais', onPressed: () {}, size: GiroSize.sm),
          GiroButton(text: 'Adicionar', onPressed: () {}, icon: const Icon(Icons.add), iconOnly: true),
          const GiroButton.filled(text: 'Desabilitado', onPressed: null, enabled: false),
          const GiroTextField(label: 'Nome', hintText: 'Digite o nome', helperText: 'Como no documento', required: true),
          const GiroTextField(label: 'Bloqueado', enabled: false),
          const GiroSelect<int>(
            label: 'Tipo',
            hintText: 'Escolha',
            items: [GiroSelectItem(value: 1, label: 'Um', subTitle: 'O primeiro')],
            selections: [1],
          ),
          const GiroSelect<int>(label: 'Com erro', errorText: 'Obrigatório', items: []),
          Checkbox(value: true, onChanged: (_) {}),
          Switch(value: true, onChanged: (_) {}),
          RadioGroup<int>(groupValue: 1, onChanged: (_) {}, child: const Radio<int>(value: 1)),
          const Wrap(children: [Chip(label: Text('Chip')), FilterChip(label: Text('Filtro'), selected: true, onSelected: null)]),
          const TextField(decoration: InputDecoration(hintText: 'Campo do Material')),
          OutlinedButton(
            onPressed: () => showGiroDialog<void>(
              context: context,
              title: 'Descartar alterações?',
              bodyContent: 'As alterações não salvas se perdem.',
              textPrimaryAction: 'Descartar',
              textSecondaryAction: 'Voltar',
            ),
            child: const Text('Abrir diálogo'),
          ),
        ],
      ),
    );
  }
}
