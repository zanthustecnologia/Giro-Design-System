---
"@giro-ds/react": patch
---

Melhorias de interação no `DatePicker`:

- `↑` no campo leva o foco para o calendário quando ele está desenhado acima do campo (por `calendarSide="top"` ou porque o Popover o virou por falta de espaço embaixo). Com o calendário fechado, `↑` só o abre se `calendarSide="top"`. `↓` continua funcionando sempre, em qualquer posição.
- Clicar no campo agora abre o calendário mesmo quando o campo já está com foco. Antes, depois de escolher um dia com o mouse, era preciso sair do campo ou clicar no ícone para reabrir.
- Colar uma data no campo sempre aplica a máscara. Antes, colar de novo a mesma data (ex.: `25122025` sobre `25/12/2025` selecionado) deixava o texto sem máscara.
- Acionar o dia que já está selecionado (com `Enter`/`Espaço` ou com o mouse) confirma a data: o valor é mantido, o calendário fecha e o foco volta ao campo, sem chamar `onChange`. Antes isso apagava a data (`onChange(null)`), voltava o calendário ao mês atual e deixava o foco no `<body>`. Para apagar a data, limpe o texto do campo.
