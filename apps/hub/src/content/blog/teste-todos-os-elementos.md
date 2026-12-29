---
title: "Teste: todos os elementos do artigo"
description: "Post de teste com todos os elementos de Markdown: títulos, listas, tabela, citação, imagem e código em várias linguagens."
pubDate: 2026-12-03
author: src/content/authors/time-giro-ds.json
tags: ["teste", "markdown"]
category: guia
draft: true
---

Este post existe para testar o blog. Ele usa todos os elementos que um artigo pode ter. Sem capa no frontmatter, o card da lista deve mostrar a **primeira imagem do texto**, logo abaixo.

![Tela do Storybook do Giro com a página de espaçamento](/images/2-2.png)

## Texto e ênfase

Um parágrafo comum com **negrito**, *itálico*, `código em linha` e um [link para o Storybook](/storybook). Um nome de token longo também precisa quebrar sem estourar a coluna: `--color-interactive-primary-default-hover-pressed-disabled`.

Segundo parágrafo, para conferir o espaço entre parágrafos e a altura de linha do texto corrido.

## Listas

### Lista simples

- Primeiro item
- Segundo item, um pouco mais longo, para conferir como o texto quebra quando passa de uma linha na coluna de leitura
- Terceiro item com sublista:
  - Subitem um
  - Subitem dois

### Lista numerada

1. Instale o pacote
2. Importe o CSS dos tokens
3. Use os componentes

## Tabela

| Camada | Exemplo | Quem consome |
| --- | --- | --- |
| Core | `--color-neutral-900` | Só a camada semântica |
| Semântica | `--color-text-primary` | Produtos e componentes |
| Componente | `--button-primary-background` | Só o componente |

## Citação

> Construir os fundamentos é estabelecer as possibilidades do futuro.

## Código

### CSS

```css
:root {
  --color-brand-primary-500: #2f3ff5;
}

.card {
  background: var(--color-surface-default);
  border: 1px solid var(--color-border-subtle);
}
```

### TSX

```tsx
import { Button } from '@giro-ds/react';

export function Salvar({ onSave }: { onSave: () => void }) {
  return (
    <Button variant="filled" onClick={onSave}>
      Salvar
    </Button>
  );
}
```

### Terminal

```bash
pnpm add @giro-ds/react @giro-ds/tokens
```

### Linha longa

```json
{ "name": "@giro-ds/react", "description": "Uma linha bem longa para conferir a rolagem horizontal do bloco de código em telas estreitas e largas." }
```

---

Fim do post de teste. Abaixo devem aparecer os links para o artigo anterior e o próximo.
