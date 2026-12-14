---
"@giro-ds/react": minor
---

Adiciona o componente `TimePicker`: um campo de horário com máscara `hh:mm` e uma caixa com colunas de horas e minutos que rolam, conforme o design do Figma. O `value` é sempre `"HH:mm"` em 24 h; o `locale` `en-us` mostra 12 h com AM/PM. Aceita `minTime`, `maxTime`, `hourStep` e `minuteStep`: fora da faixa o campo mostra erro, e um horário digitado vai para o passo mais próximo. Rolar muda só o rascunho; o campo muda ao tocar em Salvar. Cada coluna é um spinbutton com nome (Horas, Minutos, Período) e responde a ↑ ↓ Home End e Enter.
