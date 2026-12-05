# Plano do flutter_giro para a geração Aicher

O `flutter_giro` (0.5.0) é um tema do Giro sobre o Material 3, com 4 componentes próprios e só os tokens legados. Este plano leva o pacote ao nível do React: tokens semânticos, tema escuro, marca do produto, acessibilidade e os mesmos componentes, sem gerar bug e sem recriar lógica.

## Aonde chegar

Um Giro só, em duas plataformas. Ao final:

- **Única:** uma fonte para cada fato. Tokens, nomes, situação de cada componente e versões saem do mesmo lugar para o React, o Flutter, o Hub e o MCP.
- **Integrada:** tudo o que o Giro oferece ao React também conhece o Flutter: Hub, console de IA, MCP, changelog e lançamento.
- **Limpa:** uma API pública de tokens, nenhum valor solto nos componentes, o que perdeu uso marcado como depreciado.
- **Funcional:** claro, escuro e marca do produto em todos os widgets.
- **Confiável:** `flutter analyze` e `flutter test` no pipeline, testes que comparam o Dart com o CSS e testes de acessibilidade.

## Como trabalhar

- **Branch:** `feat/flutter-aicher`, criada a partir da `refactor/hub-tokens-migration`, porque os tokens novos só existem nela.
- **MR em rascunho** com destino `refactor/hub-tokens-migration`, para a revisão mostrar só o Flutter. Um commit por passo.
- **Merge no lançamento da geração Aicher**, junto com o MR do Hub e dos tokens.
- **Sem quebra:** o `GiroTokens` legado e a assinatura do `applyGiroTheme` continuam funcionando. O que perde uso é marcado com `@Deprecated`, não apagado.
- **Validação de cada passo:** `flutter analyze`, `flutter test` e capturas do Widgetbook nos temas claro e escuro.

## A arquitetura

O pacote segue 4 camadas. Elas continuam; o que muda é o que cada uma guarda.

| Camada | Arquivo | Regra |
| --- | --- | --- |
| 1. Tokens | `lib/tokens/` | Gerada pelo Style Dictionary, dos mesmos JSON do React. Ninguém edita à mão. |
| 2. Tokens do componente | `<componente>_tokens.dart` | Liga o componente aos papéis do Giro (`interactive.primary.hover`, `text.disabled`). Único lugar com valores do componente. |
| 3. Tema | `giro_theme.dart` | `applyGiroTheme()` leva a camada 2 aos temas do Material. Todo widget nativo herda o Giro. |
| 4. Componente próprio | `giro_<componente>.dart` | Só quando a API do Material não expressa a regra do Giro. Não define valores: lê da camada 2. |

**Material primeiro.** Componente próprio só quando a API nativa não expressa a regra (largura e ações do Dialog, variantes do Select, altura e erro do TextField). Sem componente próprio quando o nativo já basta (Checkbox, Radio, Switch) ou quando um componente único confundiria a API (os cinco Chips). A API e o comportamento nativos ficam preservados.

**Paridade com o React nas regras, não na forma.** O Flutter segue a convenção dele (`Radio<T>`, `enabled`), com as mesmas regras e os mesmos papéis de cor.

## Avaliação (dezembro de 2026)

A arquitetura e a filosofia estão certas. O código ainda não as segue por inteiro.

### Recria lógica

- Valores fora da camada 2: o TextField e o Select usam cores, tamanho de fonte e espaços direto no componente (12 pontos).
- TextField e Select copiam a mesma estrutura de campo: rótulo com asterisco, ajuda, erro, bordas e fundo desabilitado. `select_tokens` e `text_field_tokens` têm os mesmos valores.
- A camada 2 redefine à mão o que os tokens de componente do Giro já definem (`packages/tokens/src/components`), sobre as cores legadas. Por isso o hover do botão saiu com outro valor (`#4F83FB`, contraste de 3,52:1; no React, `#3032D6`, 8,23:1).
- Dois conjuntos de tokens públicos: `GiroTokens` (gerado) e `GiroColors`, `GiroSpacing`, `GiroTypography`, `GiroShadows` (à mão, com sombras próprias). Nenhum componente usa o segundo.
- Cada componente aplica a Figtree com `GoogleFonts.getFont`. Sem `textTheme`, um `Text` comum não sai em Figtree.

### Gera bug

- As cores são constantes claras: um tema escuro (o Widgetbook já oferece um) mistura fundo escuro com componente claro.
- O `applyGiroTheme` não define `colorScheme`: uns 30 widgets do Material saem com o roxo padrão.
- A Figtree é baixada quando o app roda: sem rede, o app usa a fonte do sistema.
- O `pubspec.yaml` aceita Flutter 3.0, mas o código usa APIs do Flutter 3.27 (`WidgetState`, `withValues`, `DialogThemeData`).
- GiroSelect: não aceita controle de fora (limpar o formulário não limpa o campo) e não se anuncia como campo ao leitor de tela.
- GiroTextField: rótulo e erro não chegam ao leitor de tela; a altura fixa pode cortar o texto aumentado (a confirmar).
- O pacote reexporta o `material.dart` inteiro: mudança do Material vira mudança do `flutter_giro`.
- Um teste só, fora do pipeline (`pnpm lint` e `pnpm test` não passam pelo pacote). `flutter analyze`: 62 avisos, 11 de APIs depreciadas.

## Passos

### 0. Base do pacote

Pequeno, sem mudança visual. **Feito.**

- Incluir os arquivos da Figtree no pacote e parar de baixar a fonte quando o app roda.
- Subir o mínimo do Flutter no `pubspec.yaml` para a versão que o código exige.
- Trocar as APIs depreciadas do Flutter (`withOpacity` → `withValues`).
- Incluir `flutter analyze` e `flutter test` no pipeline do monorepo.

**Pronto quando:** o app mostra a Figtree sem rede, o pipeline roda os dois comandos e o analyzer não acusa APIs depreciadas.

### 1. Camada 1 completa e gerada

Grande. É a base de tudo o que vem depois. **Feito.**

- `packages/tokens/scripts/build-dart.mjs` gera, dos mesmos JSON do React, com o nome do CSS em camelCase:
  - `GiroToken`: medidas, tipografia, movimento, opacidade e sombra, como constantes;
  - `GiroPalette`: as cores core, que a marca do produto troca;
  - `GiroColorScheme`: os papéis de cor como `ThemeExtension`, `light(paleta)` e `dark(paleta)`, apontando para a paleta como o CSS aponta para o core;
  - `Giro<Componente>Spec`: os tokens de componente, com as cores lidas do esquema.
- O build dos tokens copia tudo para `packages/flutter/lib/tokens/`.
- `test/tokens_css_test.dart` compara cada token do Dart com o CSS gerado, no claro, no escuro e com todas as cores da marca trocadas.
- O `GiroTokens` legado continua. A marca de depreciado fica para o fim do passo 3, quando os componentes do pacote deixarem de usá-lo.

**Pronto quando:** os tokens do Dart saem do build, claro e escuro, e o teste confirma que batem com o CSS.

### 2. Tema inteiro a partir da camada 1

Médio.

- `applyGiroTheme` registra o `ThemeExtension` e define `colorScheme` e `textTheme` a partir dele: nenhum widget do Material fica roxo, e todo texto sai em Figtree.
- Claro ou escuro pelo `brightness` da base. Marca do produto como parâmetro (`brand:`), espelhando o contrato de marca do CSS.

**Pronto quando:** os widgets do Material aparecem com a cor e a fonte do Giro, nos temas claro e escuro do Widgetbook.

### 3. Camada 2 lendo papéis

Médio. Componente por componente: Button, TextField, Select, Dialog, Chip, Checkbox, Radio, Switch.

- Cada `<componente>_tokens.dart` passa a ler do tema e dos tokens de componente gerados, em vez de guardar cores legadas.
- Os componentes próprios deixam de ter valores soltos: tudo vem da camada 2.
- O hover passa a ser `interactive.primary.hover` (tom 600), igual ao React.
- Um teste acusa cor ou medida solta nos componentes próprios (`Color(`, `GiroTokens.`, números de fonte ou de espaço).
- Sem uso dentro do pacote, o `GiroTokens` legado ganha `@Deprecated`, apontando para o `GiroToken` e o `GiroColorScheme`.

**Pronto quando:** os componentes funcionam no claro, no escuro e com outra marca, e o teste não acha nenhum valor solto.

### 4. Uma peça para todos os campos

Médio.

- Uma peça compartilhada com rótulo, obrigatório, ajuda e erro, já acessível: o rótulo dá nome ao campo e o erro é anunciado quando aparece.
- GiroTextField e GiroSelect passam a usá-la, e os próximos campos (TextArea, DatePicker) também.
- GiroSelect aceita controle de fora (valor e limpeza pelo formulário) e se anuncia como campo.
- Conferir o texto aumentado a 200% nos campos.

**Pronto quando:** os dois campos não têm mais código de rótulo e mensagem próprio, e o leitor de tela anuncia nome, valor e erro.

### 5. Acessibilidade e testes

Médio.

- GiroButton: adicionar `enabled` e marcar `disable` como depreciado. Cada plataforma segue a convenção da linguagem (`disabled` no React, `enabled` no Flutter).
- Um teste de semântica para cada componente próprio.

**Pronto quando:** os testes passam e uma passada com TalkBack e VoiceOver anuncia nome, estado e erro de cada componente.

### 6. Paridade com o React

Varia por componente. Depende dos passos 2 e 3. A ordem vem do uso nos produtos (a definir com o time).

**Nomes:** o nome oficial é o do Figma e do React. No Flutter, o componente do Giro leva o prefixo `Giro` (`Toast` → `GiroToast`, usando o `SnackBar` por baixo). Os widgets do Material não são renomeados. A situação de cada componente fica em `apps/hub/src/data/components.ts`, que alimenta a página /componentes do Hub.

- **Só tema** (já existem no Material): Toast (SnackBar), Tooltip, Card, ListItem (ListTile), Menu, Table (DataTable), DatePicker, Search (SearchBar), ToggleButton (SegmentedButton).
- **Construir:** Callout, Quantity, VerificationCode, FileUpload, Filter, Popover, VirtualKeyboard. O TextArea sai do TextField com várias linhas e usa a peça dos campos.

Cada componente entra com exemplo no Widgetbook, teste e situação atualizada no catálogo do Hub.

### 7. Limpeza

Pequeno, a qualquer momento.

- `@Deprecated` em `GiroColors`, `GiroSpacing`, `GiroTypography`, `GiroShadows` e `GiroBorderRadius`, apontando para os tokens gerados.
- `@Deprecated` no `lib/deprecated` e no tema sem uso do Widgetbook (`apps/widgetbook-flutter/lib/theme/giro_theme.dart`).
- Não criar reexportações novas do Material. Registrar a regra no README e depreciar o `export 'package:flutter/material.dart'` mais adiante.
- Reescrever o README (ainda fala em "Zanthus Flutter Components" e "Material 3 puro") e os `docs/flutter-*.md` (citam `packages/components-flutter` e tokens provisórios). Nos READMEs dos componentes, corrigir o que mudou (o `borderWidth2` já é `2.0`).

### 8. Integração com o resto do Giro

Médio. Cada parte entra assim que o passo de que depende sair.

- **Situação de cada componente no Flutter, numa fonte só** (depois do 0): sai da lista à mão do Hub (`apps/hub/src/data/components.ts`) para um arquivo no pacote, ao lado do código. Um teste confere o arquivo: componente `giro` precisa ser exportado; componente `theme` precisa de tema no `applyGiroTheme`. O Hub e o MCP leem dele.
- **MCP** (depois do 1): uma pasta `data/flutter`, como a `data/react`. Metadados e exemplos dizem a situação no Flutter e trazem o código em Dart. A revisão de código aceita Dart: acusa cor ou medida solta, `GiroTokens` legado e widget do Material quando existe o do Giro. O `resolve-giro-token` devolve também o nome no Dart.
- **Console de IA do Hub** (junto com o MCP): revisa Dart com as mesmas regras, que vêm do MCP. Perguntas de Flutter no `scripts/ai-eval`.
- **Hub** (depois do 2): o texto para fixar o Giro na IA leva a versão do Flutter; as páginas de tokens mostram o nome no Dart; o Widgetbook ganha claro, escuro e marca. Tirar a nota "Flutter ainda sem tema escuro e marca" (Comece aqui) e o `Semantics` do exemplo de Flutter (Acessibilidade).
- **Lançamento:** o `flutter_giro` entra no mesmo fluxo de versão e changelog dos outros pacotes. Hoje a versão do `pubspec.yaml` e o CHANGELOG são escritos à mão, fora do changesets.

**Pronto quando:** uma mudança de token, de componente ou de versão no Flutter aparece no Hub, no console e no MCP sem ninguém editar nada à mão.

## Ordem

```text
0 (base) ──► 1 (camada 1) ──► 2 (tema) ──► 3 (camada 2) ──► 4 (campos) ──► 6 (paridade)
5 (acessibilidade) e 7 (limpeza): independentes
8 (integração): cada parte logo depois do passo de que depende
```

## Decisões pendentes

1. Passo 2: parâmetro opcional para o produto manter o próprio `colorScheme`.
2. Passo 2: forma de passar a marca (`applyGiroTheme(base, brand: ...)`).
3. Passo 6: ordem dos componentes, pelo uso nos produtos.
4. Passo 8: como o `flutter_giro` entra no lançamento (o changesets não conhece o `pubspec.yaml`; a versão precisa ter uma fonte só).
