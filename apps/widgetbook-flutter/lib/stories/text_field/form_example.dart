import 'package:flutter_giro/flutter_giro.dart';

const _estados = [
  GiroSelectItem(value: 'SP', label: 'São Paulo'),
  GiroSelectItem(value: 'RJ', label: 'Rio de Janeiro'),
  GiroSelectItem(value: 'MG', label: 'Minas Gerais'),
];

/// Os campos do Giro num Form: Salvar valida e mostra o erro abaixo de cada campo, Limpar volta
/// ao início. Depois do primeiro erro, cada campo se valida enquanto o usuário mexe.
class FormExample extends StatefulWidget {
  const FormExample({super.key});

  @override
  State<FormExample> createState() => _FormExampleState();
}

class _FormExampleState extends State<FormExample> {
  final _formKey = GlobalKey<FormState>();
  final _values = <String, String>{};
  String? _saved;

  void _save() {
    final form = _formKey.currentState!;
    if (!form.validate()) {
      setState(() => _saved = null);
      return;
    }
    _values.clear();
    form.save();
    setState(
      () => _saved = _values.entries.where((e) => e.value.isNotEmpty).map((e) => '${e.key}: ${e.value}').join(' · '),
    );
  }

  void _clear() {
    _formKey.currentState!.reset();
    setState(() => _saved = null);
  }

  @override
  Widget build(BuildContext context) {
    final colors = GiroColorScheme.of(context);

    return SingleChildScrollView(
      padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 400),
        child: Form(
          key: _formKey,
          autovalidateMode: AutovalidateMode.onUserInteraction,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              GiroTextField(
                label: 'Nome',
                hintText: 'Nome do cliente',
                required: true,
                validator: (nome) => (nome ?? '').trim().isEmpty ? 'Preencha o nome.' : null,
                onSaved: (nome) => _values['Nome'] = nome ?? '',
              ),
              const SizedBox(height: GiroTokens.spaceStackMd),
              GiroTextField(
                label: 'E-mail',
                hintText: 'voce@empresa.com',
                keyboardType: TextInputType.emailAddress,
                validator: (email) {
                  final text = (email ?? '').trim();
                  return text.isEmpty || text.contains('@') ? null : 'Use um e-mail com @.';
                },
                onSaved: (email) => _values['E-mail'] = email ?? '',
              ),
              const SizedBox(height: GiroTokens.spaceStackMd),
              GiroSelect<String>(
                label: 'Estado',
                hintText: 'Selecione',
                required: true,
                items: _estados,
                validator: (escolha) => (escolha ?? []).isEmpty ? 'Escolha o estado.' : null,
                onSaved: (escolha) => _values['Estado'] = (escolha ?? []).join(),
              ),
              const SizedBox(height: GiroTokens.spaceStackMd),
              GiroTextArea(
                label: 'Observações',
                hintText: 'Escreva aqui',
                maxLength: 120,
                showCounter: true,
                onSaved: (obs) => _values['Observações'] = obs ?? '',
              ),
              const SizedBox(height: GiroTokens.spaceStackLg),
              Wrap(
                spacing: GiroTokens.spaceGapSm,
                runSpacing: GiroTokens.spaceGapSm,
                children: [
                  GiroButton(text: 'Salvar', onPressed: _save),
                  GiroButton(text: 'Limpar', variant: GiroButtonVariant.outlined, onPressed: _clear),
                ],
              ),
              if (_saved != null) ...[
                const SizedBox(height: GiroTokens.spaceStackMd),
                Text(_saved!, style: TextStyle(color: colors.textSecondary)),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
