---
"@giro-ds/react": patch
---

Mensagens de erro do `TextField` e do `TextArea` passam a ser anunciadas pelo leitor de tela quando aparecem (por exemplo, na validação ao sair do campo). A região `aria-live="polite"` do texto de ajuda fica sempre montada; antes ela era criada junto com a mensagem, e o leitor de tela não a anunciava. Mudanças no `helperText` também passam a ser anunciadas. O `aria-describedby` continua apontando para ela só quando há texto.

Mudança visual: sem `helperText` nem erro, o campo agora reserva a altura de uma linha de texto de ajuda abaixo dele, para o layout da página não pular quando um erro aparecer. Formulários com campos sem texto de ajuda ficam mais altos.

O `TextField` também deixa de mostrar o botão de limpar quando está desabilitado, inclusive quando é desabilitado enquanto está focado.
