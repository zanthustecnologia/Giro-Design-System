---
"@giro-ds/react": patch
---

### Bug Fixes

- **Menu:** corrige o retorno de foco ao trigger após selecionar um item com o mouse, que deixava `document.activeElement` em `document.body`; o foco agora volta como na seleção por teclado, sem abrir o tooltip do trigger no caso do mouse. Fechar o menu clicando fora também devolve o foco ao trigger sem abrir o tooltip. Esse foco continua chegando ao `onFocus` do trigger (antes ele era interceptado por um listener global em `document`).
- **Menu:** com `search`, o campo de busca recebe foco ao abrir o menu pelo teclado e `ArrowDown` move o foco para o primeiro item habilitado, e `ArrowUp` no primeiro item habilitado devolve o foco ao campo de busca; antes, digitar uma letra disparava o typeahead do Radix em vez de escrever no campo.
- **Menu:** `disabled` passa a funcionar: desabilita o trigger e impede a abertura do menu. Antes a prop era ignorada e ia parar como atributo `disabled` no conteúdo do menu.
- **Menu:** itens com o mesmo `text` e `id`/`value` diferentes deixam de gerar `key` duplicada no React; a `key` passa a seguir a mesma regra da seleção (`value`, `id`, `text` e, por último, o índice), também nos subitens, que antes usavam só o índice e podiam trocar de `key` ao filtrar pela busca.
- **Menu:** remove o estado interno de busca que sobrou da busca remota; Enter no campo de busca não fazia nada visível e continua sem efeito. Remove o estilo sem uso `.loadingState`.
