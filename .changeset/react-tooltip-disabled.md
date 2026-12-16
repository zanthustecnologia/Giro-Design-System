---
"@giro-ds/react": patch
---

O tooltip não aparece mais em componentes desabilitados: `Button`, `ToggleButton` (simples e grupo) e o label de `TextField`, `TextArea` e `Select`. No `ToggleButton` em grupo, só o grupo inteiro desabilitado remove o tooltip; um item desabilitado não. O `Button` só com ícone desabilitado continua usando `tooltipText` como nome acessível. Os componentes passam a usar a nova prop `disabled` do `Tooltip`. O `Button` com `tooltipText` também desliga o tooltip durante `loading` sem remontar o botão: antes, entrar ou sair de `loading` trocava a árvore, o botão era recriado, perdia o foco e o `ref` passava a apontar para outro elemento.
