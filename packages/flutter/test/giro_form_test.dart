import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_test/flutter_test.dart';

// Os campos do Giro dentro de um Form: validate() mostra o erro abaixo do campo, save() entrega
// o valor e reset() volta ao valor inicial.

final _formKey = GlobalKey<FormState>();

Widget _form(List<Widget> fields, {AutovalidateMode mode = AutovalidateMode.disabled}) => MaterialApp(
  theme: applyGiroTheme(ThemeData.light()),
  home: Scaffold(
    body: Center(
      child: SizedBox(
        width: 320,
        child: Form(
          key: _formKey,
          autovalidateMode: mode,
          child: Column(mainAxisSize: MainAxisSize.min, children: fields),
        ),
      ),
    ),
  ),
);

String? _obrigatorio(String? texto) => (texto ?? '').trim().isEmpty ? 'Preencha o nome.' : null;

const _items = [GiroSelectItem(value: 'sp', label: 'São Paulo'), GiroSelectItem(value: 'rj', label: 'Rio de Janeiro')];

void main() {
  testWidgets('GiroTextField: validate mostra o erro e some quando o texto vale', (tester) async {
    await tester.pumpWidget(_form([const GiroTextField(label: 'Nome', validator: _obrigatorio)]));

    expect(_formKey.currentState!.validate(), isFalse);
    await tester.pump();
    expect(find.text('Preencha o nome.'), findsOneWidget);

    await tester.enterText(find.byType(EditableText), 'Ana');
    expect(_formKey.currentState!.validate(), isTrue);
    await tester.pump();
    expect(find.text('Preencha o nome.'), findsNothing);
  });

  testWidgets('GiroTextField: errorText do app tem a preferência sobre o validator', (tester) async {
    await tester.pumpWidget(
      _form([const GiroTextField(label: 'Nome', errorText: 'Nome já usado.', validator: _obrigatorio)]),
    );

    _formKey.currentState!.validate();
    await tester.pump();
    expect(find.text('Nome já usado.'), findsOneWidget);
    expect(find.text('Preencha o nome.'), findsNothing);
  });

  testWidgets('GiroTextField: save entrega o texto e reset volta ao inicial sem erro', (tester) async {
    final controller = TextEditingController(text: 'Inicial');
    addTearDown(controller.dispose);
    String? salvo;
    await tester.pumpWidget(
      _form([
        GiroTextField(label: 'Nome', controller: controller, validator: _obrigatorio, onSaved: (v) => salvo = v),
      ], mode: AutovalidateMode.onUserInteraction),
    );

    await tester.enterText(find.byType(EditableText), '');
    await tester.pump();
    expect(find.text('Preencha o nome.'), findsOneWidget);

    await tester.enterText(find.byType(EditableText), 'Bia');
    _formKey.currentState!.save();
    expect(salvo, 'Bia');

    await tester.enterText(find.byType(EditableText), '');
    await tester.pump();
    _formKey.currentState!.reset();
    await tester.pump();
    expect(controller.text, 'Inicial');
    expect(find.text('Preencha o nome.'), findsNothing);
  });

  testWidgets('GiroTextArea: validate, save e reset', (tester) async {
    String? salvo;
    await tester.pumpWidget(
      _form([
        GiroTextArea(
          label: 'Observações',
          validator: (texto) => (texto ?? '').length < 5 ? 'Escreva ao menos 5 letras.' : null,
          onSaved: (v) => salvo = v,
        ),
      ]),
    );

    expect(_formKey.currentState!.validate(), isFalse);
    await tester.pump();
    expect(find.text('Escreva ao menos 5 letras.'), findsOneWidget);

    await tester.enterText(find.byType(EditableText), 'Entregar de manhã');
    expect(_formKey.currentState!.validate(), isTrue);
    _formKey.currentState!.save();
    expect(salvo, 'Entregar de manhã');

    _formKey.currentState!.reset();
    await tester.pump();
    expect(find.text('Entregar de manhã'), findsNothing);
  });

  testWidgets('GiroSelect: validate recebe as escolhas, save entrega e reset volta', (tester) async {
    List<String>? salvo;
    List<String>? avisado;
    await tester.pumpWidget(
      _form([
        GiroSelect<String>(
          label: 'Estado',
          hintText: 'Selecione',
          items: _items,
          validator: (escolhas) => (escolhas ?? []).isEmpty ? 'Escolha um estado.' : null,
          onSaved: (v) => salvo = v,
          onSelected: (v) => avisado = v,
        ),
      ]),
    );

    expect(_formKey.currentState!.validate(), isFalse);
    await tester.pump();
    expect(find.text('Escolha um estado.'), findsOneWidget);

    await tester.tap(find.text('Selecione'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Rio de Janeiro'));
    await tester.pumpAndSettle();

    expect(_formKey.currentState!.validate(), isTrue);
    await tester.pump();
    expect(find.text('Escolha um estado.'), findsNothing);
    _formKey.currentState!.save();
    expect(salvo, ['rj']);

    _formKey.currentState!.reset();
    await tester.pump();
    expect(find.text('Rio de Janeiro'), findsNothing);
    expect(avisado, isEmpty);
  });
}
