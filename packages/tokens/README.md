# @giro-ds/tokens

Design tokens do Zanthus Design System. Valores de design fundamentais (cores, espaçamentos, tipografia, bordas, etc.) disponíveis em múltiplos formatos.

## 📦 Instalação

```bash
npm install @giro-ds/tokens
# ou
yarn add @giro-ds/tokens
# ou
pnpm add @giro-ds/tokens
```

## 🎨 O que são Design Tokens?

Design tokens são valores de design reutilizáveis que garantem consistência visual em todo o sistema. Incluem cores, espaçamentos, tipografia, bordas e outros elementos fundamentais.

## 📚 Tokens Disponíveis

### Cores

#### Brand (Marca)
- **Primary:** `default`, `dark`, `medium`, `light`
- **Secondary:** `default`, `dark`, `medium`, `light`

#### Feedback
- **Alert:** `default`, `dark`, `medium`, `light`
- **Success:** `default`, `dark`, `medium`, `light`

#### Neutral
- **Low:** `default`, `dark`, `medium`, `light`
- **High:** `default`, `dark`, `medium`, `light`

### Espaçamento
`0`, `4`, `8`, `12`, `16`, `24`, `32`, `40`, `48`, `56`, `64`, `80`, `120`, `160`, `200` (em pixels)

### Tipografia
- **Font Family:** `primary` (Figtree)
- **Font Size:** `12`, `14`, `16`, `18`, `20`, `24`, `28`, `32`, `40`, `48`, `64`, `96`, `inherit`
- **Font Weight:** `regular` (400), `medium` (500), `bold` (700)

### Bordas
- **Border Radius:** `4`, `8`, `12`, `16`, `24`, `none`, `pill`, `circular`
- **Border Width:** `1`, `2`, `4`, `6`, `8`, `12`, `none`

## 🚀 Uso

Os tokens estão disponíveis em três formatos diferentes. Escolha o que melhor se adequa ao seu projeto:

### 1. JavaScript/TypeScript

```javascript
import {
  ColorBrandPrimaryDefault,
  Spacing16,
  FontSize14,
  BorderRadius8
} from '@giro-ds/tokens/build/js/tokens.js';

const styles = {
  backgroundColor: ColorBrandPrimaryDefault,
  padding: Spacing16,
  fontSize: FontSize14,
  borderRadius: BorderRadius8
};
```

### 2. SCSS

```scss
@use '@giro-ds/tokens/build/scss/tokens.scss' as tokens;

.my-component {
  background-color: tokens.$color-brand-primary-default;
  padding: tokens.$spacing-16;
  font-size: tokens.$font-size-14;
  border-radius: tokens.$border-radius-8;
}
```

### 3. CSS (Custom Properties)

```css
@import '@giro-ds/tokens/build/css/tokens.css';

.my-component {
  background-color: var(--color-brand-primary-default);
  padding: var(--spacing-16);
  font-size: var(--font-size-14);
  border-radius: var(--border-radius-8);
}
```

## 🏷️ Marca do produto (whitelabel)

O design system entrega a marca Giro como padrão. Cada produto aplica a sua marca sobrescrevendo **somente os tokens core de marca** (cores e família tipográfica); tokens semânticos, de componente e o tema escuro acompanham sozinhos.

**Versão do contrato: 2** (cores e família tipográfica). A versão 2 incluiu o tom `600`, usado no hover. Quando a lista de tokens abaixo mudar, a versão sobe e os arquivos de marca precisam ser gerados de novo.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';

/* Marca do produto — sempre depois do import do Giro */
:root {
  --color-brand-primary-100: #FFE3CC;
  --color-brand-primary-300: #FF8A3D;
  --color-brand-primary-500: #F25C05;
  --color-brand-primary-600: #D94C00;
  --color-brand-primary-700: #A63B00;
  --color-brand-primary-on: #FFFFFF;

  --color-brand-secondary-100: #EEFFD8;
  --color-brand-secondary-300: #D3FF9A;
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
| `300` | Tom claro: texto, ícone e borda de marca no tema escuro |
| `500` | Cor principal: ação primária; texto, ícone e borda de marca no tema claro |
| `600` | Hover da ação (um pouco mais escuro que o `500`) |
| `700` | Tom escuro: pressionado; fundo suave de marca no tema escuro |
| `on` | Texto e ícone sobre a cor (botão, chip, switch) |
| `--font-family-primary` | Família tipográfica de todos os componentes (opcional; padrão Figtree) |

### Regras

- Sobrescreva em `:root`. Os tokens semânticos e de componente são resolvidos em `:root`; sobrescrever em `body` ou num wrapper não tem efeito.
- Sobrescreva só a lista acima. Não sobrescreva tokens semânticos (`--color-interactive-*`, `--color-text-brand` etc.) nem de componente: eles deixariam de seguir o tema escuro.
- Os 5 tons precisam respeitar a ordem de claridade: `100` mais claro → `700` mais escuro.
- `on` precisa de contraste mínimo de 4,5:1 sobre `500`, `600` e `700`, os fundos em que ele aparece. Para marcas claras, use um `on` escuro.
- O `300` precisa de 4,5:1 sobre o fundo do tema escuro, porque vira texto de marca.
- Os nomes legados de cor (`--color-brand-primary-default` etc.) não fazem parte do contrato.
- A fonte precisa ter os pesos 400, 500 e 700, e o produto é responsável por carregá-la (Google Fonts ou `@font-face` próprio).

### Gerar o arquivo da marca

Use a página **Temas e marca** do Hub (`/temas`; no repositório, `pnpm hub`), botão **Marca**:

1. Informe a cor principal (`500`) de cada escala e clique em **Gerar a partir do 500**; ajuste os tons se precisar. Um `brand.json` do contrato 1 ganha o `600` gerado a partir do `500` ao ser importado.
2. Se quiser, escolha a família tipográfica (lista do Google Fonts ou nome livre; desmarque o Google Fonts se o produto hospeda a fonte).
3. Confira os componentes nos temas claro e escuro e o painel de contraste.
4. Baixe os arquivos:
   - `brand.css`: vai para o produto, importado logo depois do Giro. O cabeçalho traz a versão do contrato, a versão do `@giro-ds/tokens` e, se houver, os avisos de contraste. Com fonte do Google Fonts, o próprio arquivo já faz o `@import` dela.
   - `brand.json`: guarda a configuração. Use **Importar brand.json** para reabrir a marca e ajustar depois.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';
@import './brand.css';
```

## 📂 Estrutura de Arquivos

```
build/
├── css/
│   └── tokens.css          # CSS Custom Properties
├── js/
│   └── tokens.js           # JavaScript/TypeScript exports
└── scss/
    └── tokens.scss         # SCSS variables
```

## 🛠️ Desenvolvimento

Este pacote utiliza [Style Dictionary](https://amzn.github.io/style-dictionary/) para gerar os tokens a partir dos arquivos fonte em JSON.

### Arquivos Fonte

```
src/
├── border/
│   ├── border-radius.json
│   └── border-width.json
├── colors/
│   ├── brand-colors.json
│   ├── feedback-colors.json
│   └── neutral-colors.json
├── spacing/
│   └── spacing.json
├── typography/
│   ├── font-family.json
│   ├── font-size.json
│   └── font-weight.json
└── z-index/
```

### Build

Para regenerar os tokens:

```bash
pnpm build
```

## 💡 Convenção de Nomenclatura

Os tokens seguem a convenção kebab-case (no CSS/SCSS) e PascalCase (no JavaScript):

- **CSS/SCSS:** `$color-brand-primary-default` ou `--color-brand-primary-default`
- **JavaScript:** `ColorBrandPrimaryDefault`

## 🎯 Exemplos de Uso Comum

### Exemplo 1: React Component com CSS Modules

```tsx
// Button.module.scss
@use '@giro-ds/tokens/build/scss/tokens.scss' as tokens;

.button {
  background: tokens.$color-brand-primary-default;
  color: tokens.$color-neutral-high-default;
  padding: tokens.$spacing-12 tokens.$spacing-24;
  border-radius: tokens.$border-radius-8;
  font-size: tokens.$font-size-16;
  font-weight: tokens.$font-weight-medium;
}
```

### Exemplo 2: Styled Components

```tsx
import styled from 'styled-components';
import {
  ColorBrandPrimaryDefault,
  Spacing12,
  BorderRadius8
} from '@giro-ds/tokens/build/js/tokens.js';

const Button = styled.button`
  background: ${ColorBrandPrimaryDefault};
  padding: ${Spacing12};
  border-radius: ${BorderRadius8};
`;
```

### Exemplo 3: CSS Global

```css
@import '@giro-ds/tokens/build/css/tokens.css';

:root {
  /* Os tokens já estão disponíveis como custom properties */
}

body {
  font-family: var(--font-family-primary);
  font-size: var(--font-size-16);
  color: var(--color-neutral-low-default);
}
```

## 📄 Licença

Consulte o arquivo LICENSE na raiz do projeto.

## 🤝 Contribuindo

Para adicionar ou modificar tokens, edite os arquivos JSON em `src/` e execute `pnpm build` para regenerar os arquivos de saída.
