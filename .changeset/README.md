# Changesets

Cada arquivo desta pasta é uma mudança que vai entrar na próxima versão de um pacote do Giro. Quem cria é o revisor, depois do merge, com `pnpm changeset`.

Antes de escolher o tipo (`major`, `minor` ou `patch`), rode:

```sh
pnpm check:breaking
```

Ele compara a última versão publicada do `@giro-ds/react` e do `@giro-ds/tokens` com o código atual. Se listar uma mudança incompatível (`✗`), o changeset é `major` e leva o "Como migrar". O `pnpm changeset:version` roda a mesma checagem e para o release se o tipo estiver errado.

O texto do changeset segue [Como escrever o changelog](../docs/changelog.md). Vale também para a IA: ela roda a checagem antes de propor o tipo e não escolhe `minor` ou `patch` contra o resultado.
