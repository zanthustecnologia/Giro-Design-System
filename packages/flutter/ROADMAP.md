# Plano do flutter_giro para a geração Aicher

O `flutter_giro` (0.5.0) é hoje um tema do Giro sobre o Material 3, com 4 componentes próprios e só os tokens legados. Este plano leva o pacote ao nível do React: tokens semânticos, tema escuro, marca do produto, acessibilidade e os mesmos componentes.

O caminho do pacote está certo: Material 3 com tema por padrão e componente próprio só quando o visual ou o comportamento são diferentes. O plano completa esse caminho.

## Como trabalhar

- **Branch:** `feat/flutter-aicher`, criada a partir da `refactor/hub-tokens-migration`, porque o passo 2 precisa dos tokens novos que só existem nela.
- **MR em rascunho** com destino `refactor/hub-tokens-migration`, para a revisão mostrar só o Flutter. Um commit por passo.
- **Merge no lançamento da geração Aicher**, junto com o MR do Hub e dos tokens.
- **Sem quebra:** o `GiroTokens` legado e a assinatura do `applyGiroTheme` continuam funcionando. O que perde uso é marcado com `@Deprecated`, não apagado.
- **Validação de cada passo:** `flutter analyze`, `flutter test` e capturas do Widgetbook nos temas claro e escuro.

## Situação hoje

| Tipo | Componentes |
| --- | --- |
| Componentes próprios do Giro (4) | GiroButton, GiroTextField, GiroSelect, GiroDialog |
| Material com estilo do Giro pelo tema (5) | Checkbox, Radio, Switch, Chip, BottomSheet |
| Material sem estilo do Giro (~30) | AppBar, Card, SnackBar, Tooltip, Tabs, Slider, Progress, FAB, NavigationBar, NavigationRail, menus, ListTile, DatePicker, TimePicker, DataTable, Avatar, Badge, Banner, Divider, Drawer, SearchBar, SegmentedButton, Stepper e outros |

Outros pontos levantados:

- Tokens: cópia de `packages/tokens/build/dart/tokens.dart`, com 71 tokens legados. Sem semânticos, sem tokens de componente, sem tema escuro, sem marca.
- O `applyGiroTheme` não define `colorScheme` nem `textTheme`: os componentes do Material sem estilo próprio usam o roxo padrão do Material 3.
- O hover do botão usa `#4F83FB` (contraste de 3,52:1 com o texto branco). No React, o hover já é o tom 600 (`#3032D6`, 8,23:1).
- A Figtree é baixada da internet em tempo de execução pelo `google_fonts`: sem rede, o app usa a fonte do sistema.
- O `pubspec.yaml` declara Flutter `>=3.0.0`, mas o código usa `WidgetState` (Flutter 3.22+) e `DialogThemeData`.
- O pacote não está no pipeline (`pnpm lint`, `pnpm test` e `pnpm build` não passam por ele).
- `flutter analyze`: 62 avisos, 11 deles de APIs depreciadas do Flutter.
- Um teste só (`test/giro_button_test.dart`).
- Código sem uso: `lib/deprecated` (18 componentes, 1.081 linhas, não exportados) e `apps/widgetbook-flutter/lib/theme/giro_theme.dart`.

## Passos

### 0. Base do pacote

Pequeno, sem mudança visual.

- Incluir os arquivos da Figtree no pacote e desligar o download em tempo de execução (`GoogleFonts.config.allowRuntimeFetching = false`).
- Subir o mínimo do Flutter no `pubspec.yaml` para a versão que o código exige. Confirmar compilando com o SDK mais antigo aceito.
- Trocar as 11 APIs depreciadas do Flutter (como `withOpacity` → `withValues`).
- Incluir `flutter analyze` e `flutter test` no pipeline do monorepo.

**Pronto quando:** o app mostra a Figtree sem rede, o pipeline roda os dois comandos e o analyzer não acusa APIs depreciadas.

### 1. Cor e tipografia do Giro no tema inteiro

Pequeno.

- Definir no `applyGiroTheme` o `colorScheme`, ligando os papéis do Material 3 aos tokens (`primary` → marca, `surface` → superfícies, `error` → alerta, `outline` → borda).
- Definir o `textTheme` com a Figtree, ligando display, heading, title, body e label aos estilos do Material (`displayLarge` a `labelSmall`).
- Parâmetro opcional para quem já define o próprio `colorScheme` manter o comportamento atual (a decidir).

**Pronto quando:** os componentes do Material aparecem com a cor e a fonte do Giro no Widgetbook, sem nenhum roxo do Material.

### 2. Tokens semânticos e de componente no Dart, tema escuro e marca

Grande. Depende dos tokens da `refactor/hub-tokens-migration`.

- Gerar pelo Style Dictionary, além da camada legada:
  - tokens core e de medida (espaço, raio, tamanho, tipografia) como constantes;
  - cores semânticas como `ThemeExtension`, uma versão clara e uma escura, a partir dos mesmos JSON do React.
- Garantir que a cópia para `packages/flutter/lib/tokens/` seja automática no build dos tokens.
- `applyGiroTheme` escolhe claro ou escuro pelo `brightness` da base e aceita a marca do produto (por exemplo `brand: GiroBrand(...)`, com a escala de 100 a 700 e o `on`), espelhando o contrato de marca do CSS.
- Migrar os componentes próprios e os temas para os tokens semânticos e de componente, em ondas: Button, TextField, Select, Dialog, Chip, Checkbox, Radio, Switch. As classes de tokens fixos (`GiroCheckboxTokens` e outras) passam a vir do build.
- Marcar o `GiroTokens` legado como depreciado.

**Pronto quando:** tema claro e escuro e marca do produto funcionam no Widgetbook, e um teste compara valores do Dart com os do CSS.

### 3. Hover com o tom 600

Vem com o passo 2: os botões passam a usar `interactive.primary.hover` (`#3032D6`), igual ao React.

### 4. Acessibilidade e testes

Médio.

- GiroTextField: ligar o rótulo ao campo para o leitor de tela, sem mudar o visual, e anunciar a mensagem de erro quando ela aparece.
- GiroSelect: anunciar o item escolhido e a seleção única.
- GiroButton: adicionar `enabled` e marcar `disable` como depreciado. Regra: cada plataforma segue a convenção da linguagem (`disabled` no React, `enabled` no Flutter) e, dentro dela, o nome é sempre o mesmo.
- Um teste de semântica para cada componente próprio.

**Pronto quando:** os testes passam e uma passada com TalkBack e VoiceOver anuncia nome, estado e erro de cada componente.

### 5. Paridade com o React

Varia por componente. Depende dos passos 1 e 2. A ordem vem do uso nos produtos (a definir com o time).

**Nomes:** o nome oficial é o do Figma e do React. No Flutter, o componente do Giro leva o prefixo `Giro` (`Toast` → `GiroToast`, usando o `SnackBar` por baixo). Os widgets do Material não são renomeados. A situação de cada componente fica em `apps/hub/src/data/components.ts`, que alimenta a página /componentes do Hub.

- **Só tema** (já existem no Material): Toast (SnackBar), Tooltip, Card, ListItem (ListTile), Menu, Table (DataTable), DatePicker, Search (SearchBar), ToggleButton (SegmentedButton).
- **Construir:** Callout, Quantity, VerificationCode, FileUpload, Filter, Popover, VirtualKeyboard. O TextArea pode sair do TextField com várias linhas.

Cada componente entra com exemplo no Widgetbook, teste e situação atualizada no catálogo do Hub.

### 6. Limpeza

Pequeno, a qualquer momento.

- `@Deprecated` no `lib/deprecated` e no tema sem uso do Widgetbook.
- Não criar reexportações novas do Material. Registrar a regra no README: Material com tema por padrão; componente Giro só quando o comportamento ou a API diferem. Depreciar o `export 'package:flutter/material.dart'` mais adiante.
- Reduzir os avisos do analyzer.
- Reescrever o README (ainda fala em "Zanthus Flutter Components" e "Material 3 puro").

## Ordem

```text
0 (base) ──► 1 (tema) ──► 5 (paridade, grupo "só tema")
             2 (tokens, escuro, marca) ──► 3 (hover 600) ──► 5
4 (acessibilidade) e 6 (limpeza): independentes
```

## No Hub, quando os passos saírem

- Comece aqui: tirar a nota "Flutter ainda sem tema escuro e marca" depois do passo 2.
- Acessibilidade: tirar o `Semantics` do exemplo de Flutter (o GiroButton já usa o `text` como nome acessível).
- Catálogo de componentes: atualizar a situação do Flutter.

## Decisões pendentes

1. Passo 1: parâmetro opcional para manter o `colorScheme` do produto.
2. Passo 2: forma de passar a marca (`applyGiroTheme(base, brand: ...)`).
3. Passo 5: ordem dos componentes, pelo uso nos produtos.
