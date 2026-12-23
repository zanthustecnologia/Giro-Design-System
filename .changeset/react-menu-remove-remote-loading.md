---
"@giro-ds/react": major
---

### Breaking Changes

- **Menu:** remove as props `enableInfiniteScroll`, `onScrollEnd`, `isLoadingMore`, `enableApiSearch` e `onApiSearch`; busca remota via API e scroll infinito deixam de existir no componente, que passa a trabalhar apenas com a lista de `items` recebida (a busca local via `search` continua disponível).
- **Menu:** remove a prop `type` (`'text' | 'icon'`), que nunca teve efeito e era repassada ao DOM; `selectedItems` passa a ser controlado de verdade, sem estado interno divergente quando o pai não atualiza a prop. Todos os itens informados são marcados; cada clique seleciona um único item.
- **`normalizeText` (exportado pelo pacote):** além de converter para minúsculas, passa a remover acentos e outros diacríticos (`'Ação'` → `'acao'`; antes, `'ação'`). Migração: quem precisa manter os acentos deve trocar `normalizeText(valor)` por `String(valor).toLowerCase()`.

### Removed

- **Menu:** remove o estilo `.loadingMore` e as stories/documentação de busca via API e scroll infinito.
