---
"@giro-ds/react": patch
---

O tooltip não aparece mais em componentes desabilitados: `Button`, `ToggleButton` (simples e grupo) e o label de `TextField`, `TextArea` e `Select`. No `ToggleButton` em grupo, só o grupo inteiro desabilitado remove o tooltip; um item desabilitado não. O `Button` só com ícone desabilitado continua usando `tooltipText` como nome acessível. Os componentes passam a usar a nova prop `disabled` do `Tooltip`.
