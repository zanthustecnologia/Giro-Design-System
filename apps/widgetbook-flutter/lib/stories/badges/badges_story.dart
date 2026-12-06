import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent badgesStory() {
  return WidgetbookComponent(
    name: 'Badge',
    useCases: [
      WidgetbookUseCase(
        name: 'Playground',
        builder: (context) {
          final label = context.knobs.string(
            label: 'label',
            description: 'Número ou texto curto do badge. Vazio, vira um ponto sem número.',
            initialValue: '3',
          );
          final brand = context.knobs.boolean(
            label: 'backgroundColor',
            description: 'Usa a cor da marca (GiroBadgeSpec backgroundBrand e colorBrand) no lugar do padrão.',
          );
          final withChild = context.knobs.boolean(
            label: 'child',
            description: 'Elemento sob o badge, como um ícone. Sem child, o badge aparece sozinho.',
            initialValue: true,
          );

          final spec = GiroBadgeSpec.of(context);
          return Badge(
            label: label.isEmpty ? null : Text(label),
            backgroundColor: brand ? spec.backgroundBrand : null,
            textColor: brand ? spec.colorBrand : null,
            child: withChild ? const Icon(FluentIcons.alert_24_regular, size: GiroTokens.sizeIconLg) : null,
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Variações',
        builder: (context) {
          final spec = GiroBadgeSpec.of(context);
          return Wrap(
            spacing: GiroTokens.spaceGapXl,
            runSpacing: GiroTokens.spaceGapXl,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              const Badge(label: Text('3'), child: Icon(FluentIcons.alert_24_regular, size: GiroTokens.sizeIconLg)),
              const Badge(label: Text('99+'), child: Icon(FluentIcons.mail_24_regular, size: GiroTokens.sizeIconLg)),
              const Badge(child: Icon(FluentIcons.alert_24_regular, size: GiroTokens.sizeIconLg)),
              Badge(
                label: const Text('2'),
                backgroundColor: spec.backgroundBrand,
                textColor: spec.colorBrand,
                child: const Icon(FluentIcons.filter_24_regular, size: GiroTokens.sizeIconLg),
              ),
              const Badge(label: Text('5')),
            ],
          );
        },
      ),
      WidgetbookUseCase(
        name: 'Sobre botão só com ícone',
        builder: (context) {
          return Badge(
            label: const Text('99+'),
            child: GiroButton(
              text: 'Mensagens',
              icon: const Icon(FluentIcons.mail_20_regular),
              iconOnly: true,
              variant: GiroButtonVariant.text,
              onPressed: () {},
            ),
          );
        },
      ),
    ],
  );
}
