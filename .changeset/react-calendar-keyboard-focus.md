---
"@giro-ds/react": minor
---

### Features

- **Calendar:** adiciona navegação por teclado nas grades de mês e ano e indicador de foco visível.
  - Ao abrir a grade, o foco vai para o ano (ou mês) exibido. As setas movem entre as células (4 colunas), `Home`/`End` vão para a primeira e a última célula, `PageUp`/`PageDown` trocam a página de anos mantendo a posição, `Enter` escolhe e `Esc` fecha a grade devolvendo o foco ao botão do ano. Só a célula ativa entra na ordem de `Tab` (roving tabindex), e a grade de dias fica inerte enquanto a de mês e ano está aberta.
  - Quando nenhum dia do mês exibido está habilitado (ex.: `minDate` daqui a dois meses, ou um mês escolhido na grade antes do `minDate`), o foco vai para o botão do ano em vez de ficar no campo do `DatePicker` ou cair no `<body>`.
  - **Mudança visual:** os controles do calendário (dias, botões de mês anterior e próximo, botão do ano e células da grade de mês e ano) ganham anel de foco (`outline` de 2px na cor primária) ao navegar pelo teclado. Antes o `outline` era removido e não havia indicação de foco. Clique com o mouse não mostra o anel (`:focus-visible`).
