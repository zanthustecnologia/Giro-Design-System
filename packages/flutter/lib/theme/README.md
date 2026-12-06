# Tema

`applyGiroTheme` (em `giro_theme.dart`) aplica o Giro no `ThemeData` do app: os papéis de cor (`GiroColorScheme`), o `colorScheme` do Material tirado deles, a tipografia na fonte da marca e os temas dos componentes.

## Tipografia

Os componentes do Material escolhem o papel de texto pelo tamanho que o Material 3 dá a ele: o título do AppBar é `titleLarge` (22), o cabeçalho do seletor de data é `headlineLarge` (32) e o texto dos botões é `labelLarge` (14). A escala do Giro vai até 96. Se cada papel recebesse o passo de mesmo nome (`displayLarge` = display lg, 96), tudo ficaria um passo maior, e textos como o cabeçalho do seletor de data quebrariam a linha.

Por isso cada papel recebe o passo do Giro de tamanho mais próximo:

| Papel do Material | Material 3 | Passo do Giro | Tamanho |
| --- | --- | --- | --- |
| `displayLarge` | 57 | display sm | 48 |
| `displayMedium` | 45 | heading lg | 40 |
| `displaySmall` | 36 | heading md | 32 |
| `headlineLarge` | 32 | heading md | 32 |
| `headlineMedium` | 28 | heading sm | 28 |
| `headlineSmall` | 24 | title lg | 24 |
| `titleLarge` | 22 | title md | 20 |
| `titleMedium` | 16 | label lg | 16 |
| `titleSmall` | 14 | label md | 14 |
| `bodyLarge` | 16 | body md | 16 |
| `bodyMedium` | 14 | body sm | 14 |
| `bodySmall` | 12 | label sm, no peso do corpo | 12 |
| `labelLarge` | 14 | label md | 14 |
| `labelMedium` | 12 | label sm | 12 |
| `labelSmall` | 11 | label sm | 12 |

O peso, a altura da linha e o espaçamento são os do passo do Giro. Um teste (`test/giro_theme_test.dart`) confere que nenhum papel se afasta mais de 20% do tamanho do Material 3.

Para o texto do app, use o papel do Material pelo tamanho que você quer (o corpo padrão do Giro, 16, é `bodyLarge`) ou os tokens direto: `GiroTokens.fontSizeHeadingLg`, `GiroTokens.fontWeightHeading`.

## Fonte

A Figtree vem no pacote, e o tema a usa como `TextStyle(fontFamily: 'Figtree', package: 'flutter_giro')`. Uma marca com outra fonte declara a dela no `pubspec.yaml` do app.

Nos componentes, a família vem de `giroFont(context)` (em `lib/src/giro_font.dart`), que guarda o pacote à parte. Copiar o `fontFamily` do tema não funciona: ele já vem como `packages/flutter_giro/Figtree`, o `Text` soma de novo o pacote do estilo padrão, e a fonte cai na do sistema.

## Densidade

No web e no desktop, o `ThemeData` do Material usa a densidade compacta, que tira 8 px da altura dos botões, chips, itens de lista e botões de ícone. O React não tem densidade, então o `applyGiroTheme` fixa a densidade padrão: o Giro tem o tamanho dos tokens em qualquer plataforma.

Os estilos que também valem sem o `applyGiroTheme` fixam a densidade por conta própria: botões e menus usam a padrão (o botão tem `GiroButtonSpec.lgHeight` ou `smHeight`). Checkbox e radio usam a compacta, que dá a área de toque de `wrapperSize` (40 px), a mesma do React.

## Ícones

Os ícones do Giro são os Fluent (`FluentIcons`, do pacote `fluentui_system_icons`), como no React. Vários widgets do Material trazem um ícone do Material (Google) por padrão.

O `applyGiroTheme` troca os que o tema alcança:

| Widget | Ícone |
| --- | --- |
| `BackButton` e voltar do `AppBar` | `FluentIcons.arrow_left_24_regular` |
| `CloseButton` | `FluentIcons.dismiss_24_regular` |
| `DrawerButton` e `EndDrawerButton` | `FluentIcons.navigation_24_regular` |
| `SegmentedButton`, segmento escolhido | `FluentIcons.checkmark_24_regular` |
| `SubmenuButton`, seta do submenu | `FluentIcons.chevron_right_16_regular` |

Nos outros, o ícone é parâmetro do widget e precisa ser passado no app:

| Widget | Parâmetro | Ícone Fluent |
| --- | --- | --- |
| `Chip`, `InputChip` | `deleteIcon` | `dismiss_circle_16_regular` (o do Chips do React) |
| `PopupMenuButton` | `icon` | `more_vertical_24_regular` |
| `DropdownButton`, `DropdownButtonFormField` | `icon` | `chevron_down_16_regular` |
| `DropdownMenu` | `trailingIcon` e `selectedTrailingIcon` | `chevron_down_16_regular` e `chevron_up_16_regular` |
| `showDatePicker` | `switchToInputEntryModeIcon` e `switchToCalendarEntryModeIcon` | `edit_24_regular` e `calendar_24_regular` |
| `showTimePicker` | `switchToInputEntryModeIcon` e `switchToTimerEntryModeIcon` | `keyboard_24_regular` e `clock_24_regular` |

As setas de mês e a seta do ano dentro do seletor de data são fixas no Material: não há parâmetro nem tema para trocá-las. Os componentes do Giro (`GiroSelect`, `GiroTextField`) já usam os Fluent. No código do pacote, um teste (`test/no_loose_values_test.dart`) barra o uso de `Icons.` do Material.
