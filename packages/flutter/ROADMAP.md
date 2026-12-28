# Plano do flutter_giro para a geração Aicher

O `flutter_giro` é o Giro para Flutter: o tema do Giro sobre o Material 3, os tokens gerados dos mesmos JSON do React e os componentes que o Material não cobre. Ainda não tem quem o use: o pacote pode mudar de API livremente até a primeira versão consumida.

## Aonde chegar

Um Giro só, em duas plataformas. Ao final:

- **Única:** uma fonte para cada fato. Tokens, nomes, contrato da marca, situação de cada componente e versões saem do mesmo lugar para o React, o Flutter, o Hub e o MCP.
- **Independente:** cada plataforma tem os próprios arquivos e evolui no próprio ritmo. O Flutter não lê nada da web, e a web não lê nada do Flutter.
- **Integrada:** tudo o que o Giro oferece ao React também conhece o Flutter: Hub, console de IA, MCP, changelog e lançamento.
- **Limpa:** uma API pública de tokens, nenhum valor solto, nenhum código morto.
- **Funcional:** claro, escuro e marca do produto em todos os widgets.
- **Confiável:** `flutter analyze` sem nenhum aviso, `flutter test` no pipeline, testes que comparam o Dart com o CSS e testes de acessibilidade.

## Como trabalhar

- **Branch:** `feat/flutter-aicher`, criada a partir da `refactor/hub-tokens-migration`, porque os tokens novos só existem nela.
- **MR em rascunho** com destino `refactor/hub-tokens-migration`, para a revisão mostrar só o Flutter. Um commit por passo.
- **Merge no lançamento da geração Aicher**, junto com o MR do Hub e dos tokens. Nenhuma versão do `flutter_giro` sai antes do passo 4: até lá, partes do pacote ainda usam a cópia interna dos tokens antigos.
- **Sem consumidores, sem legado:** o que perde uso é apagado, não depreciado. A regra de depreciar vale para os pacotes que têm quem use (React, tokens, MCP).
- **Validação de cada passo:** `flutter analyze` sem avisos (no pacote e no Widgetbook), `flutter test`, build do Widgetbook e capturas dele nos temas claro e escuro.
- **Pipeline:** `pnpm lint` e `pnpm test` rodam o `flutter analyze` e o `flutter test` por `scripts/flutter.mjs`. Sem Flutter na máquina, o passo é pulado com aviso. **Num CI, defina `GIRO_REQUIRE_FLUTTER=1`**: sem isso, um CI sem Flutter passaria verde sem testar o pacote.

## A arquitetura

O pacote segue 4 camadas. Um lugar para valores (a camada 1), os outros para regras.

| Camada | Arquivo | Regra |
| --- | --- | --- |
| 1. Tokens | `lib/src/tokens/` | Gerada dos mesmos JSON do React (`GiroTokens`, `GiroPalette`, `GiroColorScheme`, `Giro<Componente>Spec`). Ninguém edita à mão. **Único lugar com valores.** |
| 2. Tema do componente | `<componente>_theme.dart` | Como o Material aplica o Giro: liga cada token do Spec a uma propriedade do tema do Material (`minimumSize ← lgHeight`, `hovered ← filledBackgroundHover`). Só regras, sem números nem cores. |
| 3. Tema | `giro_theme.dart` | `applyGiroTheme()` junta os temas dos componentes, com o esquema de cores claro ou escuro e a marca. Todo widget nativo herda o Giro. |
| 4. Componente próprio | `giro_<componente>.dart` | Só quando a API do Material não expressa a regra do Giro. Lê do Spec, nunca define valores. |

**O nome no Dart é o do CSS em camelCase.** `--space-inset-sm` → `GiroTokens.spaceInsetSm`; `--color-text-brand` → `GiroColorScheme.of(context).textBrand`; `--button-lg-min-width` → `GiroButtonSpec.lgMinWidth`. O que muda com tema ou marca (cor, família tipográfica) vem do tema; o resto é constante.

**Valor que falta no Giro entra no JSON dos tokens**, não no Dart: o React ganha junto e o teste contra o CSS passa a conferir. A exceção é uma adaptação só do Flutter (como a área de toque mínima do Material), que fica no tema do componente com nome e um comentário dizendo por quê.

**Material primeiro.** Componente próprio só quando a API nativa não expressa a regra (largura e ações do Dialog, variantes do Select, altura e erro do TextField). Sem componente próprio quando o nativo já basta (Checkbox, Radio, Switch) ou quando um componente único confundiria a API (os cinco Chips). A API e o comportamento nativos ficam preservados. O pacote não reexporta o Material: o app importa o `material.dart` por conta própria.

**O React é a referência.** O Figma está igual ao React: num componente que existe nos dois, o visual e as regras do Flutter seguem o React. Divergência entre o React e um token se resolve levando o token ao valor do React (e o React passa a ler o token), não mudando o React.

**Paridade com o React nas regras, não na forma.** O Flutter segue a convenção dele (`RadioGroup`, `enabled`), com as mesmas regras e os mesmos papéis de cor.

## Avaliação (dezembro de 2026)

O ponto de partida, antes dos passos. Riscado o que já foi resolvido.

### Recria lógica

- ~~Valores soltos no componente: o TextField e o Select usam cores, tamanho de fonte e espaços direto no componente (12 pontos).~~ Passo 4.
- TextField e Select copiam a mesma estrutura de campo. O rótulo, a ajuda e a decoração já são peças comuns (passo 4); falta o campo em si (passo 5).
- ~~Os `<componente>_tokens.dart` redefinem à mão o que os tokens de componente do Giro já definem, sobre as cores legadas. Por isso o hover do botão saiu com outro valor (`#4F83FB`, contraste de 3,52:1; no React, `#3032D6`, 8,23:1).~~ Passo 4.
- ~~Dois conjuntos de tokens públicos (`GiroTokens` gerado e `GiroColors`, `GiroSpacing`… à mão).~~ Passos 1 e 2.
- ~~Cada componente aplica a Figtree com `GoogleFonts.getFont`. Sem `textTheme`, um `Text` comum não sai em Figtree.~~ Passo 3.

### Gera bug

- ~~As cores são constantes claras: um tema escuro (o Widgetbook já oferece um) mistura fundo escuro com componente claro.~~ Passo 4.
- ~~O `applyGiroTheme` não define `colorScheme`: uns 30 widgets do Material saem com o roxo padrão.~~ Passo 3.
- ~~A Figtree é baixada quando o app roda.~~ Passo 0.
- ~~O `pubspec.yaml` aceita Flutter 3.0, mas o código usa APIs do Flutter 3.27.~~ Passo 0.
- ~~GiroSelect: não aceita controle de fora (limpar o formulário não limpa o campo) e não se anuncia como campo ao leitor de tela.~~ `selections` acompanha o pai, o `reset()` do `Form` limpa o campo e a moldura comum (`GiroFieldFrame`) o anuncia.
- ~~GiroTextField: rótulo e erro não chegam ao leitor de tela; a altura fixa pode cortar o texto aumentado (a confirmar).~~ A moldura comum dá nome, ajuda e erro ao leitor de tela; com o texto a 200%, a linha cabe (`test/giro_field_test.dart`).
- ~~O pacote reexporta o `material.dart` inteiro.~~ Passo 2.
- ~~Um teste só, fora do pipeline; 62 avisos no analyzer.~~ Passos 0 e 2.

## Passos

### 0. Base do pacote — feito

- A Figtree vai no pacote; o app não baixa a fonte quando roda.
- Mínimo do Flutter no `pubspec.yaml` igual ao que o código e as dependências exigem.
- APIs depreciadas do Flutter trocadas.
- `flutter analyze` e `flutter test` no pipeline do monorepo.

### 1. Tokens gerados — feito

- `packages/tokens/scripts/build-dart.mjs` gera, dos mesmos JSON do React, `GiroTokens`, `GiroPalette`, `GiroColorScheme` (`light(paleta)` e `dark(paleta)`) e `Giro<Componente>Spec`, e copia para `lib/src/tokens/`.
- As referências continuam referências: cada papel de cor aponta para a paleta, como o CSS aponta para o core. O gerador recusa o que o Dart não representaria igual (referência inexistente, componente apontando para cor core).
- `test/tokens_css_test.dart` compara cada token do Dart com o CSS gerado, no claro, no escuro e com todas as cores da marca trocadas.

### 2. Limpeza — feito

- Apagados o `GiroTokens` legado (e a saída Dart legada do `@giro-ds/tokens`), `GiroColors`, `GiroSpacing`, `GiroTypography`, `GiroShadows`, `GiroBorderRadius`, o `lib/deprecated/`, o reexport do `material.dart` e os 37 arquivos que só reexportavam widgets do Material.
- O nome `GiroTokens` passou para os tokens novos.
- A família tipográfica saiu das constantes: ela é da marca e vem do tema.
- Os componentes que ainda não passaram para os tokens gerados usam uma cópia interna e congelada dos tokens antigos (`lib/src/legacy_tokens.dart`, fora da API pública). Ela sai no passo 4.
- Os `<componente>_tokens.dart` saíram da API pública.
- Widgetbook: sem o tema que não era usado, sem APIs depreciadas (o Radio usa o `RadioGroup`), sem nenhum aviso no analyzer.
- Depois do passo 7: todo o código foi para `lib/src/`, e a API pública é só o que o `flutter_giro.dart` exporta (no Widgetbook, a regra `implementation_imports` barra import de `src/`). Saiu o `intl`, que não era usado. Decidido: os textos dos componentes ficam em português, fixos como no React.

### 3. Tema e marca — feito

- **Tema:** `applyGiroTheme(base, {brand, keepColorScheme})` registra o `GiroColorScheme` (claro ou escuro pelo `brightness` da base, sem duplicar se aplicado de novo), define o `colorScheme` do Material a partir dos papéis do Giro e o `textTheme` com os 15 estilos dos tokens (display, heading → headline, title, body, label), na fonte da marca. Com `keepColorScheme: true`, o `colorScheme` e o fundo do Scaffold ficam os do app.
- **Fonte nativa:** a Figtree é uma família do pacote (`fonts:` no `pubspec.yaml`, pesos 400 a 700) e o `google_fonts` saiu, também do Widgetbook. O mínimo agora é o que o código exige: Dart 3.7 e Flutter 3.29 (o curinga `_` e o `DialogThemeData`). Ainda não foi compilado nessa versão.
- **Contrato da marca, numa fonte só:** `packages/tokens/src/brand/contract.json` (tokens que a marca troca, papel de cada tom, pares de contraste, mínimo, versão, fonte). O build gera `build/brand/contract.json` (com os valores resolvidos), lido pelo Hub, e o `giro_brand.dart`. O `brand.ts` do Hub não repete mais nenhum valor e se comporta igual (conferido antes e depois).
- **Marca no Flutter:** `GiroBrand` e `GiroBrandDark` gerados. `giroBrandContrastIssues(brand)` faz a mesma conferência do Playground (o produto pode travar a marca num teste); em debug, `applyGiroTheme` avisa no console os pares reprovados, uma vez por marca e tema.
- **Independente da web:** o Playground de temas exporta o `giro_brand.dart` ao lado do `brand.css`, com o mesmo cabeçalho (versões e avisos de contraste). Conferido: a marca exportada compila e o Flutter reprova os mesmos pares que o Hub, com as mesmas razões.
- **Widgetbook:** temas Giro claro e escuro e uma marca de exemplo (a Roxo do Playground) nos dois.

### 4. Tema de cada componente a partir do Spec — feito

- **Temas a partir do Spec:** `button_theme.dart`, `checkbox_theme.dart`, `chips_theme.dart`, `dialog_theme.dart`, `radio_theme.dart`, `switch_theme.dart` e, para os campos, `lib/src/giro_field.dart`. O `applyGiroTheme` junta esses temas: todo widget do Material segue o tema claro ou escuro e a marca. O hover do botão é o tom 600 (`interactive.primary.hover`), como no React.
- **Os componentes do Giro usam o mesmo estilo:** o GiroButton, o GiroTextField, o GiroSelect e o GiroDialog montam o estilo pela mesma função do tema, lida do Spec do contexto. Saem com o Giro mesmo sem o `applyGiroTheme`. Os campos usam o rótulo do `GiroLabelSpec` (14 px, como no React) e marcam o erro sem mudar a altura.
- **Apagados:** os oito `<componente>_tokens.dart` e a cópia interna dos tokens antigos (`lib/src/legacy_tokens.dart`).
- **Tokens novos (no CSS e no Dart):** `--text-field-height`, `--select-height`, `--dialog-width`, `--dialog-width-compact`, `--checkbox-wrapper-size` e `--radio-wrapper-size`. O React passou a ler esses valores (antes fixos no SCSS), sem mudança visual. Tamanhos que o Material fixa (a caixa do checkbox, o trilho do switch) não viraram token: ninguém os leria.
- **Valor solto:** `test/no_loose_values_test.dart` acusa cor literal, cor do Material e número no código escrito à mão. Exceções, com o motivo: a largura em que o diálogo fica compacto e a altura máxima dele (media query e `vh` no CSS) e a constante da fórmula de contraste.
- **Testes dos temas:** `test/component_themes_test.dart` confere as cores dos Specs no claro, no escuro e com outra marca, desenha cada componente nos três temas, e confere que os componentes do Giro saem com o Giro sem o tema. Ele achou um erro antigo: com rótulo longo ou texto grande, os botões do GiroDialog estouravam a largura. Agora eles se empilham (`OverflowBar`).
- **Diferenças do Flutter, registradas:** o foco do botão é uma borda por fora, sem o afastamento do CSS; o do switch é o halo do Material.
- **Revisão visual de todos os casos do Widgetbook** (claro, escuro, marca de exemplo e os overlays): achou e corrigiu
  - a tipografia: cada papel do Material recebia o passo do Giro de mesmo nome, um passo maior (o cabeçalho do seletor de data saía com 40 px em negrito e quebrava). Agora cada papel recebe o passo de tamanho mais próximo (tabela em `lib/src/theme/README.md`), com teste;
  - a Figtree nos campos: o `giroFont` copiava a família já prefixada (`packages/flutter_giro/Figtree`), o `Text` somava o pacote de novo e a fonte caía no Roboto. Teste novo confere a família no texto desenhado;
  - a altura dos botões no web e no desktop: a densidade compacta tirava 8 px (36 em vez de 44). O estilo fixa a densidade padrão, com teste;
  - cores que o `copyWith` não tira do esquema (`canvasColor`, `cardColor`, `dividerColor`): o BottomNavigationBar saía rosado, com o fundo do Material;
  - o `ElevatedButton` (sem variante no Giro) agora usa o estilo do secundário; a terciária, que o Material usa no AM/PM do seletor de hora, é a marca (saía na secundária, verde);
  - seletores de data e hora com tema próprio, do `GiroCalendarSpec` e do `GiroDialogSpec` (`lib/src/components/date_picker/`);
  - no Widgetbook, o SnackBar saía no rodapé da ferramenta, com o tema dela: o caso de uso tem o próprio `ScaffoldMessenger`.
- **Véu dos diálogos:** `opacity.scrim` passou a 0,3 (`opacity.30`, novo na escala), o valor do React. O Dialog, o Modal e o Drawer do React leem o token (antes, 0,3 fixo no SCSS), sem mudança visual; o véu do Flutter passou de 0,48 a 0,3.
- **Menus** (`lib/src/components/menu`): `MenuAnchor`, `MenuBar`, `DropdownMenu` e `PopupMenuButton` saem com a caixa, os itens e o hover do Menu do React, pelo `GiroMenuSpec`. Ficam de fora o espaço entre os itens do `MenuAnchor`, a altura e a largura do item do `PopupMenuButton` e o `DropdownButton` antigo, que não lê o tema; o README do menu explica cada caso.
- **Lado a lado com o Storybook** (Button, TextField, Select, Checkbox, Radio, Switch, Chips, Dialog e Menu): botões batem. Corrigidos:
  - campos: o texto começava 20 px dentro da borda (o vão do rótulo flutuante somava 4 px); agora 17, como no React. Placeholder e ajuda clareiam quando o campo está desabilitado;
  - densidade: o `applyGiroTheme` fixa a padrão, porque o React não tem densidade. O chip tinha 29 px no desktop e na web; agora 33;
  - switch ligado e desabilitado: `switch.background.checkedDisabled` passou a `surface.brand.subtle`, o azul claro que o React mostra;
  - Dialog: no React, `width` é a largura do conteúdo (a caixa tem 450 px; no compacto, 362). O `GiroDialog` faz o mesmo e não usa a margem lateral do Material. Entrelinha da descrição 1,3, como no SCSS;
  - ícones: o Giro usa os Fluent. O tema troca os padrões do Material que alcança (voltar, fechar, menu lateral, seta do submenu); as histórias passaram a `FluentIcons`; o teste de valor solto barra `Icons.` do Material.
- **Ainda diferente do React:** a caixa do checkbox (18 px; no React, 22) e o radio (18; no React, 20), medidas fixas do Material. Decidido: ficam com o Checkbox e o Radio do Material, sem desenho próprio. O switch tem 52 × 32 (no React, 54 × 34).

### 5. Uma peça para todos os campos — feito

- **`GiroFieldFrame`** (`lib/src/giro_field.dart`): rótulo, campo e ajuda ou erro, com a acessibilidade do React. O rótulo dá nome ao campo (`htmlFor`), a ajuda e o erro o descrevem (`aria-describedby`), o campo se marca obrigatório e inválido (`aria-required`, `aria-invalid`), e o erro é anunciado quando aparece (`aria-live`). O rótulo e a ajuda visíveis ficam fora da árvore de acessibilidade, para não serem lidos duas vezes.
- **GiroTextField e GiroSelect** usam a moldura e não têm mais código de rótulo e mensagem. Antes, o leitor de tela lia o campo de texto só pelo placeholder, e o Select só pelo texto escolhido, sem nome nem papel.
- **GiroSelect** se anuncia como botão, com a escolha atual como valor e o estado aberto. `initialSelections` virou `selections`, que funciona como o `value` do React: inicia o campo e acompanha o pai (outra lista troca a escolha; lista vazia limpa).
- **Texto a 200%:** os campos desenham sem estourar, e a linha aumentada cabe na altura do token.
- **Testes:** `test/giro_field_test.dart`.
- **Próximos campos** (TextArea, DatePicker) usam a mesma moldura.

### 6. Acessibilidade e testes

Médio.

- GiroButton: `disable` vira `enabled`, a convenção do Flutter (`disabled` no React).
  - Feito: o nome antigo saiu, sem `@Deprecated` (o pacote não tem consumidores).
- Um teste de semântica para cada componente próprio.
  - Feito: Button, Avatar, campos, Select, Quantity e VerificationCode no próprio teste; os outros no `test/semantics_test.dart`. Os testes acharam duas falhas: o título do `GiroDialog` não dava nome à janela (agora é cabeçalho e nomeia a rota, como no `AlertDialog`), e no `GiroFileUpload` os botões de remover se juntavam ao aviso dos arquivos num nó só (agora cada um tem o seu).
  - Falta: a passada com TalkBack e VoiceOver num aparelho, feita à mão.

**Pronto quando:** os testes passam e uma passada com TalkBack e VoiceOver anuncia nome, estado e erro de cada componente.

### 7. Paridade com o React — feito

Varia por componente. Depende dos passos 3 e 4. Ordem decidida: primeiro os de "só tema", depois os de construir.

**Nomes:** o nome oficial é o do Figma e do React. No Flutter, o componente do Giro leva o prefixo `Giro` (`Toast` → `GiroToast`, usando o `SnackBar` por baixo). Os widgets do Material não são renomeados.

- **Só tema** (já existem no Material): Toast (SnackBar), Tooltip, Card, ListItem (ListTile), Menu, Table (DataTable), DatePicker, Search (SearchBar), ToggleButton (SegmentedButton), Badge, Drawer.
  - Feito: Menu, DatePicker, Card, Tooltip.
  - Feito: Badge. O tamanho do número (20 px) e o do ponto (8 px) eram fixos no SCSS do React: viraram `--badge-size` e `--badge-dot-size`, que o React e o Flutter leem.
  - Feito: Drawer. Tema do Drawer do Material e o `GiroDrawer` por cima (título, fechar, conteúdo com rolagem, rodapé; tela inteira até 768 px), como o React. A largura de 400 px, fixa no React, virou `--drawer-width`; o `customWidth` do React deixou de ter padrão e cai no token.
  - Feito: ListItem (tema do ListTile). A altura de 44 px, fixa no React, virou `--list-item-height`.
  - Feito: Search. Tema do SearchBar e o `GiroSearch` por cima (ícone de busca, limpar, busca a cada letra ou no Enter), como o React. A altura (44 px) e o botão de limpar (30 px), fixos no React, viraram `--search-height` e `--search-clear-size`.
  - Feito: Toast. Tema do SnackBar e o `GiroToast` por cima (ícone do tipo, título, fechar com ícone Fluent), como o React; a revisão de Dart do MCP aponta `SnackBar` solto.
  - Feito: ToggleButton (tema do SegmentedButton, com os fundos e textos de cada estado e a altura lg pela densidade, já que o SegmentedButton ignora minimumSize).
  - Feito: Table (tema do DataTable: moldura, cabeçalho, hover e recuo das células). As alturas de 44 px do cabeçalho e da linha, fixas no React, viraram `--table-head-height` e `--table-row-height`. Paginação, filtros, ações em massa e estado vazio do TableV2 ficam com o app, montados com os widgets e os valores do Giro.
  - Grupo "só tema" concluído.
- **Construir:** Callout, Quantity, VerificationCode, FileUpload, Filter, Popover, Avatar (o `CircleAvatar` não tem tema no `ThemeData`: vira `GiroAvatar`). O TextArea sai do TextField com várias linhas e usa a peça dos campos.
  - Feito: Callout (`GiroCallout`: variante, ícone, título, texto e fechar, como o React). A altura mínima com título (84 px), fixa no React, virou `--callout-min-height-with-title`.
  - Feito: Quantity (`GiroQuantity`: menos e mais com o `GiroButton`, digitação filtrada, limites, decimais, setas, Home, End e Esc, como o React). O esmaecido do desabilitado (0.6), fixo no React, virou `--quantity-disabled-opacity`.
  - Feito: VerificationCode (`GiroVerificationCode`: uma caixa por caractere sobre um campo só, com colar, apagar e o código do SMS; tipos numérico, letras e os dois; erro e desabilitado, como o React). A caixa de 40 × 44 px, fixa no React, virou `--verification-code-input-width` e `--verification-code-input-height`.
  - Feito: Avatar (`GiroAvatar`: foto, iniciais ou ícone, lg e sm; o texto ou o ícone aparecem enquanto a foto carrega ou se ela falhar, como o React). A revisão de Dart do MCP aponta `CircleAvatar` solto.
  - Feito: TextArea (`GiroTextArea`: a moldura dos campos, várias linhas que crescem com o texto, limite e contador de caracteres). A altura mínima (70 px) e a entrelinha (1,5), fixas no React, viraram `--text-area-min-height` e `--text-area-line-height`. A moldura dos campos ganhou o lugar do contador.
  - Feito: FileUpload (`GiroFileUpload`: área tracejada, miniaturas, remover, tipo, tamanho e quantidade com as mensagens do React). O seletor fica com o app (`onPick`), sem dependência nova no pacote; arrastar e soltar fica de fora. Os valores fixos no React (altura mínima, miniatura, botão de remover, ícones, opacidade de desabilitado e o tom ao arrastar) viraram tokens `--file-upload-*`.
  - Feito: Popover (`GiroPopover`: lado, alinhamento, distância, abrir pelo gatilho ou pelo controle, fechar com toque fora e Esc, modo âncora; fundo, canto e sombra `shadow.overlay`). Ficam de fora a troca de lado sem espaço e a seta.
  - Feito: Filter (`GiroFilter`: lista de um ou vários itens num bottom sheet, com busca, "Limpar" e "Aplicar"; data no `showDatePicker`; `GiroFilter.combined` com o conteúdo do app). Decidido: no Flutter, o filtro abre no bottom sheet, não no Popover nem no Drawer do React. A altura do item, o ícone e a opacidade de desabilitado, fixos no React, viraram tokens `--filter-item-*`; o teto do bottom sheet é `--filter-sheet-max-height`.
  - Decidido: VirtualKeyboard, Calendar, Container e Modal não serão construídos agora. No catálogo seguem como "ainda não existe no Flutter"; o `showDatePicker` e o `GiroDialog` cobrem parte do Calendar e do Modal.
  - Passo 7 concluído.

Cada componente entra com exemplo no Widgetbook, teste e situação atualizada no catálogo.

### 8. Integração com o resto do Giro

Médio. Cada parte entra assim que o passo de que depende sair.

- **Situação de cada componente no Flutter, numa fonte só — feito:** sai da lista à mão do Hub (`apps/hub/src/data/components.ts`) para um arquivo no pacote, ao lado do código. Um teste confere o arquivo: componente `giro` precisa ser exportado; componente `theme` precisa de tema no `applyGiroTheme`. O Hub e o MCP leem dele.
  - Feito no pacote e no Hub: `packages/flutter/components.json` e `test/components_status_test.dart`, que também barra `material` com tema do Giro. O teste achou o Menu e o DatePicker marcados `material` com tema já pronto: viraram `theme`. O Hub quebra o build se o catálogo e o arquivo tiverem nomes diferentes. O MCP também lê (item abaixo).
- **MCP — feito:** uma pasta `data/flutter`, como a `data/react`. Metadados e exemplos dizem a situação no Flutter e trazem o código em Dart. A revisão de código aceita Dart: acusa cor ou medida solta e widget do Material quando existe o do Giro.
  - Feito: o `list-giro-tokens` e o `resolve-giro-token` devolvem também o nome no Dart, lido do `build/dart/names.json` que o gerador do Dart escreve.
  - Feito: a pasta `data/flutter`, gerada do `components.json` (`generate:flutter`, que roda no build); o `get-giro-component-metadata` diz a situação no Flutter, o widget e o link do Widgetbook. Um teste do MCP exige situação para todo componente do React.
  - Feito: a revisão de Dart (`lib/dart-audit.ts`): `review-giro-dart` e `review-giro-file` com `.dart` apontam cor e medida soltas (com o nome do token no Dart), ícones do Material, widget do Material quando há o do Giro e `MaterialApp` sem `applyGiroTheme`. As três regras novas (ícones Fluent, tema no app, componente do Giro) entraram nas diretrizes executáveis, e o Hub as mostra nas páginas e nas instruções da IA.
  - Feito: os widgets do Material que cada componente do Giro substitui moram no `components.json` (`replaces`, só em componente `giro`); a revisão de Dart lê dali, sem lista à mão no MCP.
  - Feito: exemplos em Dart. O `get-giro-component-metadata` e o `get-giro-component-examples` trazem, depois do React, o exemplo da seção "Uso" do README do componente no pacote (o `components.json` aponta o README). Um teste do Flutter exige README com exemplo em Dart para todo componente `giro` ou `theme`; um teste do MCP passa cada exemplo pela revisão de Dart.
- **Console de IA do Hub:** revisa Dart com as mesmas regras, que vêm do MCP. Perguntas de Flutter no `scripts/ai-eval`.
  - Feito: o "Usar com IA" reconhece código Dart e o confere com a revisão do MCP.
  - Feito: oito perguntas de Flutter no `apps/hub/scripts/ai-eval` (uma por situação, uma tarefa em Flutter, um token): as 9 passam. A "tela de login" (no React e no Flutter) não trazia o Button: agora a diretriz Formulários, confirmada pelo TextField, traz o Button junto.
- **Hub — feito** (depois do 3): o texto para fixar o Giro na IA leva a versão do Flutter; o Widgetbook ganha claro, escuro e marca.
  - Feito: o Widgetbook troca entre claro, escuro e uma marca de exemplo (`apps/widgetbook-flutter/lib/main.dart`).
  - Feito: o texto fixo, o `instrucoes.md` e o "Usar com IA" levam a versão do `flutter_giro` (lida do `pubspec.yaml`), e as regras de código para a IA dizem como usar o Flutter (tema, componentes, tokens, ícones).
  - Feito: as páginas de tokens mostram o nome no Dart (do mesmo `names.json`); saiu a nota "Flutter ainda sem tema escuro e marca" (Comece aqui) e o `Semantics` do exemplo de Flutter (Acessibilidade).
- **Widgetbook com as props do React — feito:** a árvore é a do catálogo ("Componentes", com os nomes do Figma e do React); widget do Material que não é componente do Giro saiu. Cada componente abre num Playground com um knob por prop do React que existe no Flutter (rótulo com o nome no Flutter, descrição com o nome no React). O `test/catalog_test.dart` amarra a árvore ao `components.json`, e o `test/stories_test.dart` abre cada story.
  - Decidido depois: o Widgetbook e a documentação do pacote não citam o React ("Flutter é Flutter, React é React, os tokens são um só, o DS é um só"). Os READMEs dos componentes trocaram "Diferenças do React" por "Notas", só com o que serve a quem usa o Flutter.
- **Documentação do pacote — feito:** o README (página do pub.dev) fala do tema, da marca, dos componentes e dos tokens; os READMEs dos componentes seguem um formato só, com as diferenças do React; os cinco `docs/flutter-*.md` viraram um guia para quem mexe no pacote (`docs/flutter/flutter-getting-started.md`).
- **Lançamento:** o `flutter_giro` entra no mesmo fluxo de versão e changelog dos outros pacotes. Hoje a versão do `pubspec.yaml` e o CHANGELOG são escritos à mão, fora do changesets.
  - Feito: a versão mora no `package.json` do pacote, que o changesets muda; o `scripts/sync-flutter-version.mjs` (no `pnpm changeset:version`) a copia para o `pubspec.yaml` e data o título no CHANGELOG. O `version_test.dart` barra as duas diferentes. Uma versão do Flutter leva um patch do MCP, como as do React e dos tokens.
  - Feito: o Widgetbook ganhou `package.json`: o analyze e o teste dele rodam no `pnpm lint` e no `pnpm test`, e o build publicado no Hub é o `build-widgetbook`.
  - Falta, para depois: a publicação no pub.dev (por enquanto à mão, com `flutter pub publish`) e a CI rodar o Flutter (`GIRO_REQUIRE_FLUTTER=1`). O repositório ainda não tem configuração de CI (`.gitlab-ci.yml` ou workflow do GitHub).

**Pronto quando:** uma mudança de token, de componente ou de versão no Flutter aparece no Hub, no console e no MCP sem ninguém editar nada à mão.

### 9. Nenhum widget do Material solto

Decidido em dezembro de 2026: o design system é o Giro. Cada widget do Material que o app pode usar ou é **integrado** ao Giro (tema a partir de tokens de componente, catálogo, Widgetbook e documentação) ou é **ocultado**.

- **Ocultar:** o `flutter_giro` reexporta o Material sem os ocultos (`export ... hide`), e o app importa só o `flutter_giro`. A revisão de Dart do MCP aponta import direto do Material e uso de widget oculto, dizendo o que usar no lugar. O tema dos ocultos fica, para quando um pacote os desenha por dentro.
- **Valores:** componente sem desenho no Figma ganha o seu JSON em `packages/tokens/src/components`, apontando para os tokens semânticos; dali sai o Spec do Dart.
- **Catálogo:** os componentes só do Flutter ficam no mesmo `components.json` e na mesma árvore "Componentes" do Widgetbook, marcados "só no Flutter"; o Hub mostra a marca. O que é só do Flutter não volta ao React nem ao Figma.

| Widget do Material | Decisão | No Giro |
| --- | --- | --- |
| `IconButton` | ocultar | `GiroButton(iconOnly: true)`; o fechar e o limpar internos da lib continuam |
| `PopupMenuButton` | ocultar | Menu, que no Flutter abre por padrão num bottom sheet; o `MenuAnchor` fica como segunda forma |
| `DropdownButton`, `DropdownButtonFormField`, `DropdownMenu` | ocultar | `GiroSelect`, só com bottom sheet |
| `SimpleDialog` | ocultar | `GiroDialog` |
| `MaterialBanner` | ocultar | `GiroCallout` |
| `FloatingActionButton`, `BottomAppBar` | ocultar | `GiroButton.filled` |
| `Stepper` | ocultar | — |
| `ExpansionPanelList` | ocultar | `GiroExpansionTile` (ListItem com filhos) |
| `ChoiceChip`, `FilterChip` | integrar | Chips selecionável (só no Flutter) |
| `Card`, `Card.filled`, `Card.outlined` | ocultar | `GiroCard`, com a variante `filled` (só no Flutter) |
| `ExpansionTile` | ocultar | `GiroExpansionTile`: a seta do `ExpansionTile` é um ícone fixo do Material |
| `CheckboxListTile`, `SwitchListTile`, `RadioListTile` | integrar | variantes do ListItem (switch e radio só no Flutter) |
| `AppBar` | integrar | só no Flutter |
| `NavigationBar` | integrar | só no Flutter |
| `TabBar` | integrar | só no Flutter |
| `NavigationRail`, `NavigationDrawer` | integrar | só no Flutter |
| `BottomSheet` | integrar | `GiroBottomSheet` (título, fechar, conteúdo), só no Flutter; Select, Filter e Menu abrem nele |
| `showTimePicker` | integrar | só no Flutter; o tema já existe |
| `showDateRangePicker` | integrar | modo período do DatePicker |
| `Slider`, `RangeSlider` | integrar | só no Flutter |
| `CircularProgressIndicator`, `LinearProgressIndicator` | integrar | carregamento; o `GiroButton` ganha o `loading` do React |
| `Divider` | integrar | só no Flutter |
| `PaginatedDataTable` | ocultar | `GiroTablePagination`: o rodapé do TableV2 do React embaixo do `DataTable` |
| `Autocomplete` | ocultar | `GiroAutocomplete` (só no Flutter): o `GiroTextField` com a lista na superfície do Menu |

- Feito (etapa 1, ocultar): o `components.json` tem o `replaces` de cada componente (agora também nos `theme`) e o `hidden`; o `flutter_giro.dart` reexporta o Material sem eles, e o `components_status_test` confere as duas listas. A revisão de Dart do MCP aponta import direto do Material, widget substituído e widget oculto. O Widgetbook, o README, o "Comece aqui" e as regras para a IA importam só o `flutter_giro`. Para não depender do `AlertDialog`, o `GiroDialog` ganhou `content` (um widget abaixo do texto).
- Feito (etapa 2, folha de baixo): tokens `bottomSheet` → `GiroBottomSheetSpec`, o tema das folhas (`giroBottomSheetTheme`), o `GiroBottomSheet` e o `showGiroBottomSheet`, que substitui o `showModalBottomSheet` (oculto). O Select e o Filter abrem nele. No `components.json`, `flutterOnly: true` marca o componente só do Flutter: o Hub o mostra no catálogo como "Só no Flutter", sem React nem Storybook, e a lista `flutterOnly` da raiz fica só com o que falta integrar.
- Feito (etapa 3): o `GiroExpansionTile` (ListItem com filhos, seta Fluent que gira, tema `giroExpansionTileTheme`) substitui o `ExpansionTile`; no `components.json`, o `replacedBy` diz o widget do Giro de um substituído quando não é o `widget` do componente, e a revisão de Dart do MCP usa. O README do ListItem tem as variantes com checkbox, switch e radio. O `GiroCard` (clicável com a borda da marca no hover e no foco, e a variante `filled`, com os tokens `card.background.*`) substitui o `Card`. Os chips que se escolhem (`ChoiceChip`, `FilterChip`) e o período do DatePicker (`showDateRangePicker`) estão documentados e no Widgetbook. O `GiroButton` ganhou o `loading`.
- Feito (etapa 4, navegação): `AppBar`, `NavigationBar`, `TabBar`, `NavigationRail` e `NavigationDrawer` com o tema do Giro, dos tokens `appBar`, `navigationBar`, `tabBar`, `navigationRail` e `navigationDrawer`; cada um com README, teste, Widgetbook e entrada "só no Flutter" no catálogo. Um componente só do Flutter agora pode ser `giro` ou `theme`. A caixa do `NavigationDrawer` é a do `GiroDrawer` (`GiroDrawerSpec`): o menu do app abre pela esquerda, no `drawer`; o `GiroDrawer`, de conteúdo, pela direita. A gaveta do menu é mais estreita (`navigationDrawer.width`), para sobrar no celular uma faixa da página para fechar. As ações do `AppBar` são o `GiroButton.bar` (só no Flutter): o ícone no tamanho e na cor do voltar e do menu, sem a cor da marca.
- Feito (etapa 5): `Divider`, `ProgressIndicator` e `Slider` (com o `RangeSlider`) com o tema do Giro e tokens próprios (`divider`, `progressIndicator`, `slider`); o `TimePicker` no catálogo, com README próprio. As formas do indicador e do slider ficam fixas no tema, sem a flag `year2023`, que está obsoleta, para o visual não mudar quando o Flutter trocar o desenho padrão. O `GiroTablePagination` é o rodapé do TableV2 do React (a altura de 44 px, fixa no React, virou `--table-pagination-height`) e substitui o `PaginatedDataTable`. O `GiroAutocomplete` substitui o `Autocomplete`; o `GiroTextField` ganhou `focusNode` e `onSubmitted`. A lista `flutterOnly` da raiz do `components.json` ficou vazia: todo widget do Material está integrado ou oculto.
- Feito (etapa 2, Menu): o `GiroMenu` abre na folha de baixo por padrão, com título; com `anchored: true`, abre preso ao botão (`MenuAnchor`). O item fecha o menu e depois chama a ação. Submenus e itens que marcam seguem no `MenuAnchor` direto, com o mesmo tema.

## Ordem

```text
0 (base) ──► 1 (tokens) ──► 2 (limpeza) ──► 3 (tema e marca) ──► 4 (temas dos componentes) ──► 5 (campos) ──► 7 (paridade)
6 (acessibilidade): independente
8 (integração): cada parte logo depois do passo de que depende
```
