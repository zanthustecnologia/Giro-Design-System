import 'package:flutter_giro/flutter_giro.dart';
import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:widgetbook/widgetbook.dart';

import 'form_example.dart';

/// Os tipos de campo e o teclado de cada um. A senha é o `obscureText`.
const _keyboards = <String, TextInputType>{
  'text': TextInputType.text,
  'email': TextInputType.emailAddress,
  'number': TextInputType.number,
  'tel': TextInputType.phone,
  'url': TextInputType.url,
};

const _icons = <String, IconData?>{
  'nenhum': null,
  'mail': FluentIcons.mail_16_regular,
  'search': FluentIcons.search_16_regular,
  'calendar': FluentIcons.calendar_16_regular,
};

Widget _wrap(Widget child) => SingleChildScrollView(
      padding: const EdgeInsets.all(24),
      child: SizedBox(width: 400, child: child),
    );

WidgetbookComponent textFieldStory() {
  return WidgetbookComponent(
    name: 'TextField',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final label = context.knobs.stringOrNull(
            label: 'label',
            description: 'Rótulo acima do campo.',
            initialValue: 'E-mail',
          );
          final hintText = context.knobs.stringOrNull(
            label: 'hintText',
            description: 'Texto de exemplo com o campo vazio.',
            initialValue: 'exemplo@giro.com',
          );
          final helperText = context.knobs.stringOrNull(
            label: 'helperText',
            description: 'Ajuda abaixo do campo.',
            initialValue: 'Para enviar o recibo.',
          );
          final errorText = context.knobs.stringOrNull(
            label: 'errorText',
            description: 'Mensagem de erro; põe o campo em erro.',
            initialValue: null,
          );
          final keyboard = context.knobs.object.dropdown<String>(
            label: 'keyboardType',
            description: 'O teclado que abre no celular: texto, e-mail, número, telefone ou endereço.',
            options: _keyboards.keys.toList(),
            initialOption: 'email',
          );
          final obscureText = context.knobs.boolean(
            label: 'obscureText',
            description: 'Esconde o que é digitado, para senhas.',
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'suffixIcon',
            description: 'Ícone à direita. Com texto no campo, dá lugar ao botão de limpar.',
            options: _icons.keys.toList(),
            initialOption: 'mail',
          );
          final required = context.knobs.boolean(
            label: 'required',
            description: 'Asterisco no rótulo; o campo se anuncia obrigatório.',
          );
          final enabled = context.knobs.boolean(
            label: 'enabled',
            description: 'Desabilitado, o campo não recebe texto.',
            initialValue: true,
          );

          final iconData = _icons[icon];
          return _wrap(
            GiroTextField(
              label: label,
              hintText: hintText,
              helperText: helperText,
              errorText: errorText,
              keyboardType: _keyboards[keyboard],
              obscureText: obscureText,
              suffixIcon: iconData == null ? null : Icon(iconData),
              required: required,
              enabled: enabled,
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) => _wrap(
          const Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              GiroTextField(label: 'Padrão', hintText: 'Digite aqui', helperText: 'Texto de ajuda.'),
              SizedBox(height: 16),
              GiroTextField(label: 'Obrigatório', hintText: 'Digite aqui', required: true),
              SizedBox(height: 16),
              GiroTextField(label: 'Com erro', hintText: 'Digite aqui', errorText: 'Mensagem de erro.'),
              SizedBox(height: 16),
              GiroTextField(label: 'Desabilitado', hintText: 'Digite aqui', enabled: false),
              SizedBox(height: 16),
              GiroTextField(
                label: 'Com ícone',
                hintText: 'exemplo@giro.com',
                suffixIcon: Icon(FluentIcons.mail_16_regular),
              ),
            ],
          ),
        ),
      ),
      WidgetbookUseCase(
        name: 'Em formulário',
        builder: (context) => const FormExample(),
      ),
    ],
  );
}
