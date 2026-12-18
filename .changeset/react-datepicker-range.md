---
"@giro-ds/react": minor
---

Nova prop `mode` no `DatePicker`: com `mode="range"`, o campo seleciona um intervalo de datas, como o `Calendar` no mesmo modo. O padrão continua `single`, sem mudança para quem já usa o componente.

No modo `range`:

- `value`, `defaultValue` e `onChange` usam `DateRange` (`{ from, to }`); enquanto só a data inicial foi escolhida no calendário, o `onChange` recebe `{ from, to: undefined }`;
- no calendário, o primeiro clique define a data inicial e o segundo, a final; o calendário fecha quando o intervalo fica completo;
- o campo aceita digitar as duas datas (`DD/MM/AAAA - DD/MM/AAAA`), com as mesmas validações do modo simples, e mostra erro se a data final for anterior à inicial.

Novos tipos exportados: `DatePickerSingleProps` e `DatePickerRangeProps`. `DatePickerProps` passa a ser a união dos dois; quem estendia `DatePickerProps` com `interface ... extends` deve trocar para `DatePickerSingleProps` ou usar `type` com interseção.
