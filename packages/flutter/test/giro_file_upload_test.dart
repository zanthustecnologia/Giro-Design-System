import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pump(WidgetTester tester, Widget child) => tester.pumpWidget(MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      home: Scaffold(body: Padding(padding: const EdgeInsets.all(GiroTokens.spaceInsetMd), child: child)),
    ));

const _pdf = GiroFile(name: 'contrato.pdf', size: 1000);
const _foto = GiroFile(name: 'foto.png', size: 2000);
const _grande = GiroFile(name: 'video.mp4', size: 90000);

void main() {
  final spec = GiroFileUploadSpec(GiroColorScheme.light());

  testWidgets('vazia: ícone, instrução e altura mínima do token', (tester) async {
    await _pump(tester, GiroFileUpload(description: 'Escolha os arquivos', onPick: () async => []));

    expect(find.text('Escolha os arquivos'), findsOneWidget);
    expect(find.byIcon(FluentIcons.document_add_24_regular), findsOneWidget);
    expect(
      tester.getSize(find.byType(CustomPaint).last).height,
      greaterThanOrEqualTo(GiroFileUploadSpec.minHeight),
    );
  });

  testWidgets('tocar abre o seletor do app e mostra os escolhidos', (tester) async {
    var picks = 0;
    final changes = <List<GiroFile>>[];
    await _pump(tester, GiroFileUpload(
      description: 'Escolha',
      multiple: true,
      onPick: () async {
        picks++;
        return [_pdf];
      },
      onChanged: changes.add,
    ));

    await tester.tap(find.text('Escolha'));
    await tester.pumpAndSettle();
    expect(picks, 1);
    expect(find.text('contrato.pdf'), findsOneWidget);

    await tester.tap(find.text('contrato.pdf'));
    await tester.pumpAndSettle();
    expect(changes.last.map((f) => f.name), ['contrato.pdf', 'contrato.pdf']);
  });

  testWidgets('remover tira o arquivo da lista', (tester) async {
    final changes = <List<GiroFile>>[];
    await _pump(tester, GiroFileUpload(files: const [_pdf, _foto], onPick: () async => [], onChanged: changes.add));

    await tester.tap(find.bySemanticsLabel('Remover contrato.pdf'));
    expect(changes.single.map((f) => f.name), ['foto.png']);
  });

  testWidgets('tipo, tamanho e quantidade: as mensagens do React', (tester) async {
    Future<String?> pick(List<GiroFile> files, {List<String>? accept, int? maxSize, int? maxFiles}) async {
      await _pump(tester, GiroFileUpload(
        key: UniqueKey(),
        description: 'Escolha',
        multiple: true,
        accept: accept,
        maxFileSize: maxSize,
        maxFiles: maxFiles,
        onPick: () async => files,
      ));
      await tester.tap(find.text('Escolha'));
      await tester.pumpAndSettle();
      final texts = tester.widgetList<Text>(find.byType(Text)).map((t) => t.data).whereType<String>();
      return texts.where((t) => t.startsWith('Um ou') || t.startsWith('Não é')).firstOrNull;
    }

    expect(await pick([_pdf], accept: ['image/*']), 'Um ou mais arquivos não são do tipo aceito.');
    expect(await pick([_grande], maxSize: 5000), 'Um ou mais arquivos excedem o tamanho máximo permitido.');
    expect(await pick([_grande, _pdf], accept: ['.pdf'], maxSize: 5000),
        'Um ou mais arquivos possuem tipo ou tamanho inválido.');
    expect(await pick([_pdf, _foto, _pdf], maxFiles: 2), 'Não é possível adicionar mais de 2 arquivo(s).');
    expect(await pick([_foto], accept: ['image/*']), isNull);
  });

  testWidgets('erro sem arquivos: ícone e texto de erro, ajuda vira o erro', (tester) async {
    await _pump(tester, GiroFileUpload(helperText: 'Até 5 MB', errorText: 'Envie o contrato', onPick: () async => []));

    expect(find.byIcon(FluentIcons.warning_24_regular), findsOneWidget);
    expect(find.text('Falha ao subir um ou mais arquivos.'), findsOneWidget);
    expect(find.text('Até 5 MB'), findsNothing);
    expect(tester.widget<Text>(find.text('Envie o contrato')).style!.color, spec.helperErrorColor);
  });

  testWidgets('desabilitada: esmaecida e sem abrir o seletor', (tester) async {
    var picks = 0;
    await _pump(tester, GiroFileUpload(description: 'Escolha', enabled: false, onPick: () async {
      picks++;
      return [];
    }));

    await tester.tap(find.text('Escolha'), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(picks, 0);
    expect(tester.widget<Opacity>(find.byType(Opacity).first).opacity, GiroFileUploadSpec.disabledOpacity);
  });
}
