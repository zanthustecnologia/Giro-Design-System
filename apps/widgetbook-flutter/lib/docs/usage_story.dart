import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:widgetbook/widgetbook.dart';

import '../generated/catalog.g.dart';

/// Põe a story "Uso" logo depois do Playground de cada componente que tem doc gerada.
WidgetbookComponent withUsage(WidgetbookComponent component) {
  final doc = giroDocs[component.name];
  if (doc == null) {
    return component;
  }
  return WidgetbookComponent(
    name: component.name,
    useCases: [
      component.useCases.first,
      WidgetbookUseCase(
        name: 'Uso',
        builder: (context) => UsageView(name: component.name, doc: doc),
      ),
      ...component.useCases.skip(1),
    ],
  );
}

/// Endereço do Hub publicado. Só vale com o Widgetbook rodando fora do Hub (`flutter run`).
const giroHub = 'https://giro.zanthusonline.com.br';

/// Uma página do Hub. Publicado no Hub (em `/widgetbook/`), o link é do mesmo endereço: a cópia de
/// homologação abre o Hub de homologação. Fora dele (rodando local), vai para o Hub publicado.
Uri hubUri(String path) {
  final base = kIsWeb && Uri.base.path.startsWith('/widgetbook/') ? Uri.base : Uri.parse(giroHub);
  return base.resolve(path);
}

/// Link do componente no catálogo do Hub.
Uri hubLink(String name) => hubUri('/componentes#${name.toLowerCase()}');

/// Para que serve o componente, o código de uso (do README) e o link para o Hub.
class UsageView extends StatelessWidget {
  const UsageView({required this.name, required this.doc, super.key});

  final String name;
  final GiroDoc doc;

  @override
  Widget build(BuildContext context) {
    final colors = GiroColorScheme.of(context);
    final text = Theme.of(context).textTheme;

    return Align(
      alignment: Alignment.topCenter,
      child: SingleChildScrollView(
        padding: const EdgeInsets.all(GiroTokens.spaceContainerMd),
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 760),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(doc.widget, style: text.headlineSmall?.copyWith(color: colors.textPrimary)),
              const SizedBox(height: GiroTokens.spaceStackXs),
              Text(doc.summary, style: text.bodyLarge?.copyWith(color: colors.textSecondary)),
              const SizedBox(height: GiroTokens.spaceStackLg),
              CodeBlock(code: doc.example),
              const SizedBox(height: GiroTokens.spaceStackLg),
              Text(
                'Props, tokens e regras de uso estão no Hub.',
                style: text.bodyMedium?.copyWith(color: colors.textSecondary),
              ),
              const SizedBox(height: GiroTokens.spaceStackSm),
              GiroButton(
                text: 'Ver no Hub',
                variant: GiroButtonVariant.outlined,
                icon: const Icon(FluentIcons.open_20_regular),
                iconPosition: GiroPosition.right,
                onPressed: () => launchUrl(hubLink(name)),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Código em fonte monoespaçada, com o botão de copiar.
class CodeBlock extends StatefulWidget {
  const CodeBlock({required this.code, super.key});

  final String code;

  @override
  State<CodeBlock> createState() => _CodeBlockState();
}

class _CodeBlockState extends State<CodeBlock> {
  bool _copied = false;

  Future<void> _copy() async {
    await Clipboard.setData(ClipboardData(text: widget.code));
    if (!mounted) {
      return;
    }
    setState(() => _copied = true);
    await Future<void>.delayed(const Duration(seconds: 2));
    if (mounted) {
      setState(() => _copied = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = GiroColorScheme.of(context);

    return DecoratedBox(
      decoration: BoxDecoration(
        color: colors.backgroundSubtle,
        border: Border.all(color: colors.borderSubtle),
        borderRadius: BorderRadius.circular(GiroTokens.radiusSm),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(
              GiroTokens.spaceInsetMd,
              GiroTokens.spaceInset2xs,
              GiroTokens.spaceInset2xs,
              0,
            ),
            child: Row(
              children: [
                Text(
                  'Dart',
                  style: Theme.of(context).textTheme.labelMedium?.copyWith(color: colors.textSecondary),
                ),
                const Spacer(),
                GiroButton(
                  text: _copied ? 'Copiado' : 'Copiar',
                  variant: GiroButtonVariant.text,
                  size: GiroSize.sm,
                  icon: Icon(_copied ? FluentIcons.checkmark_20_regular : FluentIcons.copy_20_regular),
                  onPressed: _copy,
                ),
              ],
            ),
          ),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.fromLTRB(
              GiroTokens.spaceInsetMd,
              0,
              GiroTokens.spaceInsetMd,
              GiroTokens.spaceInsetMd,
            ),
            child: SelectableText(
              widget.code,
              style: TextStyle(
                fontFamily: 'monospace',
                fontFamilyFallback: const ['Consolas', 'Menlo', 'Courier New'],
                fontSize: GiroTokens.fontSizeBodySm,
                height: 1.5,
                color: colors.textPrimary,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
