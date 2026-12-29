import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

const _icons = <String, IconData?>{
  'do tipo': null,
  'mail': FluentIcons.mail_20_regular,
  'delete': FluentIcons.delete_20_regular,
  'cart': FluentIcons.cart_20_regular,
};

/// O caso de uso com o próprio ScaffoldMessenger e Scaffold: o Toast aparece dentro do
/// aparelho e no tema escolhido. Sem eles, sai no rodapé do Widgetbook, com o tema da ferramenta.
Widget _withSnackBar(String label, GiroToast Function() snackBar) {
  return ScaffoldMessenger(
    child: Scaffold(
      body: Builder(
        builder: (context) => Center(
          child: GiroButton.filled(
            text: label,
            onPressed: () => ScaffoldMessenger.of(context).showSnackBar(snackBar()),
          ),
        ),
      ),
    ),
  );
}

/// Cada tipo de Toast, e um com ícone próprio.
final _variations = [
  ('info', GiroToast(title: 'Sincronizando os pedidos')),
  ('success', GiroToast(title: 'Pedido salvo', type: GiroToastType.success)),
  ('alert', GiroToast(title: 'Não foi possível salvar', type: GiroToastType.alert)),
  (
    'Ícone próprio',
    GiroToast(title: 'Item adicionado ao carrinho', type: GiroToastType.success, icon: FluentIcons.cart_20_regular),
  ),
];

WidgetbookComponent snackbarStory() {
  return WidgetbookComponent(
    name: 'Toast',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final title = context.knobs.string(
            label: 'title',
            description: 'O texto do aviso.',
            initialValue: 'Pedido salvo',
          );
          final type = context.knobs.object.dropdown<GiroToastType>(
            label: 'type',
            description: 'info, success ou alert: escolhe o ícone e a cor dele.',
            options: GiroToastType.values,
            initialOption: GiroToastType.success,
            labelBuilder: (value) => value.name,
          );
          final icon = context.knobs.object.dropdown<String>(
            label: 'icon',
            description: 'Troca o ícone do tipo por outro ícone Fluent. "do tipo" mantém o padrão.',
            options: _icons.keys.toList(),
          );
          final automaticClose = context.knobs.boolean(
            label: 'automaticClose',
            description: 'Fecha sozinho depois da duração. Desligado, fica até a pessoa fechar.',
            initialValue: true,
          );
          final seconds = context.knobs.int.slider(
            label: 'duration',
            description: 'Tempo até fechar sozinho, em segundos. O padrão é 5.',
            initialValue: 5,
            min: 1,
            max: 15,
          );

          return _withSnackBar(
            'Mostrar Toast',
            () => GiroToast(
              title: title,
              type: type,
              icon: _icons[icon],
              automaticClose: automaticClose,
              duration: Duration(seconds: seconds),
            ),
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          return ScaffoldMessenger(
            child: Scaffold(
              body: SingleChildScrollView(
                padding: const EdgeInsets.all(GiroTokens.spaceInsetLg),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    for (final (caption, toast) in _variations) ...[
                      Text(caption, style: Theme.of(context).textTheme.labelMedium),
                      const SizedBox(height: GiroTokens.spaceStackXs),
                      // Parado na tela, sem a animação de entrada do ScaffoldMessenger.
                      toast.withAnimation(const AlwaysStoppedAnimation(1)),
                      const SizedBox(height: GiroTokens.spaceStackLg),
                    ],
                  ],
                ),
              ),
            ),
          );
        },
      ),
    ],
  );
}
