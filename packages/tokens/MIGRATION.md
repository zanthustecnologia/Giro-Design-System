# Guia de migração: tokens legados → nova estrutura

Para produtos que usam a versão antiga dos tokens do Giro: importam `tokens.css` e usam variáveis como `--color-neutral-low-default`, `--color-brand-primary-default` ou `--spacing-16` no próprio CSS.

Este arquivo serve para pessoas e para assistentes de IA. A seção [Instruções para assistentes de IA](#instruções-para-assistentes-de-ia) resume as regras em formato direto.

## O que muda e o que não muda

- **Quase nada quebra.** Os tokens legados continuam publicados. A exceção é o `--color-feedback-success-700`, que mudou de cor: veja [Escala de sucesso](#escala-de-sucesso). Os componentes do `@giro-ds/react` já usam a nova estrutura internamente.
- **O que muda é o CSS do produto.** Trocar os tokens legados pelos semânticos faz o produto funcionar no tema escuro e com a marca do produto (whitelabel).
- **No tema claro, o visual fica igual**, exceto nos ajustes de acessibilidade listados em [Valores que mudam](#valores-que-mudam). Nos demais casos, o token semântico indicado tem o mesmo valor do legado que substitui.
- **Os tokens legados serão removidos numa versão major futura.** Migre antes disso.

## Passo a passo

### 1. Atualize os pacotes

Atualize `@giro-ds/tokens` e `@giro-ds/react` para a versão com a nova estrutura (veja o Changelog).

### 2. Troque o import

```css
/* antes */
@import '@giro-ds/tokens/build/css/tokens.css';

/* depois */
@import '@giro-ds/tokens/build/css/giro-tokens.css';
```

O `giro-tokens.css` inclui os tokens legados, então o produto continua funcionando antes de você trocar qualquer variável.

### 3. Encontre os usos legados

```bash
rg -n "var\(--(color-(neutral|brand|feedback)|spacing|border-(radius|width)|font-(size|weight|family))-" src
```

Procure também por valores fixos com as cores do Giro (`#3b45f2`, `#111119`, `#ffffff`…) e pelas variáveis SCSS (`$color-…`) e JS (`tokens.js`) legadas: elas têm valor fixo e não acompanham o tema.

### 4. Substitua pelo papel, não pelo valor

O mesmo token legado vira tokens diferentes conforme o uso. `--color-neutral-high-default` (branco) como fundo de card vira `--color-surface-default`; como texto sobre um botão azul, vira `--color-text-on-brand`. Use as tabelas abaixo pela coluna **Uso**.

### 5. Teste nos dois temas

Ative o tema escuro no `<html>` e navegue pelas telas migradas:

```js
document.documentElement.dataset.theme = 'dark';
```

Tudo o que continuar claro no tema escuro ainda usa token legado ou valor fixo.

### 6. Marca do produto (se for whitelabel)

Sobrescreva só o contrato de marca (`--color-brand-primary-100/300/400/500/600/700/on`, `--color-brand-secondary-…`, `--font-family-primary`), em `:root`, depois do Giro. Gere o arquivo na página Temas e marca do Hub (`/temas`; regras em `/fundamentos/temas`). Nunca sobrescreva tokens semânticos nem de componente.

## Valores que mudam

Para atender a WCAG 2.2 AA, alguns tokens semânticos ficaram mais escuros que o legado correspondente. Ao migrar, esses elementos mudam de cor de propósito:

| Uso | Antes (legado) | Depois (token novo) | Contraste |
| --- | --- | --- | --- |
| Placeholder e texto de ajuda | `--color-neutral-low-medium` #88898C | `--color-text-placeholder` #505255 | 3,5 → 7,8:1 |
| Texto e ícone de sucesso | `--color-feedback-success-dark` #0AB16B | `--color-text-success` / `--color-icon-success` #0C784B | 2,8 → 5,5:1 |
| Fundo forte de alerta (badge) | `--color-feedback-alert-default` #E81E42 | `--color-surface-alert-default` #B4052F | 4,4 → 7,0:1 com texto branco |
| Texto sobre fundo forte de sucesso | branco | `--color-text-on-success` #111119 | 1,5 → 12,1:1 |

O anel de foco dos componentes também passou a `--color-focus-ring-default` (#88898C, 3,5:1).

## Escala de sucesso

As quatro escalas de cor (primária, secundária, sucesso e alerta) têm os mesmos tons, de `100` a `700`. Para isso, o `--color-feedback-success-700` **mudou de cor**: era #0AB16B e passou a #0A4D33, bem mais escuro. O nome continua o mesmo, então nada avisa no build.

**Como migrar**, se o CSS do produto usa `--color-feedback-success-700` direto:

| Uso | Troque por |
| --- | --- |
| Texto de sucesso | `--color-text-success` |
| Ícone de sucesso | `--color-icon-success` |
| Borda de sucesso | `--color-border-success` |
| Fundo forte de sucesso | `--color-surface-success-default` |

Quem usa os tokens semânticos ou os componentes do `@giro-ds/react` não precisa mudar nada. O legado `--color-feedback-success-dark` continua #0AB16B.

## Tabelas de equivalência

### Cores

| Token legado | Uso | Token novo |
| --- | --- | --- |
| `--color-neutral-low-default` | Texto principal | `--color-text-primary` |
| `--color-neutral-low-default` | Ícone principal | `--color-icon-primary` |
| `--color-neutral-low-default` | Fundo escuro de tooltip ou superfície invertida | `--color-surface-inverse` |
| `--color-neutral-low-default` | Fundo de overlay atrás de modal | `--color-scrim` |
| `--color-neutral-low-dark` | Texto secundário | `--color-text-secondary` |
| `--color-neutral-low-dark` | Ícone secundário | `--color-icon-secondary` |
| `--color-neutral-low-dark` | Fundo de tooltip ou toast | `--color-surface-inverse-subtle` |
| `--color-neutral-low-medium` | Placeholder, texto de ajuda | `--color-text-placeholder` |
| `--color-neutral-low-medium` | Borda de controle (input, checkbox, radio) | `--color-border-strong` |
| `--color-neutral-low-light` | Texto desabilitado | `--color-text-disabled` |
| `--color-neutral-low-light` | Ícone desabilitado | `--color-icon-disabled` |
| `--color-neutral-high-default` | Fundo da página | `--color-background-default` |
| `--color-neutral-high-default` | Fundo de card, painel, campo, menu | `--color-surface-default` |
| `--color-neutral-high-default` | Texto sobre cor de marca (botão primário) | `--color-text-on-brand` |
| `--color-neutral-high-default` | Texto ou ícone sobre fundo escuro | `--color-text-inverse` / `--color-icon-inverse` |
| `--color-neutral-high-light` | Fundo de área ou seção | `--color-background-subtle` |
| `--color-neutral-high-light` | Fundo leve, hover de linha | `--color-surface-subtle` |
| `--color-neutral-high-medium` | Fundo rebaixado, hover de item | `--color-surface-sunken` |
| `--color-neutral-high-medium` | Divisória, borda discreta | `--color-border-subtle` |
| `--color-neutral-high-medium` | Borda de controle desabilitado | `--color-border-disabled` |
| `--color-neutral-high-dark` | Borda padrão (card, tabela, campo) | `--color-border-default` |
| `--color-neutral-high-dark` | Fundo em estado pressionado | `--color-surface-pressed` |
| `--color-neutral-high-dark` | Fundo de ação desabilitada | `--color-interactive-primary-disabled` |
| `--color-brand-primary-default` | Fundo de ação (botão primário) | `--color-interactive-primary-default` |
| `--color-brand-primary-default` | Fundo de destaque de marca, não clicável | `--color-surface-brand-default` |
| `--color-brand-primary-default` | Texto ou link de marca | `--color-text-brand` |
| `--color-brand-primary-default` | Ícone de marca | `--color-icon-brand` |
| `--color-brand-primary-default` | Borda de marca, campo em foco | `--color-border-brand` |
| `--color-brand-primary-medium` | Hover de ação primária | `--color-interactive-primary-hover` |
| `--color-brand-primary-dark` | Ação primária pressionada | `--color-interactive-primary-pressed` |
| `--color-brand-primary-light` | Fundo suave de marca (chip, callout, seleção) | `--color-surface-brand-subtle` |
| `--color-brand-secondary-default` | Fundo de ação secundária | `--color-interactive-secondary-default` |
| `--color-brand-secondary-medium` | Hover de ação secundária | `--color-interactive-secondary-hover` |
| `--color-brand-secondary-dark` | Ação secundária pressionada | `--color-interactive-secondary-pressed` |
| `--color-feedback-success-default` | Fundo forte de sucesso | `--color-surface-success-default` |
| `--color-feedback-success-default` | Borda de sucesso | `--color-border-success` |
| `--color-feedback-success-dark` | Texto de sucesso | `--color-text-success` |
| `--color-feedback-success-dark` | Ícone de sucesso | `--color-icon-success` |
| `--color-feedback-success-medium` | Ícone de sucesso sobre fundo escuro | `--color-icon-on-inverse-success` |
| `--color-feedback-success-light` | Fundo suave de sucesso | `--color-surface-success-subtle` |
| `--color-feedback-alert-default` | Fundo forte de alerta | `--color-surface-alert-default` |
| `--color-feedback-alert-default` | Borda de erro | `--color-border-alert` |
| `--color-feedback-alert-default` | Ação destrutiva | `--color-interactive-alert-default` |
| `--color-feedback-alert-dark` | Texto de erro | `--color-text-alert` |
| `--color-feedback-alert-dark` | Ícone de erro | `--color-icon-alert` |
| `--color-feedback-alert-medium` | Ícone de alerta sobre fundo escuro | `--color-icon-on-inverse-alert` |
| `--color-feedback-alert-light` | Fundo suave de alerta | `--color-surface-alert-subtle` |

Sem equivalente semântico: `--color-brand-secondary-light`. Fale com o time do design system antes de usar.

### Espaçamento

Escolha a família pela intenção: `inset` para padding de componentes, `container` para padding de cards, modais e seções, `gap` entre irmãos em flex ou grid, `stack` entre blocos empilhados.

| Token legado | Uso | Token novo |
| --- | --- | --- |
| `--spacing-0` | Zerar espaço | `0` |
| `--spacing-4` | Padding / gap / pilha | `--space-inset-2xs` / `--space-gap-2xs` / `--space-stack-2xs` |
| `--spacing-8` | Padding / gap / pilha | `--space-inset-xs` / `--space-gap-xs` / `--space-stack-xs` |
| `--spacing-12` | Padding / gap / pilha | `--space-inset-sm` / `--space-gap-sm` / `--space-stack-sm` |
| `--spacing-16` | Padding de componente / gap / pilha | `--space-inset-md` / `--space-gap-md` / `--space-stack-md` |
| `--spacing-16` | Padding de card ou container | `--space-container-sm` |
| `--spacing-24` | Padding de componente / gap / pilha | `--space-inset-lg` / `--space-gap-lg` / `--space-stack-lg` |
| `--spacing-24` | Padding de card, modal ou drawer | `--space-container-md` |
| `--spacing-32` | Padding de componente / gap / pilha | `--space-inset-xl` / `--space-gap-xl` / `--space-stack-xl` |
| `--spacing-32` | Padding de container | `--space-container-lg` |
| `--spacing-40` | Pilha / container | `--space-stack-2xl` / `--space-container-xl` |
| `--spacing-48` | Padding de container | `--space-container-2xl` |

Sem equivalente semântico: `--spacing-56` a `--spacing-200`. Use só em layout de página e registre a necessidade com o design system.

### Raio

| Token legado | Uso | Token novo |
| --- | --- | --- |
| `--border-radius-none` | Sem arredondamento | `0` |
| `--border-radius-4` | Elementos compactos | `--radius-xs` |
| `--border-radius-8` | Componentes pequenos (botão, campo) | `--radius-sm` |
| `--border-radius-12` | Componentes médios | `--radius-md` |
| `--border-radius-16` | Cards e modais | `--radius-lg` |
| `--border-radius-24` | Superfícies grandes | `--radius-xl` |
| `--border-radius-pill` | Pílula (chip, badge) | `--radius-full` |
| `--border-radius-circular` | Círculo (avatar) | `--radius-round` |

### Borda

| Token legado | Uso | Token novo |
| --- | --- | --- |
| `--border-width-none` | Sem borda | `0` |
| `--border-width-1` | Borda padrão | `--border-width-default` |
| `--border-width-2` | Borda de ênfase ou seleção | `--border-width-medium` |
| `--border-width-2` | Anel de foco | `--border-width-focus` |
| `--border-width-4` | Borda forte | `--border-width-strong` |

Sem equivalente semântico: `--border-width-6`, `--border-width-8` e `--border-width-12`.

### Tipografia

Combine tamanho, altura de linha e peso do mesmo papel: `--font-size-body-md` com `--font-line-height-body-md` e `--font-weight-body`.

| Token legado | Uso | Token novo |
| --- | --- | --- |
| `--font-family-primary` | Texto | `--font-family-body` |
| `--font-family-primary` | Títulos | `--font-family-heading` |
| `--font-size-12` | Caption, badge, texto de apoio | `--font-size-label-sm` |
| `--font-size-14` | Texto corrido pequeno | `--font-size-body-sm` |
| `--font-size-14` | Rótulo de campo | `--font-size-label-md` |
| `--font-size-16` | Texto corrido | `--font-size-body-md` |
| `--font-size-16` | Rótulo grande, botão | `--font-size-label-lg` |
| `--font-size-18` | Texto corrido grande / título pequeno | `--font-size-body-lg` / `--font-size-title-sm` |
| `--font-size-20` | Título de seção | `--font-size-title-md` |
| `--font-size-24` | Título de card ou modal | `--font-size-title-lg` |
| `--font-size-28` | Título de página | `--font-size-heading-sm` |
| `--font-size-32` | Título de página | `--font-size-heading-md` |
| `--font-size-40` | Título principal | `--font-size-heading-lg` |
| `--font-size-48` | Destaque | `--font-size-display-sm` |
| `--font-size-64` | Destaque | `--font-size-display-md` |
| `--font-size-96` | Destaque | `--font-size-display-lg` |
| `--font-weight-regular` | Texto corrido | `--font-weight-body` |
| `--font-weight-medium` | Rótulo / título | `--font-weight-label` / `--font-weight-title` |
| `--font-weight-bold` | Título em destaque | `--font-weight-title-strong` |
| `--font-weight-bold` | Cabeçalho de tabela, rótulo em destaque | `--font-weight-label-strong` |
| `--font-weight-bold` | Título de página / destaque | `--font-weight-heading` / `--font-weight-display` |

## Instruções para assistentes de IA

Você está migrando o CSS de um produto dos tokens legados do Giro Design System para os tokens semânticos. Siga estas regras:

1. **Escopo.** Altere só estilos do produto: CSS, SCSS, CSS Modules, styled-components e estilos inline. Não altere `node_modules` nem os componentes do `@giro-ds/react`.
2. **Import.** Troque `@giro-ds/tokens/build/css/tokens.css` por `@giro-ds/tokens/build/css/giro-tokens.css`.
3. **Decida pelo papel, não pelo valor.** Para cada `var(--legado)`, olhe a propriedade CSS e o elemento, e use a linha da tabela cuja coluna **Uso** corresponde:
   - `background` / `background-color` → `--color-background-*` (página), `--color-surface-*` (componentes e painéis) ou `--color-interactive-*` (ações clicáveis);
   - `color` → `--color-text-*`; `fill` / `stroke` e cor de ícone → `--color-icon-*`;
   - `border-color` → `--color-border-*`; `outline` de foco → `--color-focus-ring-default` com `--border-width-focus`;
   - `padding` → `--space-inset-*` (componente) ou `--space-container-*` (card, modal, seção); `gap` → `--space-gap-*`; `margin` entre blocos empilhados → `--space-stack-*`;
   - `border-radius` → `--radius-*`; `border-width` → `--border-width-*`; `font-*` → `--font-*` do mesmo papel.
4. **Valores fixos** iguais às cores do Giro (`#3b45f2`, `#111119`, `#ffffff`, `#505255`…) seguem a mesma regra: troque pelo token semântico do papel.
5. **Variáveis SCSS (`$color-…`, `$spacing-…`) e JS (`tokens.js`) legadas** têm valor fixo: troque por `var(--token-semântico)` sempre que a propriedade for de CSS.
6. **Não use tokens core** (`--color-neutral-900`, `--color-brand-primary-500`, `--spacing-16`…) no CSS do produto, e **não sobrescreva** tokens semânticos nem de componente. A única sobrescrita permitida é o contrato de marca em `:root`.
7. **Sem equivalente:** se nenhuma linha da tabela corresponde ao uso, mantenha o token legado e marque com `/* TODO giro-migration: sem token semântico para <uso> */`. Não invente nomes de tokens.
8. **Ao final,** liste os arquivos alterados, os TODOs deixados e as telas que precisam de teste visual nos temas claro e escuro.
