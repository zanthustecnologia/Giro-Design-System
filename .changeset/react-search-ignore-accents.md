---
"@giro-ds/react": minor
---

- **Busca do `Menu` e do `Select`:** passa a ignorar acentos e cedilha, nos itens e no termo digitado. "inventario" encontra "Inventário" e "Inventário" encontra "inventario".
- **`normalizeText` (exportado pelo pacote):** além de converter para minúsculas, agora remove acentos e outros diacríticos (`'Ação'` → `'acao'`). Quem usa a função para outra coisa que não seja busca, como exibir o texto, deve revisar o uso.
