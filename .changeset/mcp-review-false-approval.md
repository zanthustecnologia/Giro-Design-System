---
"@giro-ds/mcp": minor
---

- **review-giro-usage e review-giro-file:** apontam props inventadas também nos componentes que aceitam atributos nativos, como `Button` e `Dialog`.
- **review-giro-usage e review-giro-file:** apontam o valor que a prop não aceita, como `variant="primary"` no `Button`, e listam os aceitos.
- **review-giro-css e review-giro-file:** apontam o `var(--…)` com nome de token do Giro que não existe.
- **review-giro-css e review-giro-file:** apontam medidas numéricas em `style={{}}`, como `padding: 12`.
- **Revisão:** sem achados, a resposta passa a ser "Não encontrei problemas no que consigo conferir.", em vez de dizer que está tudo no Giro.
- **review-giro-usage e review-giro-file:** apontam a prop que falta porque outra precisa dela, como `iconOnly` sem `icon` e `tooltipSide` sem `tooltipText`.
- **review-giro-usage e review-giro-file:** conferem os componentes importados com outro nome, como `Button as B`.
- **review-giro-usage, review-giro-css e review-giro-file:** conferem os valores escritos nos dois lados de um ternário.
- **review-giro-css e review-giro-file:** apontam medidas negativas, como `marginTop: -8`, com o token dentro de `calc()`.
- **review-giro-file:** escreve em português os avisos de cor, medida e token.
- **get-giro-component-metadata e get-giro-system-prompt:** dizem quais props precisam de outra.
- **get-giro-system-prompt:** diz de qual pacote vêm os ícones.
- **get-giro-component-metadata e get-giro-component-examples:** corrigem os exemplos do `Radio`, que usavam `RadioGroup`, um nome que o pacote não exporta.
