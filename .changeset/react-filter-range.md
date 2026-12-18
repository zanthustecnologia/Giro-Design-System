---
"@giro-ds/react": minor
---

Nova prop `calendarMode` no `Filter` (tipo `calendar`): com `calendarMode="range"`, o filtro seleciona um intervalo de datas, como o `Calendar` no mesmo modo. O padrão continua `single`, sem mudança para quem já usa o filtro de data.

No modo `range`, use `selectedRange` e `onRangeSelect` (mesmos nomes e tipos do `Calendar`) no lugar de `selectedDate` e `onDateSelect`. O `onRangeSelect` recebe `{ from, to: undefined }` após o primeiro clique, o intervalo completo após o segundo, quando o popover fecha, e `undefined` quando a seleção é desmarcada. O botão mostra o intervalo selecionado (`DD/MM/AAAA - DD/MM/AAAA`).
