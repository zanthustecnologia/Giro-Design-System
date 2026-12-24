---
"@giro-ds/react": patch
---

### Bug Fixes

- **DatePicker:** abre o calendário no mês da data selecionada (`value` ou `defaultValue`). Antes ele abria sempre no mês atual, mesmo com uma data de outro mês selecionada. Em modo controlado, o mês exibido acompanha as mudanças do `value`.
