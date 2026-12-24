---
"@giro-ds/react": minor
---

- **Menu:** a busca (`search`) passa a procurar também nos subitens. Um item pai continua visível quando algum subitem casa com o termo, e o submenu mostra só os subitens encontrados; quando o próprio pai casa, todos os subitens continuam disponíveis. Antes a busca olhava só o primeiro nível, então itens que existiam apenas dentro de um submenu nunca apareciam.
