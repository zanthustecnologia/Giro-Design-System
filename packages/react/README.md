# @giro-ds/react

Os componentes React do Giro, o design system da Zanthus. Seguem os tokens do `@giro-ds/tokens`, por isso acompanham o tema escuro e a marca do produto sem CSS a mais.

Documentação completa: [giro.zanthusonline.com.br](https://giro.zanthusonline.com.br/componentes) · Exemplos ao vivo: [Storybook](https://giro.zanthusonline.com.br/storybook/)

## Instalação

Precisa do React 18 ou mais novo.

```bash
pnpm add @giro-ds/react @giro-ds/tokens
# ou npm install / yarn add
```

## Uso

Carregue os estilos uma vez, no arquivo de entrada da aplicação. O `giro-tokens.css` já traz a fonte Figtree e o tema escuro.

```tsx
// main.tsx
import '@giro-ds/tokens/build/css/giro-tokens.css';
import '@giro-ds/react/dist/styles.css';
```

Depois, importe os componentes que o produto usa:

```tsx
import { Button, TextField } from '@giro-ds/react';

export function Entrar() {
  return (
    <form>
      <TextField label="E-mail" type="email" placeholder="nome@empresa.com.br" />
      <Button variant="filled" type="submit">Entrar</Button>
    </form>
  );
}
```

No CSS do produto, use os tokens semânticos (`var(--color-text-primary)`, `var(--space-gap-md)`…), não valores fixos. Assim a tela acompanha o tema e a marca.

### Tema escuro

O tema escuro liga com `data-theme="dark"` no elemento `<html>`.

### Marca do produto

A marca entra sobrescrevendo os tokens core da marca, num arquivo importado depois do Giro. O [Playground de temas](https://giro.zanthusonline.com.br/temas) gera esse arquivo. As regras estão no [README do `@giro-ds/tokens`](https://www.npmjs.com/package/@giro-ds/tokens).

## Componentes

Avatar, Badge, Button, Calendar, Callout, Card, Checkbox, Chips, Container, DatePicker, Dialog, Drawer, FileUpload, Filter, ListItem, Menu, Modal, Popover, Quantity, Radio, Search, Select, Switch, TableV2, TextArea, TextField, Toast, ToggleButton, Tooltip, VerificationCode e VirtualKeyboard.

Cada componente também é exportado com o prefixo `G_` (`G_Button`), para quando o nome colide com outro do produto. Os tipos das props seguem o nome do componente (`ButtonProps`).

Quando usar cada um, as props e os exemplos estão na página de [Componentes](https://giro.zanthusonline.com.br/componentes) do Hub.

## Usar com IA

O [`@giro-ds/mcp`](https://www.npmjs.com/package/@giro-ds/mcp) dá aos assistentes de IA (Copilot, Cursor, Claude) as props de cada componente, os tokens e a revisão do código. Veja a página [IA](https://giro.zanthusonline.com.br/ia) do Hub.

## Versões

As mudanças de cada versão estão no [changelog](https://giro.zanthusonline.com.br/changelog).

## Licença

© Zanthus. Todos os direitos reservados.
