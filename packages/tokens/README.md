# @giro-ds/tokens

Os tokens do Giro, o design system da Zanthus: cor, tipografia, espaço, forma, sombra e movimento. Saem dos mesmos arquivos JSON para CSS, SCSS, JavaScript e Dart, e trazem o tema escuro e o contrato de marca.

Documentação de cada token, com o valor e o nome no Flutter: [Fundamentos](https://giro.zanthusonline.com.br/fundamentos) do Giro Hub.

## Instalação

```bash
pnpm add @giro-ds/tokens
# ou npm install / yarn add
```

## Uso

Importe um arquivo só, no início do CSS global ou no arquivo de entrada da aplicação. Ele traz as três camadas, o tema escuro e a fonte Figtree.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';
```

No CSS do produto, use os tokens **semânticos**, pelo papel, e não pela cor:

```css
.cartao {
  padding: var(--space-inset-md);
  border: var(--border-width-default) solid var(--color-border-default);
  border-radius: var(--radius-md);
  background: var(--color-surface-default);
  color: var(--color-text-primary);
}
```

O tema escuro liga com `data-theme="dark"` no elemento `<html>`. Os tokens semânticos trocam de valor sozinhos.

## As três camadas

| Camada | Exemplo | Para quê |
| --- | --- | --- |
| Core | `--color-brand-primary-500`, `--radius-8` | A paleta e as escalas. A marca do produto troca só esta camada. Não use direto no produto. |
| Semântico | `--color-text-primary`, `--space-gap-md`, `--radius-md` | O papel de cada valor. É o que o produto usa. |
| Componente | `--button-filled-background-default` | As decisões de cada componente, usadas pelo `@giro-ds/react` e pelo `flutter_giro`. |

Os semânticos cobrem cor (fundo, superfície, texto, ícone, borda, interação), tipografia, espaço (inset, gap, stack, container), tamanho, raio, borda, sombra, opacidade e movimento.

## Formatos

| Arquivo | Conteúdo |
| --- | --- |
| `build/css/giro-tokens.css` | Entrada única: as três camadas, o tema escuro e a fonte. |
| `build/css/core.css`, `semantic.css`, `components.css` | Cada camada separada. |
| `build/css/themes/dark.css` | O tema escuro, em `[data-theme="dark"]`. |
| `build/scss/core.scss`, `semantic.scss`, `components.scss` | As mesmas camadas como variáveis SCSS. |
| `build/dart/` | Os tokens do Flutter, copiados para o `flutter_giro`. |
| `build/compose/` | Os tokens do Compose, copiados para o `giro_compose`. |
| `build/brand/contract.json` | O contrato de marca. |

As variáveis SCSS têm o valor fixo do tema claro e não acompanham o tema escuro nem a marca. Prefira as variáveis CSS.

### Tokens legados

Os nomes antigos (`--color-neutral-low-default`, `--spacing-16`…), em `build/css/tokens.css`, `build/scss/tokens.scss` e `build/js/tokens.js`, continuam publicados, mas não seguem o tema escuro nem a marca e vão sair numa versão major. O [guia de migração](MIGRATION.md) mostra o token semântico que substitui cada um.

## Flutter (Dart)

O build gera os tokens do Flutter dos mesmos JSON e copia para o `flutter_giro` (`packages/flutter/lib/src/tokens/`). O nome é o do CSS em camelCase, sem o `--`:

| CSS | Dart |
| --- | --- |
| `--space-inset-sm` | `GiroTokens.spaceInsetSm` |
| `--color-text-brand` | `GiroColorScheme.of(context).textBrand` |
| `--color-brand-primary-500` (core) | `GiroPalette().brandPrimary500` |
| `--button-filled-background-default` | `GiroButtonSpec.of(context).filledBackgroundDefault` |
| `--button-lg-min-width` | `GiroButtonSpec.lgMinWidth` |

O que muda com o tema ou a marca (cor) é lido do tema; o resto é constante. `GiroColorScheme.light(paleta)` e `GiroColorScheme.dark(paleta)` seguem as mesmas referências do CSS: a marca do produto troca só a `GiroPalette`, como no contrato de marca abaixo. O teste `packages/flutter/test/tokens_css_test.dart` confere cada token do Dart com o CSS gerado, no claro, no escuro e com a marca trocada.

O gerador é `scripts/build-dart.mjs`. Ele recusa o que o Dart não representaria igual ao CSS, como um componente que aponta direto para uma cor core.

A marca do produto no Flutter é um `GiroBrand` (gerado do contrato de marca, abaixo), passado para o tema: `applyGiroTheme(ThemeData.light(), brand: appBrand)`.

## Compose (Kotlin)

Como no Flutter, o build gera os tokens do Compose dos mesmos JSON e copia para `packages/compose/src/commonMain/kotlin/com/zanthus/giro/tokens/`:

| CSS | Kotlin |
| --- | --- |
| `--space-inset-sm` | `GiroTokens.spaceInsetSm` |
| `--color-text-brand` | `GiroTheme.colors.textBrand` |
| `--color-brand-primary-500` (core) | `GiroPalette().brandPrimary500` |
| `--button-filled-background-default` | `GiroButtonSpec(GiroTheme.colors).filledBackgroundDefault` |
| `--button-lg-min-width` | `GiroButtonSpec.lgMinWidth` |

O gerador é `scripts/build-compose.mjs`, e o `GiroTokensCssTest.kt` confere cada valor com o CSS, no claro, no escuro e com a marca trocada.

## Marca do produto (whitelabel)

O design system entrega a marca Giro como padrão. Cada produto aplica a sua marca sobrescrevendo **somente tokens core**: a escala da marca, a família tipográfica e, se precisar, as escalas de feedback. Tokens semânticos, de componente e o tema escuro acompanham sozinhos.

O contrato (os tokens que a marca troca, o papel de cada tom, os pares de contraste e a versão) fica em `src/brand/contract.json`. Dele saem o `build/brand/contract.json`, lido pelo Playground de temas do Hub, e o `GiroBrand` do Flutter.

**Versão do contrato: 5.** A versão 2 incluiu o tom `600`, usado no hover. A versão 3 incluiu as escalas de feedback (opcionais) e o bloco opcional do tema escuro. A versão 4 incluiu o tom `400` da primária, a ação no tema escuro. Os arquivos das versões anteriores continuam valendo, mas um arquivo sem o `400` deixa o botão do tema escuro no azul do Giro: exporte a marca de novo no Playground de temas, ou acrescente o `400` (60% do `500` com 40% do `300`). A versão 5 deixou as quatro escalas com os mesmos tons, de `100` a `700`: entraram tons intermediários, opcionais, e o sucesso foi renumerado (o `800` virou `700`; o `700` e o `900` antigos saíram). O Playground converte sozinho um `brand.json` antigo; num `brand.css` escrito à mão, troque os números do sucesso. Quando a lista de tokens abaixo mudar, a versão sobe.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';

/* Marca do produto — sempre depois do import do Giro */
:root {
  --color-brand-primary-100: #FFE3CC;
  --color-brand-primary-200: #FFB785;
  --color-brand-primary-300: #FF8A3D;
  --color-brand-primary-400: #F76E1B;
  --color-brand-primary-500: #F25C05;
  --color-brand-primary-600: #D94C00;
  --color-brand-primary-700: #A63B00;
  --color-brand-primary-on: #FFFFFF;

  --color-brand-secondary-100: #EEFFD8;
  --color-brand-secondary-200: #E1FFB9;
  --color-brand-secondary-300: #D3FF9A;
  --color-brand-secondary-400: #B0EC62;
  --color-brand-secondary-500: #8CD92A;
  --color-brand-secondary-600: #7FC721;
  --color-brand-secondary-700: #549500;
  --color-brand-secondary-on: #111119;

  --font-family-primary: "Inter", sans-serif; /* opcional */
}
```

| Token | Papel |
| --- | --- |
| `100` | Fundo suave de marca (callout, chip e fundos "brand") |
| `200` | Tom intermediário (metade do `100`, metade do `300`). Opcional: nenhum papel usa |
| `300` | Tom claro: texto, ícone e borda de marca no tema escuro |
| `400` | Na primária: ação no tema escuro (60% do `500` com 40% do `300`), onde o `500` fica abaixo de 3:1 sobre o fundo. Na secundária: tom intermediário (metade do `300`, metade do `500`), opcional |
| `500` | Cor principal: ação primária no tema claro e hover no escuro; texto, ícone e borda de marca no tema claro |
| `600` | Hover da ação no claro e pressionado no escuro (um pouco mais escuro que o `500`) |
| `700` | Tom escuro: pressionado no claro; fundo suave de marca no tema escuro |
| `on` | Texto e ícone sobre a cor (botão, chip, switch) |
| `--font-family-primary` | Família tipográfica de todos os componentes (opcional; padrão Figtree) |

### Cores de feedback (opcional)

Quando a marca é verde ou vermelha, a mensagem de sucesso ou de alerta pode parecer uma ação da marca. Nesse caso, o produto troca também a escala de feedback. Sobrescreva a escala inteira; o que ficar de fora continua com o valor do Giro.

| Token | Papel |
| --- | --- |
| `--color-feedback-success-100` | Fundo suave de sucesso (callout, chip) |
| `--color-feedback-success-300` | Texto, ícone e borda de sucesso no tema escuro |
| `--color-feedback-success-500` | Fundo de destaque de sucesso; borda no tema claro |
| `--color-feedback-success-700` | Texto e ícone de sucesso no tema claro; fundo suave no escuro |
| `--color-feedback-alert-100` | Fundo suave de alerta (callout, chip) |
| `--color-feedback-alert-300` | Texto, ícone, borda e ação de alerta no tema escuro |
| `--color-feedback-alert-500` | Ação de alerta e borda no tema claro |
| `--color-feedback-alert-700` | Texto e ícone de alerta no tema claro; fundo de destaque (badge) e fundo suave no escuro |

Os outros tons (`200`, `400` e `600` das duas escalas) são intermediários: metade de cada vizinho. São opcionais, e nenhum papel os usa.

O texto sobre essas cores é fixo e fica fora do contrato: escuro sobre o `success-500` e branco sobre o `alert-700`. A cor escolhida precisa de 4,5:1 com eles.

### Tema escuro com cores próprias (opcional)

Por padrão, os mesmos valores valem nos dois temas: o tema escuro só troca qual tom cada papel usa. Quando isso não basta (uma marca preta, por exemplo, some no fundo escuro), o produto acrescenta um segundo bloco, só com o que muda no escuro:

```css
:root {
  --color-brand-primary-500: #111119;
  /* … os outros tons da marca */
}

[data-theme="dark"] {
  --color-brand-primary-300: #E4E4EA;
  --color-brand-primary-400: #E6E6EC;
  --color-brand-primary-500: #E8E8EE;
  --color-brand-primary-600: #D4D4DA;
  --color-brand-primary-700: #A2A2A6;
  --color-brand-primary-on: #111119;
}
```

O bloco do escuro aceita os mesmos tokens do contrato (marca e feedback) e vem sempre depois do `:root`.

### Regras

- Sobrescreva em `:root` (e, se precisar, em `[data-theme="dark"]`, no mesmo elemento `<html>`). Os tokens semânticos e de componente são resolvidos ali; sobrescrever em `body` ou num wrapper não tem efeito.
- Sobrescreva só os tokens deste contrato. Não sobrescreva tokens semânticos (`--color-interactive-*`, `--color-text-brand` etc.) nem de componente: eles deixariam de seguir o tema escuro.
- Os tons precisam respeitar a ordem de claridade: `100` mais claro → `700` mais escuro.
- `on` precisa de contraste mínimo de 4,5:1 sobre `500`, `600` e `700`, os fundos em que ele aparece. Para marcas claras, use um `on` escuro.
- O `300` precisa de 4,5:1 sobre o fundo do tema escuro, porque vira texto de marca.
- O texto principal precisa de 4,5:1 sobre os fundos suaves: o `100` no claro e o `700` no escuro.
- Os nomes legados de cor (`--color-brand-primary-default` etc.) não fazem parte do contrato.
- A fonte precisa ter os pesos 400, 500 e 700, e o produto é responsável por carregá-la (Google Fonts ou `@font-face` próprio).

### Gerar o arquivo da marca

Use o painel **Marca do produto** na página **Playground de temas** do Hub (`/temas`; no repositório, `pnpm hub`):

1. Escolha uma cor pronta para cada escala ou informe a cor principal (`500`); o Giro gera os outros tons. Em **Ajustar tons**, troque um tom à mão. Um `brand.json` do contrato 1 ganha o `600` gerado a partir do `500` ao ser importado.
2. Se a marca colidir com sucesso ou alerta, troque em **Cores de feedback**.
3. Se o tema escuro precisar de outros valores, ative **Escuro com cores próprias** e ajuste a aba **Escuro**.
4. Se quiser, escolha a família tipográfica (lista do Google Fonts ou nome livre; desmarque o Google Fonts se o produto hospeda a fonte).
5. Confira a amostra nos temas claro e escuro e o contraste.
6. Baixe os arquivos em **Exportar**:
   - `brand.css`: vai para o produto, importado logo depois do Giro. O cabeçalho traz a versão do contrato, a versão do `@giro-ds/tokens` e, se houver, os avisos de contraste. Com fonte do Google Fonts, o próprio arquivo já faz o `@import` dela.
   - `giro_brand.dart`: a mesma marca no Flutter (um `GiroBrand`), com o mesmo cabeçalho. Passe para o `applyGiroTheme` nos dois temas. Com outra fonte, declare os arquivos dela no `pubspec.yaml` do app.
   - `brand.json`: guarda a configuração. Use **Importar brand.json** para reabrir a marca e ajustar depois.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';
@import './brand.css';
```

## Desenvolvimento

Os tokens são gerados com [Style Dictionary](https://styledictionary.com) a partir dos JSON em `src/`:

```text
src/
  core/        paleta e escalas
  semantic/    papéis
  components/  um diretório por componente
  themes/dark/ o que muda no tema escuro
  brand/       contrato de marca
  border/, colors/, spacing/, typography/  tokens legados
```

```bash
pnpm --filter @giro-ds/tokens build
```

O build gera o CSS, o SCSS, o JavaScript e o Dart (`scripts/build-dart.mjs`) de uma vez. Para mudar um valor, edite o JSON; os arquivos em `build/` não são editados à mão.

## Versões

As mudanças de cada versão estão no [changelog](https://giro.zanthusonline.com.br/changelog).

## Licença

© Zanthus. Todos os direitos reservados.
