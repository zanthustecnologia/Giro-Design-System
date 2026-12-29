import 'dart:ui' show CheckedState, Tristate;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

// O que o leitor de tela recebe de cada componente do Giro que não tem esse teste no próprio
// arquivo: nome, estado e erro, como no React. Button, Avatar, campos, Select, Quantity e
// VerificationCode têm o deles.

const _l10n = DefaultMaterialLocalizations();

Widget _app(Widget child) => MaterialApp(
  theme: applyGiroTheme(ThemeData.light()),
  home: Scaffold(body: Center(child: SizedBox(width: 360, child: child))),
);

/// Um botão que abre o que o teste pede, com o contexto do app.
Widget _opener(void Function(BuildContext context) open) =>
    _app(Builder(builder: (context) => TextButton(onPressed: () => open(context), child: const Text('Abrir'))));

SemanticsData _data(WidgetTester tester, Finder finder) => tester.getSemantics(finder).getSemanticsData();

void main() {
  testWidgets('callout: região viva com título e texto, ícone calado, fechar com nome', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _app(GiroCallout(title: 'Atenção', text: 'Confira os campos.', icon: Icons.info_outline, onDismiss: () {})),
    );

    final data = _data(tester, find.byType(GiroCallout));
    expect(data.flagsCollection.isLiveRegion, isTrue);
    expect(data.label, 'Atenção\nConfira os campos.');
    final close = _data(tester, find.byTooltip(_l10n.closeButtonTooltip));
    expect(close.flagsCollection.isButton, isTrue);
    expect(close.tooltip, _l10n.closeButtonTooltip);
    semantics.dispose();
  });

  testWidgets('dialog: o título dá nome à janela e é cabeçalho; as ações são botões', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _opener(
        (context) => showDialog<void>(
          context: context,
          builder:
              (_) => GiroDialog(
                title: 'Excluir pedido',
                bodyContent: 'O pedido some da lista.',
                textPrimaryAction: 'Excluir',
                onPrimaryAction: () {},
                textSecondaryAction: 'Cancelar',
                onSecondaryAction: () {},
              ),
        ),
      ),
    );
    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();

    final title = _data(tester, find.text('Excluir pedido'));
    expect(title.flagsCollection.isHeader, isTrue);
    expect(title.flagsCollection.namesRoute, isTrue);
    expect(_data(tester, find.text('Excluir')).flagsCollection.isButton, isTrue);
    expect(_data(tester, find.text('Cancelar')).flagsCollection.isButton, isTrue);
    semantics.dispose();
  });

  testWidgets('drawer: título como cabeçalho e fechar com nome', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroDrawer(title: 'Filtros', child: Text('Conteúdo'))));

    expect(_data(tester, find.text('Filtros')).flagsCollection.isHeader, isTrue);
    expect(_data(tester, find.bySemanticsLabel(_l10n.closeButtonLabel)).flagsCollection.isButton, isTrue);
    semantics.dispose();
  });

  testWidgets('popover: o conteúdo é lido à parte do gatilho', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _app(
        GiroPopover(
          side: GiroPosition.bottom,
          content: const Text('Detalhes do pedido'),
          builder: (context, popover) => TextButton(onPressed: popover.toggle, child: const Text('Abrir')),
        ),
      ),
    );
    await tester.tap(find.text('Abrir'));
    await tester.pump();

    expect(find.bySemanticsLabel('Detalhes do pedido'), findsOneWidget);
    expect(_data(tester, find.text('Abrir')).label, 'Abrir');
    semantics.dispose();
  });

  testWidgets('search: campo com o placeholder e limpar com nome', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroSearch(placeholder: 'Buscar produto')));

    final field = _data(tester, find.byType(TextField));
    expect(field.flagsCollection.isTextField, isTrue);
    expect('${field.label} ${field.hint}', contains('Buscar produto'));

    await tester.enterText(find.byType(TextField), 'arroz');
    await tester.pump();
    final clear = _data(tester, find.byTooltip(_l10n.clearButtonTooltip));
    expect(clear.flagsCollection.isButton, isTrue);
    expect(clear.tooltip, _l10n.clearButtonTooltip);
    semantics.dispose();
  });

  testWidgets('toast: anunciado quando aparece, e o ícone fica calado', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _opener(
        (context) =>
            ScaffoldMessenger.of(context).showSnackBar(GiroToast(title: 'Pedido salvo', type: GiroToastType.success)),
      ),
    );
    await tester.tap(find.text('Abrir'));
    await tester.pumpAndSettle();

    final data = _data(tester, find.text('Pedido salvo'));
    expect(data.flagsCollection.isLiveRegion, isTrue);
    expect(data.label, startsWith('Pedido salvo'));
    semantics.dispose();
  });

  testWidgets('text area: nome, ajuda e obrigatório num nó só; erro anunciado', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(_app(const GiroTextArea(label: 'Observação', helperText: 'Vai na nota', required: true)));

    var data = _data(tester, find.byType(TextField));
    expect(data.label, startsWith('Observação'));
    expect(data.hint, 'Vai na nota');
    expect(data.flagsCollection.isTextField, isTrue);
    expect(data.flagsCollection.isMultiline, isTrue);
    expect(data.validationResult, SemanticsValidationResult.valid);

    await tester.pumpWidget(_app(const GiroTextArea(label: 'Observação', errorText: 'Escreva a observação')));
    data = _data(tester, find.byType(TextField));
    expect(data.hint, 'Escreva a observação');
    expect(data.validationResult, SemanticsValidationResult.invalid);
    expect(_data(tester, find.text('Escreva a observação')).flagsCollection.isLiveRegion, isTrue);
    semantics.dispose();
  });

  testWidgets('file upload: área é botão com nome e ajuda; arquivos e erro anunciados', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      _app(GiroFileUpload(description: 'Anexar nota', helperText: 'PDF até 5 MB', onPick: () async => const [])),
    );

    final area = _data(tester, find.bySemanticsLabel('Anexar nota'));
    expect(area.flagsCollection.isButton, isTrue);
    expect(area.hint, 'PDF até 5 MB');

    await tester.pumpWidget(
      _app(
        GiroFileUpload(
          description: 'Anexar nota',
          errorText: 'Arquivo grande demais',
          files: const [GiroFile(name: 'nota.pdf', size: 1024), GiroFile(name: 'recibo.pdf', size: 1024)],
          onPick: () async => const [],
          onChanged: (_) {},
        ),
      ),
    );
    expect(
      _data(tester, find.bySemanticsLabel(RegExp('^2 arquivos selecionados'))).flagsCollection.isLiveRegion,
      isTrue,
    );
    // Um "remover" por arquivo, cada um num nó.
    expect(_data(tester, find.bySemanticsLabel('Remover nota.pdf')).flagsCollection.isButton, isTrue);
    expect(_data(tester, find.bySemanticsLabel('Remover recibo.pdf')).flagsCollection.isButton, isTrue);
    expect(_data(tester, find.text('Arquivo grande demais')).flagsCollection.isLiveRegion, isTrue);
    semantics.dispose();
  });

  testWidgets('filter: título cabeçalho; vários marca, um seleciona, desabilitado avisa', (tester) async {
    final semantics = tester.ensureSemantics();
    const items = [GiroFilterItem(id: 'a', text: 'Bebidas'), GiroFilterItem(id: 'b', text: 'Padaria', disabled: true)];
    await tester.pumpWidget(_app(const GiroFilter(text: 'Categoria', items: items, selectedIds: ['a'])));
    final trigger = find.byWidgetPredicate((w) => w is GiroFilter);
    await tester.tap(trigger);
    await tester.pumpAndSettle();

    expect(_data(tester, find.text('Categoria')).flagsCollection.isHeader, isTrue);
    final checked = _data(tester, find.bySemanticsLabel('Bebidas').last).flagsCollection;
    expect(checked.isChecked, CheckedState.isTrue);
    final disabled = _data(tester, find.bySemanticsLabel('Padaria')).flagsCollection;
    expect(disabled.isEnabled, Tristate.isFalse);
    await tester.tapAt(Offset.zero);
    await tester.pumpAndSettle();

    await tester.pumpWidget(
      _app(const GiroFilter(text: 'Situação', type: GiroFilterType.single, items: items, selectedIds: ['a'])),
    );
    await tester.tap(trigger);
    await tester.pumpAndSettle();
    final single = _data(tester, find.bySemanticsLabel('Bebidas').last).flagsCollection;
    expect(single.isSelected, Tristate.isTrue);
    expect(single.isInMutuallyExclusiveGroup, isTrue);
    semantics.dispose();
  });
}
