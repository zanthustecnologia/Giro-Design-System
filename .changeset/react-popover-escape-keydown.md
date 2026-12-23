---
"@giro-ds/react": minor
---

Nova prop `onEscapeKeyDown` no `Popover`: chamada quando `Esc` é pressionado com o popover aberto. Chame `event.preventDefault()` para impedir o fechamento. O `DatePicker` usa essa prop para que o `Esc` feche primeiro a grade de mês e ano do calendário, e só depois o calendário.
