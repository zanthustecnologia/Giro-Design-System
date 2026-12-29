---
"@giro-ds/react": patch
---

### Bug Fixes

- **Select:** corrige a navegação por teclado na variante `checkbox` e em itens com `children`; antes o foco não entrava na lista e os itens-pai eram inalcançáveis. Agora `ArrowUp`, `ArrowDown`, `Home` e `End` percorrem todos os itens (pulando os desabilitados), o foco inicial vai para o item selecionado ou o primeiro da lista, inclusive em listas que misturam itens com `children` e itens simples (quando o selecionado está dentro de um item-pai recolhido, o foco vai para esse pai), e `ArrowDown` no campo de busca leva o foco ao primeiro item. Em todas as variantes com `search`, `ArrowUp` no primeiro item devolve o foco ao campo de busca, e `ArrowDown`/`ArrowUp` na busca sem resultados mantêm o foco no campo (antes o foco ia para o `body`).
- **Select:** expõe o estado de erro ao leitor de tela com `aria-invalid` e `aria-describedby` no trigger, apontando para a mensagem de erro ou o texto de ajuda apenas enquanto renderizados.
- **Select:** itens-pai passam a expor `aria-expanded`; folhas da variante `checkbox` em itens com `children` passam a renderizar o `Checkbox`; itens desabilitados deixam de ser selecionáveis ao clicar.
- **Select:** corrige o scroll infinito, que não chamava `onScrollEnd` ao rolar até o fim da lista: o listener de scroll era registrado antes de o viewport aberto existir.
- **Label:** marca o asterisco de campo obrigatório com `aria-hidden`, evitando que o leitor de tela o leia como parte do nome (afeta os componentes que usam o rótulo compartilhado).
