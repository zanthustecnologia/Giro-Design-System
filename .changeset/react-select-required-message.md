---
"@giro-ds/react": patch
---

### Bug Fixes

- **Select:** a mensagem padrão "Campo obrigatório" passa a aparecer só no erro de obrigatoriedade. Um `error` externo sem `errorMessage` mostra o `helperText` como mensagem de erro ou, sem ele, apenas o estado visual de erro.
