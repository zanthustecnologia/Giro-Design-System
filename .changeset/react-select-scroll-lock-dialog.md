---
"@giro-ds/react": patch
---

### Bug Fixes

- **Select:** mantém a barra de rolagem da página visível enquanto a lista está aberta, sem o deslocamento de layout causado pela trava de rolagem do Radix. Dentro de um Modal, Drawer ou outro diálogo, a trava do diálogo continua valendo e a página atrás dele não volta a rolar.
