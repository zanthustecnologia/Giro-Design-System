---
"@giro-ds/react": patch
---

Corrige a cor do texto de ajuda do `TextField` no modo `attachedToVirtualKeyboard` (usado pelo `VirtualKeyboard` em `variant="fixed"`): o vermelho passa a depender do estado de erro (`hasError`) e não da presença de `errorMessage`. Antes, informar `errorMessage` sem erro ativo deixava o `helperText` vermelho. O efeito inverso também muda: com `error` e `helperText` sem `errorMessage`, o `helperText` agora fica vermelho nesse modo (antes ficava cinza), como já acontecia fora dele. A classe interna `errorWithMessage` foi removida; o estilo usa a classe `error`.
