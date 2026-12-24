---
"@giro-ds/react": patch
---

Corrige o `TextArea`, que aumentava 2px de altura ao receber foco: a borda de 2px do foco passou a ser desenhada com `box-shadow`, e a borda continua com 1px, então o conteúdo abaixo do campo (texto de ajuda e contador) não se move mais. Vale também para o foco no estado de erro. Mudança visual: a espessura extra do foco agora fica do lado de fora do campo, e não do lado de dentro.
