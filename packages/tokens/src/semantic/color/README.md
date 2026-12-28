# Semantic Colors

Tokens que mapeiam a fundação cromática em papéis de uso na interface.

---

## Background

Plano de fundo estrutural da interface — páginas e seções amplas.

| Token | Alias | Descrição |
| --- | --- | --- |
| `background.default` | `color.neutral.0` | Fundo base |
| `background.subtle` | `color.neutral.100` | Fundo levemente rebaixado |
| `background.inverse` | `color.neutral.900` | Fundo invertido |
| `background.brand.subtle` | `color.brand.primary.100` | Fundo de marca suave |
| `background.success.subtle` | `color.feedback.success.100` | Fundo de sucesso suave |
| `background.alert.subtle` | `color.feedback.alert.100` | Fundo de alerta suave |

---

## Surface

Camadas de conteúdo sobre o background — cards, modais, drawers, painéis.

| Token | Alias | Descrição |
| --- | --- | --- |
| `surface.default` | `color.neutral.0` | Superfície base |
| `surface.subtle` | `color.neutral.100` | Superfície leve |
| `surface.sunken` | `color.neutral.200` | Superfície rebaixada |
| `surface.pressed` | `color.neutral.300` | Superfície em estado pressionado |
| `surface.inverse` | `color.neutral.900` | Superfície invertida |
| `surface.inverseSubtle` | `color.neutral.800` | Superfície invertida suave (tooltips, toasts) |
| `surface.brand.default` | `color.brand.primary.500` | Superfície de marca |
| `surface.brand.subtle` | `color.brand.primary.100` | Superfície de marca suave |
| `surface.success.default` | `color.feedback.success.500` | Superfície de sucesso |
| `surface.success.subtle` | `color.feedback.success.100` | Superfície de sucesso suave |
| `surface.alert.default` | `color.feedback.alert.700` | Superfície de alerta |
| `surface.alert.subtle` | `color.feedback.alert.100` | Superfície de alerta suave |

---

## Text

Conteúdo textual da interface.

| Token | Alias | Descrição |
| --- | --- | --- |
| `text.primary` | `color.neutral.900` | Texto principal |
| `text.secondary` | `color.neutral.800` | Texto secundário |
| `text.placeholder` | `color.neutral.800` | Texto auxiliar ou placeholder |
| `text.disabled` | `color.neutral.600` | Texto desativado |
| `text.inverse` | `color.neutral.0` | Texto sobre fundo invertido |
| `text.brand` | `color.brand.primary.500` | Texto de marca |
| `text.onBrand` | `color.brand.primary.on` | Texto sobre surface de marca |
| `text.onSecondary` | `color.brand.secondary.on` | Texto sobre surface secundária |
| `text.success` | `color.feedback.success.600` | Texto contextual positivo |
| `text.onSuccess` | `color.neutral.900` | Texto sobre surface de sucesso |
| `text.alert` | `color.feedback.alert.700` | Texto contextual de alerta |
| `text.onAlert` | `color.neutral.0` | Texto sobre surface de alerta |

---

## Icon

Espelha a hierarquia de `text`.

| Token | Alias | Descrição |
| --- | --- | --- |
| `icon.primary` | `color.neutral.900` | Ícone principal |
| `icon.secondary` | `color.neutral.800` | Ícone secundário |
| `icon.disabled` | `color.neutral.600` | Ícone desativado |
| `icon.inverse` | `color.neutral.0` | Ícone sobre fundo invertido |
| `icon.brand` | `color.brand.primary.500` | Ícone de marca |
| `icon.onBrand` | `color.brand.primary.on` | Ícone sobre surface de marca |
| `icon.onSecondary` | `color.brand.secondary.on` | Ícone sobre surface secundária |
| `icon.success` | `color.feedback.success.600` | Ícone contextual positivo |
| `icon.onSuccess` | `color.neutral.900` | Ícone sobre surface de sucesso |
| `icon.alert` | `color.feedback.alert.700` | Ícone contextual de alerta |
| `icon.onAlert` | `color.neutral.0` | Ícone sobre surface de alerta |
| `icon.onInverse.brand` | `color.brand.primary.300` | Ícone de marca sobre surface invertida |
| `icon.onInverse.success` | `color.feedback.success.300` | Ícone positivo sobre surface invertida |
| `icon.onInverse.alert` | `color.feedback.alert.300` | Ícone de alerta sobre surface invertida |

---

## Border

Contornos e separações estruturais.

| Token | Alias | Descrição |
| --- | --- | --- |
| `border.subtle` | `color.neutral.200` | Borda muito leve |
| `border.default` | `color.neutral.300` | Borda padrão |
| `border.strong` | `color.neutral.700` | Borda enfatizada |
| `border.disabled` | `color.neutral.200` | Borda de estado desativado |
| `border.inverse` | `color.neutral.0` | Borda sobre fundo invertido |
| `border.brand` | `color.brand.primary.500` | Borda de marca |
| `border.success` | `color.feedback.success.500` | Borda contextual positiva |
| `border.alert` | `color.feedback.alert.500` | Borda contextual de alerta |

---

## Interactive

Cor de ação e estados interativos.

| Token | Alias | Descrição |
| --- | --- | --- |
| `interactive.primary.default` | `color.brand.primary.500` | Ação primária |
| `interactive.primary.hover` | `color.brand.primary.600` | Ação primária — hover |
| `interactive.primary.pressed` | `color.brand.primary.700` | Ação primária — pressed |
| `interactive.primary.disabled` | `color.neutral.300` | Ação primária — desativada |
| `interactive.secondary.default` | `color.brand.secondary.500` | Ação secundária |
| `interactive.secondary.hover` | `color.brand.secondary.600` | Ação secundária — hover |
| `interactive.secondary.pressed` | `color.brand.secondary.700` | Ação secundária — pressed |
| `interactive.secondary.disabled` | `color.neutral.300` | Ação secundária — desativada |
| `interactive.alert.default` | `color.feedback.alert.500` | Ação destrutiva |
| `interactive.alert.hover` | `color.feedback.alert.300` | Ação destrutiva — hover |
| `interactive.alert.pressed` | `color.feedback.alert.700` | Ação destrutiva — pressed |
| `interactive.alert.disabled` | `color.neutral.300` | Ação destrutiva — desativada |

No tema escuro, a ação primária sobe um tom: `default` usa o `color.brand.primary.400`, `hover` o `500` e `pressed` o `600`. O `500` fica com 2,97:1 sobre o fundo escuro, abaixo dos 3:1 que um controle precisa; o `400` fica com 3,73:1 e mantém o texto `on` a 5,04:1.

---

## Focus

Indicador de foco visível.

| Token | Alias | Descrição |
| --- | --- | --- |
| `focus.ring.default` | `color.neutral.700` | Foco padrão |
| `focus.ring.inverse` | `color.neutral.0` | Foco sobre fundo invertido |

---

## Scrim

Camada que bloqueia o conteúdo de fundo (overlay de modal, dialog, drawer). Usada com `opacity.scrim`.

| Token | Alias | Descrição |
| --- | --- | --- |
| `scrim` | `color.neutral.900` | Fundo de bloqueio — escuro em todos os temas |

---

## Tema escuro

Os valores do tema escuro ficam em `src/themes/dark/` e sobrescrevem apenas tokens semânticos de cor.

- **Ativação:** `data-theme="dark"` no elemento `<html>`. Os tokens de componente são declarados em `:root` e resolvem as referências ali, por isso o atributo precisa estar na raiz do documento.
- **Entry point:** `giro-tokens.css` já inclui `themes/dark.css`; sem o atributo, nada muda.
- **Elementos nativos:** `giro-tokens.css` também inclui `themes/color-scheme.css` (mantido à mão), que define `color-scheme: dark` junto com o atributo. Barras de rolagem, campos de data e cor e preenchimento automático do navegador acompanham o tema.
- **Barras de rolagem dos componentes:** finas, com `color.border.strong` no indicador (token `<componente>.scrollbar.thumb`).
- **Ação primária:** sobe um tom em relação ao claro (`primary.400`, hover `primary.500`, pressed `primary.600`), com conteúdo `onBrand` (`brand.primary.on`, branco por padrão).
- **Camadas neutras:** espelham a escada do tema claro com passos curtos a partir do fundo `neutral.900`: `surface.subtle`/`background.subtle` → `neutral.875`, `surface.sunken` e `border.subtle`/`border.disabled` → `neutral.850`, `surface.pressed` e `border.default` → `neutral.825`, `border.strong` → `neutral.700`. Os tons 825/850/875 existem só para o tema escuro.
- **Scrim** não muda entre temas.
- **Sucesso suave** usa `color.feedback.success.700`, como a marca e o alerta usam o `700` delas.

---

## Contraste

Valores ajustados para atender a WCAG 2.2 AA no tema claro (texto 4,5:1; foco e ícones 3:1):

- `focus.ring.default` → `neutral.700` (3,5:1 sobre branco).
- `text.success` e `icon.success` → `feedback.success.600` (#0C784B), tom criado para texto e ícone (5,5:1 sobre branco; 4,7:1 sobre `surface.success.subtle`).
- `text.onSuccess` e `icon.onSuccess` → `neutral.900`: conteúdo escuro sobre o verde claro de `surface.success.default` (12,1:1).
- `surface.alert.default` → `feedback.alert.700`: o texto branco passa de 4,4:1 para 7,0:1.
- `text.placeholder` → `neutral.800` (7,8:1). Também usado em textos de ajuda.

---

## Regras

- Componentes consomem tokens semânticos — nunca tokens core diretamente.
- `background` é para estrutura de página; `surface` é para elementos sobre ela.
- Tokens `on*` são exclusivos para conteúdo sobre superfícies coloridas sólidas.
- Foco é família própria — não usar `border` para representar foco.
