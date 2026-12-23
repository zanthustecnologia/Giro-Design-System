---
"@giro-ds/react": patch
---

Acessibilidade do `DatePicker`:

- O `Tab` dentro do calendário percorre os controles (mês anterior, próximo mês, ano e dia) em vez de fechar o calendário no primeiro toque. Ele só sai nas bordas: `Tab` no último controle fecha e segue para o próximo componente da página (pulando elementos ocultos por CSS, como `display: none` no próprio elemento ou num ancestral e `visibility: hidden`), e `Shift+Tab` no primeiro fecha e volta para o campo. Com a grade de mês e ano aberta, o `Tab` circula dentro dela e o `Esc` a fecha.
- O `aria-controls` do campo só é definido com o calendário aberto. Antes ele apontava para um elemento que não existia com o calendário fechado.
- Sem a prop `label`, o nome padrão ("Data"/"Date") não é aplicado quando há um `<label htmlFor>` externo apontando para o campo, para não encobri-lo.
