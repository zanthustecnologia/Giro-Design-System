# Modelo de changeset

O modelo do texto que vai no changeset e, no release, no `CHANGELOG.md`. Serve para a descrição do MR, para o revisor que roda `pnpm changeset` e para a IA. As regras de escrita, com exemplos, estão em [Como escrever o changelog](../changelog.md).

## Antes de escolher o tipo

Rode `pnpm check:breaking`. Se ele listar uma mudança incompatível (`✗`), o tipo é `major`.

| Seção | Tipo |
| --- | --- |
| `### Mudanças incompatíveis` | `major` |
| `### Novidades` | `minor` |
| `### Correções` | `patch` |
| `### Descontinuados` | `minor` |

Com mais de uma seção, vale o tipo mais alto.

## Modelo

Mantenha só as seções que tiverem itens, nesta ordem. O nome do pacote e o tipo ficam no alto do arquivo que o `pnpm changeset` cria.

````md
---
'@giro-ds/react': major
---

### Mudanças incompatíveis

- **Componente:** renomeia a prop `antiga` para `nova`.

#### Como migrar

**Componente:** troque `antiga` por `nova`.

```tsx
// antes
<Componente antiga="valor" />
// depois
<Componente nova="valor" />
```

### Novidades

- **Componente:** adiciona a prop `prop`, que faz tal coisa.

### Correções

- **Componente:** o que funciona agora, dito para quem usa.

### Descontinuados

- **Componente:** a prop `prop` fica obsoleta; use `outra`. Sai na próxima major.
````

Na descrição do MR, vai só o texto, sem o bloco entre `---`. O título da versão, com a data, entra no release.

## O essencial

- Uma mudança por item, em uma frase, com o componente em negrito no início.
- Escreva o que muda para quem usa. Refatoração, teste, CSS interno e hook interno não entram.
- Toda mudança incompatível tem o passo no "Como migrar".
- Português, sem emoji.

## Para a IA

Siga o modelo acima e o [guia do changelog](../changelog.md#para-a-ia). Gere só o texto da mudança atual, sem mexer em versões anteriores. Use apenas o que está nos commits, no diff ou na descrição recebida: não invente componentes, props nem efeitos. Na dúvida se quem usa percebe a mudança, pergunte.
