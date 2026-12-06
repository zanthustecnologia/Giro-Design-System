import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:url_launcher/url_launcher.dart';

import '../generated/catalog.g.dart';
import 'usage_story.dart';

/// Página que o Widgetbook mostra ao abrir, antes de escolher uma story.
class GiroHomePage extends StatelessWidget {
  const GiroHomePage({super.key});

  static const _guide = [
    ('Playground', 'Um knob para cada parâmetro, com o nome que vai no código.'),
    ('Uso', 'Para que serve o componente, o código de exemplo e o link para o Hub.'),
    ('Variações', 'Variantes, tamanhos e estados lado a lado.'),
    ('Addons', 'Troque o tema (Giro claro e escuro, marca de exemplo), o aparelho e a escala do texto. Em Semantics, veja o que o leitor de tela anuncia.'),
  ];

  @override
  Widget build(BuildContext context) {
    // A página inicial fica fora dos addons: aplica o tema do Giro aqui.
    return Theme(
      data: applyGiroTheme(ThemeData.light()),
      child: Builder(
        builder: (context) {
          final colors = GiroColorScheme.of(context);
          final text = Theme.of(context).textTheme;

          return Material(
            color: colors.backgroundDefault,
            child: Align(
              alignment: Alignment.topCenter,
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(GiroTokens.spaceContainerXl),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 760),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'flutter_giro $giroVersion',
                        style: text.labelLarge?.copyWith(color: colors.textBrand),
                      ),
                      const SizedBox(height: GiroTokens.spaceStackXs),
                      Text('Giro no Flutter', style: text.headlineMedium?.copyWith(color: colors.textPrimary)),
                      const SizedBox(height: GiroTokens.spaceStackSm),
                      Text(
                        'Os componentes do Giro Design System para apps Flutter, com os mesmos tokens do Hub. '
                        'Escolha um componente na lista ao lado.',
                        style: text.bodyLarge?.copyWith(color: colors.textSecondary),
                      ),
                      const SizedBox(height: GiroTokens.spaceStackLg),
                      const CodeBlock(code: "import 'package:flutter_giro/flutter_giro.dart';"),
                      const SizedBox(height: GiroTokens.spaceStackSm),
                      Text(
                        'Importe só o flutter_giro: ele traz o Material sem os widgets que o Giro substitui.',
                        style: text.bodyMedium?.copyWith(color: colors.textSecondary),
                      ),
                      const SizedBox(height: GiroTokens.spaceStackXl),
                      Text('Em cada componente', style: text.titleMedium?.copyWith(color: colors.textPrimary)),
                      const SizedBox(height: GiroTokens.spaceStackSm),
                      for (final (title, description) in _guide)
                        Padding(
                          padding: const EdgeInsets.only(bottom: GiroTokens.spaceStackSm),
                          child: Text.rich(
                            TextSpan(
                              children: [
                                TextSpan(
                                  text: '$title  ',
                                  style: text.labelLarge?.copyWith(color: colors.textPrimary),
                                ),
                                TextSpan(
                                  text: description,
                                  style: text.bodyMedium?.copyWith(color: colors.textSecondary),
                                ),
                              ],
                            ),
                          ),
                        ),
                      const SizedBox(height: GiroTokens.spaceStackLg),
                      Wrap(
                        spacing: GiroTokens.spaceGapSm,
                        runSpacing: GiroTokens.spaceGapSm,
                        children: [
                          GiroButton(
                            text: 'Comece aqui',
                            icon: const Icon(FluentIcons.open_20_regular),
                            iconPosition: GiroPosition.right,
                            onPressed: () => launchUrl(Uri.parse('$giroHub/comece-aqui')),
                          ),
                          GiroButton(
                            text: 'Catálogo no Hub',
                            variant: GiroButtonVariant.outlined,
                            icon: const Icon(FluentIcons.open_20_regular),
                            iconPosition: GiroPosition.right,
                            onPressed: () => launchUrl(Uri.parse('$giroHub/componentes')),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
            ),
          );
        },
      ),
    );
  }
}
