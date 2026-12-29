import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:widgetbook/widgetbook.dart';

import 'usage_story.dart';

/// Topo da lista de componentes: volta para a página inicial do Widgetbook ou para o Hub.
/// Fica no painel do Widgetbook, que é escuro, fora dos addons: usa o tema escuro do Giro.
class GiroNavHeader extends StatelessWidget {
  const GiroNavHeader({super.key});

  /// Abre a página inicial: a rota sem `path`, pelo mesmo caminho que a barra de endereço usa.
  /// Os knobs da story saem antes, para o painel ao lado não ficar com eles.
  static void goHome(BuildContext context) {
    final provider = Router.maybeOf(context)?.routeInformationProvider;
    if (provider is PlatformRouteInformationProvider) {
      WidgetbookState.of(context).knobs.clear();
      provider.didPushRouteInformation(RouteInformation(uri: Uri(path: '/')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Theme(
      data: applyGiroTheme(ThemeData.dark()),
      child: Builder(
        builder: (context) => Wrap(
          spacing: GiroTokens.spaceGapSm,
          runSpacing: GiroTokens.spaceGapSm,
          children: [
            GiroButton(
              text: 'Início',
              size: GiroSize.sm,
              variant: GiroButtonVariant.text,
              icon: const Icon(FluentIcons.home_20_regular),
              onPressed: () => goHome(context),
            ),
            GiroButton(
              text: 'Voltar ao Hub',
              size: GiroSize.sm,
              variant: GiroButtonVariant.text,
              icon: const Icon(FluentIcons.arrow_left_20_regular),
              // Na mesma aba: quem chega ao Widgetbook vem do Hub.
              onPressed: () => launchUrl(hubUri('/'), webOnlyWindowName: '_self'),
            ),
          ],
        ),
      ),
    );
  }
}
