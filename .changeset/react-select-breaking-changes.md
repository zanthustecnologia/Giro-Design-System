---
"@giro-ds/react": major
---

### Breaking Changes

- **Select:** remove a prop `enableApiSearch`, depreciada desde a 12.5.1; a busca via API passa a ser ativada pela presença de `onApiSearch`, que desativa o filtro local e deixa a filtragem a cargo do consumidor. Quem usava `enableApiSearch={false}` junto com `onApiSearch` para manter o filtro local deve parar de passar `onApiSearch`.
- **Select:** a mensagem padrão "Campo obrigatório" passa a aparecer só no erro de obrigatoriedade (campo `required` vazio). Um `error` externo sem `errorMessage` mostrava "Campo obrigatório"; agora mostra o `helperText` como mensagem de erro ou, sem ele, apenas o estado visual de erro. Migração: informe a mensagem.

```tsx
// antes: exibia "Campo obrigatório"
<Select error />

// depois
<Select error errorMessage="Campo obrigatório" />
```
