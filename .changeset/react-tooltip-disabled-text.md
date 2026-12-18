---
"@giro-ds/react": minor
---

Nova prop `disabledText` no `Tooltip`: com `disabled`, o tooltip mostra esse texto no lugar de `text`, por exemplo para explicar por que o componente está desabilitado. Sem `disabledText` (ou com texto vazio), o tooltip desabilitado continua sem aparecer.

`Button`, `ToggleButton` (simples e grupo), `TextField`, `TextArea` e `Select` ganham a prop `tooltipDisabledText`, usada junto com `tooltipText`, que é repassada ao `disabledText` do `Tooltip`. No `Button`, ela não aparece durante `loading`.
