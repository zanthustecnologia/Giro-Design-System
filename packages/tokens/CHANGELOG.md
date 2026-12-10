# @giro-ds/tokens

## [2.0.2] - 2026-09-15

> A versão 2.0.1 foi publicada por engano, sem a mudança abaixo, e está marcada como obsoleta no npm. Use a 2.0.2 ou mais nova.

### Correções

- **Foco:** o anel de foco (`color.focus.ring.default`) volta ao cinza `color.neutral.300`, no lugar da cor da marca.

## [2.0.0] - 2026-08-18

### Mudanças incompatíveis

- **Arquivo de entrada:** o `build/css/tokens.css` passa a ter só os tokens legados; os tokens semânticos e de componente vão para o `giro-tokens.css`.

#### Como migrar

**Arquivo de entrada:** importe o `giro-tokens.css`, que junta todas as camadas. O `tokens.css` sozinho não traz mais os tokens semânticos nem os de componente.

```css
/* antes */
@import '@giro-ds/tokens/build/css/tokens.css';
/* depois */
@import '@giro-ds/tokens/build/css/giro-tokens.css';
```

### Novidades

- **Arquivo de entrada:** adiciona o `build/css/giro-tokens.css`, com as camadas core, semântica e de componente.
- **Camadas:** cada camada também sai num arquivo próprio: `core.css`, `semantic.css` e `components.css`.
- **Tema escuro:** adiciona o tema escuro em `build/css/themes/dark.css`, ligado por `data-theme="dark"`.
- **SCSS:** adiciona as três camadas em SCSS: `build/scss/core.scss`, `semantic.scss` e `components.scss`.

## [1.2.0] - 2026-08-05

### Features

- **Tokens:** adiciona tokens de componente `toggleButton.*` para o novo componente `ToggleButton`.

## [1.1.0]

### Features

- **Tokens:** introduz arquitetura core/semantic/theme com tokens de border, color, motion, opacity, radius, shadow, size, spacing e typography
- **Tokens:** adiciona tema dark, tokens de componente (Avatar, Button, Calendar) e saída Dart para Flutter
- **Build:** novos outputs em `build-next/`: `core.css`, `semantic.css`, `components.css`, `themes/dark.css`, `tokens.scss`, `tokens.js` e `tokens.dart`

## 1.0.1

### Bug Fixes

- **Documentação:** adiciona arquivos README aos pacotes

## 1.0.0

### Features

- **Release Inicial:** lançamento do pacote `@giro-ds/tokens` com design tokens completos em CSS, SCSS e JavaScript gerados via Style Dictionary

## Histórico anterior (@zanthus/tokens)

O pacote foi migrado de `@zanthus/tokens` para `@giro-ds/tokens@1.0.0`.
Para consultar o histórico completo de versões anteriores, veja as tags Git com prefixo `@zanthus/`.
