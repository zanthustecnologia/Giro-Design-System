# Contribuindo com o Giro

O Giro cresce com quem usa. Este arquivo resume o caminho; a versão completa está na página [Contribua](https://giro.zanthusonline.com.br/contribua) do Giro Hub.

## Canais

| Para | Use |
| --- | --- |
| Sugestão ou dúvida | O formulário de feedback do [Giro Hub](https://giro.zanthusonline.com.br) |
| Bug | O mesmo formulário, no tipo "Problema", pela página [Contribua](https://giro.zanthusonline.com.br/contribua) do Hub: versão do pacote, componente e como reproduzir |
| Falha de segurança | Veja o [SECURITY.md](SECURITY.md) |
| Código | Merge request no GitLab do time, sempre para a branch `developer` (passos abaixo) |

## Enviar código

### 1. Prepare o ambiente

Precisa do Node 18 ou mais novo e do pnpm. Para o Flutter, também do Flutter 3; para o Compose, do JDK 17.

```bash
pnpm install

pnpm storybook   # componentes React
pnpm widgetbook  # componentes Flutter
pnpm showcase    # componentes Compose
pnpm hub         # Giro Hub
```

### 2. Crie a branch a partir da `developer`

O nome segue o tipo da mudança, a plataforma e o assunto.

```bash
git checkout developer
git pull
git checkout -b fix/react-textfield-mensagem-erro
```

### 3. Faça a mudança onde ela mora

Uma mudança visual vem com a documentação atualizada: Storybook, Widgetbook, showcase ou Hub.

Os guias de cada plataforma explicam as regras e a estrutura do código: [React no repositório](docs/react.md), [Flutter no repositório](docs/flutter/flutter-getting-started.md) e [Compose no repositório](docs/compose/compose-getting-started.md).

| Pasta | O que tem |
| --- | --- |
| `packages/tokens/src/` | Tokens: core, semantic e de componente |
| `packages/react/src/` | Componentes React |
| `packages/flutter/lib/` | Componentes Flutter |
| `packages/compose/src/` | Componentes Compose |
| `apps/storybook-react/` | Documentação React |
| `apps/widgetbook-flutter/` | Documentação Flutter |
| `apps/showcase-compose/` | Documentação Compose |
| `apps/hub/` | Giro Hub |

### 4. Valide antes de enviar

Os quatro precisam passar. No Flutter, rode também o `flutter analyze` em `packages/flutter`.

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

### 5. Faça commits no padrão

[Conventional Commits](https://www.conventionalcommits.org/pt-br/): tipo, escopo e o que mudou. Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test` e `chore`.

```text
feat(button): adiciona a prop leftIcon
fix(drawer): fecha ao pressionar Esc
docs(tokens): explica o tom 600 da marca
```

### 6. Abra o merge request

Para a `developer`, com o modelo de MR preenchido (`.gitlab/merge_request_templates/default-template.md`). Marque o tipo da mudança: ele define a próxima versão do pacote.

| Tipo | Quando | Exemplos |
| --- | --- | --- |
| PATCH | Correção, documentação ou refatoração interna | O foco de um campo que não aparecia; um contraste abaixo do mínimo |
| MINOR | Novidade que não quebra nada | Componente novo; prop nova opcional; valor novo aceito; ajuste visual que segue o design; prop descontinuada |
| MAJOR | Mudança incompatível | Prop removida ou renomeada; valor que deixou de ser aceito; tipo mais restrito (`string \| number` para `string`); valor padrão de uma prop que muda; versão mínima do React ou do Flutter que sobe |

Na dúvida, pergunte: quem já usa o pacote vai precisar mudar o código para continuar funcionando como antes? Se sim, é MAJOR.

No React e nos tokens, essa pergunta tem uma resposta automática: `pnpm check:breaking` compara a última versão publicada com o código atual e lista o que quebra. Ele também roda sozinho no início do `pnpm changeset:version` e para o release se uma mudança incompatível não estiver numa major. Os detalhes estão em [Como escrever o changelog](docs/changelog.md#a-checagem-de-mudança-incompatível).

## O que a revisão confere

- Tokens semânticos no lugar de valores fixos de cor, espaço, fonte e borda.
- Acessibilidade conferida com o [checklist](https://giro.zanthusonline.com.br/fundamentos/acessibilidade#checklist): teclado, foco visível, contraste, nome acessível e alvo de toque.
- Testes cobrindo a mudança, sem diminuir a cobertura.
- Documentação e exemplos atualizados quando a mudança é visual ou de API.
- Nada incompatível fora de um MAJOR. Num MAJOR, o MR lista o que mudou e mostra o antes e o depois.

## Versão e changelog

1. **Merge:** o MR entra na `developer`.
2. **Changeset:** o revisor roda `pnpm check:breaking` e depois `pnpm changeset`, com o tipo que a checagem confirmar e o texto da mudança escrito como manda [Como escrever o changelog](docs/changelog.md). Quem envia o MR não cria changeset. Se a IA escrever o changeset, ela segue a mesma ordem.
3. **Publicação:** sai da `main`. Quando o time decide lançar, a `developer` vai para a `main` por um MR. Na `main`, `pnpm release` aplica as versões e publica no npm; o `flutter_giro` vai ao pub.dev com `flutter pub publish`; e o site é publicado da mesma `main`. O commit das versões e as tags voltam para a `developer`. O `pnpm release` para se não estiver na `main`, igual à origin e sem mudanças pendentes.

A `developer` junta o que já foi revisado. A `main` é o que está publicado: o que está no npm, no pub.dev e no [Hub](https://giro.zanthusonline.com.br) é sempre o que está na `main`.

Versão de pacote não é geração. Os pacotes seguem o SemVer a cada mudança; a [geração](https://giro.zanthusonline.com.br/geracoes) só muda num lançamento oficial.
