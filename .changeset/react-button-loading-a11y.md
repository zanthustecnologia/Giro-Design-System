---
"@giro-ds/react": patch
---

Corrige o `Button` durante `loading`:

- O botão mantém o nome acessível: o conteúdo continua oculto apenas visualmente (`opacity: 0`) e deixou de ser `aria-hidden`, então leitores de tela anunciam o texto junto com `aria-busy`. Os ícones continuam `aria-hidden`.
- O botão continua focável durante `loading` (não recebe `disabled` nativo), então quem usa teclado não perde o foco a cada envio. Isso vale também para botões com `tooltipText` (comum em `iconOnly`): o `Tooltip` continua montado durante `loading`, em vez de ser removido, o que recriava o botão; ele só fica desligado e não aparece enquanto o botão carrega. Cliques, Enter e Espaço continuam bloqueados, inclusive a submissão implícita por Enter num campo de um formulário com `type="submit"`.
- O botão não muda mais de tamanho ao entrar em `loading`: foram removidos os overrides de padding/`min-width` do estado de loading (que aumentavam botões com ícone, a variante `text` e botões `iconOnly`) e o `font-size` fixo de 16px no conteúdo oculto (que alargava textos longos).
- O spinner do botão `iconOnly` em `loading` volta a ficar centralizado: a regra de tamanho dos ícones do `iconOnly` também atingia o spinner e o prendia no canto superior esquerdo.
