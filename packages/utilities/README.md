# @giro-ds/utilities

Classes utilitárias de CSS do Giro, o design system da Zanthus: espaçamento, gap, cor, borda, tipografia, flex, grid, display, tamanho, posição e opacidade, com variantes por breakpoint.

> As classes usam os tokens legados do Giro, com o valor do tema claro escrito no CSS. Elas não acompanham o tema escuro nem a marca do produto. Para isso, use os tokens semânticos do [`@giro-ds/tokens`](https://www.npmjs.com/package/@giro-ds/tokens) no CSS do produto.

## Instalação

```bash
pnpm add @giro-ds/utilities
# ou npm install / yarn add
```

## Uso

```js
import '@giro-ds/utilities';                    // giro.css, com source map
import '@giro-ds/utilities/css/giro.min.css';   // minificado, para produção
```

Ou no CSS:

```css
@import '@giro-ds/utilities/css/giro.min.css';
```

## Classes

| Grupo | Classes | Valores |
| --- | --- | --- |
| Espaçamento | `m-*`, `mt-*`, `mb-*`, `ml-*`, `mr-*`, `mx-*`, `my-*` e o mesmo com `p` | 0, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 80, 120, 160, 200 (px) |
| Gap | `gap-*`, `gap-x-*`, `gap-y-*` e `gap-default` | Os mesmos do espaçamento |
| Cor | `bg-*`, `text-*`, `border-*` | `brand-primary`, `brand-secondary`, `neutral-low`, `neutral-high`, `feedback-alert`, `feedback-success`, cada um com `default`, `dark`, `medium` e `light` |
| Raio | `rounded-*`, com lados (`-t-`, `-tl-`…) | none, 4, 8, 12, 16, 24, pill, circular |
| Borda | `border-*`, com lados (`-t-`, `-x-`…) | 0, 1, 2, 4, 6, 8, 12 |
| Tipografia | `text-12` a `text-96`, `font-regular`, `font-medium`, `font-bold`, alinhamento, caixa e sublinhado | |
| Flex | `flex`, `flex-row`, `flex-col`, `flex-wrap`, `justify-*`, `items-*`, `self-*`, `grow`, `shrink` | |
| Grid | `grid`, `grid-cols-1` a `12`, `grid-rows-1` a `6`, `col-span-*`, `row-span-*`, `place-*` | |
| Display | `block`, `inline-block`, `inline`, `hidden`, `visible`, `invisible`, `overflow-*` | |
| Tamanho | `w-*`, `h-*`, `min-w-*`, `max-w-*`, `min-h-*`, `max-h-*` | Os do espaçamento, mais `auto`, `full`, `screen`, `min`, `max`, `fit` |
| Posição | `static`, `relative`, `absolute`, `fixed`, `sticky`, `top-*`, `right-*`, `bottom-*`, `left-*`, `inset-*` | Os do espaçamento, mais `auto`, `full`, `half` |
| Opacidade | `opacity-0` a `opacity-100` | 0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100 |

## Breakpoints

Toda classe tem uma variante por breakpoint, com o prefixo do tamanho mínimo da tela:

| Prefixo | A partir de |
| --- | --- |
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |
| `xl:` | 1280px |
| `2xl:` | 1536px |

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-default p-16 md:p-24">
  …
</div>
```

O `gap-default` cresce com a tela: 16px, depois 24, 32, 40, 48 e 56px a partir do `2xl`.

## Desenvolvimento

O código fonte é SCSS, em `src/scss/`, um arquivo por grupo.

```bash
pnpm --filter @giro-ds/utilities build       # giro.css com source map
pnpm --filter @giro-ds/utilities build:min   # giro.min.css
pnpm --filter @giro-ds/utilities build:all   # os dois
```

## Versões

As mudanças de cada versão estão no [changelog](https://giro.zanthusonline.com.br/changelog).

## Licença

© Zanthus. Todos os direitos reservados.
