# flutter_giro

O Giro Design System para Flutter. Os tokens são um só (`@giro-ds/tokens`) e o design system é um só: um tema que leva o Giro aos widgets do Material 3 e os componentes do Giro que o Material não tem.

- **Tema:** o `applyGiroTheme` aplica cores, tipografia (Figtree), raios e medidas do Giro aos widgets do Material, no claro e no escuro.
- **Marca:** a marca do produto entra pelo contrato de marca do Giro. O contraste é conferido.
- **Componentes:** `GiroButton`, `GiroTextField`, `GiroSelect` e `GiroDialog`, onde a API do Material não expressa a regra do Giro.
- **Tokens:** gerados dos JSON do `@giro-ds/tokens`, com o mesmo nome.
- **Ícones:** os Fluent (`fluentui_system_icons`), os ícones do Giro.

Documentação, situação de cada componente e exemplos: [giro.zanthusonline.com.br](https://giro.zanthusonline.com.br/comece-aqui) e o [Widgetbook](https://giro.zanthusonline.com.br/widgetbook/).

## Instalação

Precisa do Flutter 3.29 e do Dart 3.7.

```bash
flutter pub add flutter_giro
```

## Tema

```dart
import 'package:flutter_giro/flutter_giro.dart';

void main() {
  runApp(
    MaterialApp(
      theme: applyGiroTheme(ThemeData.light()),
      darkTheme: applyGiroTheme(ThemeData.dark()),
      home: const Inicio(),
    ),
  );
}
```

Importe só o `flutter_giro`: ele reexporta o Material sem os widgets que o Giro substitui ou não usa (`IconButton`, `TextField`, `PopupMenuButton`, `FloatingActionButton`…). No lugar deles, use o componente do Giro.

Com o tema, os widgets do Material saem com o visual do Giro: botões, campos, chips, menus, diálogos, seletores de data e hora, switch, checkbox e radio. Detalhes do tema (tipografia, densidade, ícones) em [`lib/src/theme/README.md`](lib/src/theme/README.md).

## Marca

Sem `brand`, sai a marca Giro. A do produto vem do [Playground de temas](https://giro.zanthusonline.com.br/temas), que exporta um `giro_brand.dart` pronto:

```dart
MaterialApp(
  theme: applyGiroTheme(ThemeData.light(), brand: minhaMarca),
  darkTheme: applyGiroTheme(ThemeData.dark(), brand: minhaMarca),
)
```

A fonte da marca precisa estar no `pubspec.yaml` do app; a Figtree já vem no pacote. Em debug, o tema avisa no console os pares de cor da marca abaixo do contraste mínimo.

## Componentes

Use o componente do Giro quando ele existir e o widget do Material nos demais casos.

```dart
GiroButton.filled(
  text: 'Salvar',
  onPressed: () {},
)

GiroTextField(
  label: 'E-mail',
  helperText: 'Usado para entrar.',
  required: true,
)
```

| Componente | Documentação |
| --- | --- |
| `GiroButton` | [`lib/src/components/buttons/giro_button.dart`](lib/src/components/buttons/giro_button.dart) |
| `GiroTextField` | [`lib/src/components/text_field/README.md`](lib/src/components/text_field/README.md) |
| `GiroSelect` | [`lib/src/components/select/README.md`](lib/src/components/select/README.md) |
| `GiroDialog` | [`lib/src/components/dialogs/README.md`](lib/src/components/dialogs/README.md) |

Os widgets do Material que recebem tema do Giro também têm README em `lib/src/components` (checkbox, chips, date picker, menu, radio, switch). A situação de cada componente do Giro no Flutter está em [Componentes](https://giro.zanthusonline.com.br/componentes).

## Tokens

Os tokens têm o mesmo nome do CSS, em camelCase. Cores seguem o tema e a marca, por isso vêm do `context`:

```dart
// Cor (segue claro, escuro e marca)
GiroColorScheme.of(context).textSecondary   // --color-text-secondary

// Medida
GiroTokens.spaceInsetMd                     // --space-inset-md
GiroTokens.radiusSm                         // --radius-sm

// Token de componente
GiroButtonSpec.of(context).filledBackgroundDefault
```

As páginas de Fundamentos do Hub mostram o nome no Flutter de cada token. Para mudar um valor, mude o JSON em `packages/tokens/src` e rode `pnpm --filter @giro-ds/tokens build`: o Dart é gerado junto com o CSS.

## Desenvolvimento

```bash
flutter test
flutter analyze
```

Os exemplos ficam em `apps/widgetbook-flutter`. O plano do pacote está em [`ROADMAP.md`](ROADMAP.md).

## Licença

© Zanthus. Todos os direitos reservados. Veja o arquivo [LICENSE](LICENSE).
