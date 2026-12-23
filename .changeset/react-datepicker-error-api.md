---
"@giro-ds/react": major
---

**Breaking changes no `DatePicker`:**

A prop `error` deixa de ser `string` e passa a ser `boolean`, e a mensagem vai para a nova prop `errorMessage`, no mesmo padrão do `TextField`.

- `error?: boolean` sinaliza o erro externo (react-hook-form, formik, etc.).
- `errorMessage?: string` é exibida no lugar do `helperText` quando `error` é `true`.
- A concatenação `"helperText • error"` foi removida: com erro, a mensagem substitui o `helperText`, como no `TextField`.
- A prioridade das mensagens é a mesma do `TextField`: erro externo (`error` + `errorMessage`) > validação interna ("Data inválida", "Data fora do intervalo permitido") > `helperText`.

Migração:

```tsx
// antes
<DatePicker error={errors.date?.message} />

// depois
<DatePicker error={!!errors.date} errorMessage={errors.date?.message} />
```

O `id` agora vai para o `<input>`, e não para a `<div>` externa, e o componente aceita `ref`, que também aponta para o `<input>`. Assim um `<label htmlFor>` externo, o `setFocus` e o foco no primeiro erro do react-hook-form alcançam o campo. Se algum CSS ou teste buscava a `<div>` pelo `id`, use `className`, que continua nela.
