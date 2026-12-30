# @giro-ds/mcp

Servidor MCP (Model Context Protocol) do Giro, o design system da Zanthus. Dá aos assistentes de IA (GitHub Copilot, Cursor, Claude e outros) as props dos componentes, os tokens, exemplos e a revisão do código, para que escrevam código Giro em React e em Flutter.

Guia de uso com IA: [giro.zanthusonline.com.br/ia](https://giro.zanthusonline.com.br/ia)

## Ferramentas

| Ferramenta | O que faz |
| --- | --- |
| `list-giro-components` | Lista os componentes públicos do `@giro-ds/react`. |
| `get-giro-component-metadata` | Devolve as props de um componente, com tipo, valor padrão e descrição. |
| `get-giro-component-examples` | Devolve exemplos de uso em React. |
| `find-giro-component` | Acha o componente por uma descrição, em português ou inglês. |
| `generate-giro-component` | Gera um trecho JSX/TSX pronto a partir de uma descrição. |
| `list-giro-tokens` | Lista os tokens semânticos do `@giro-ds/tokens`, com filtro por categoria. |
| `resolve-giro-token` | Sugere o token para uma intenção (`"cor de erro"`, `"espaço grande"`). |
| `review-giro-usage` | Revisa um trecho JSX/TSX: imports que não existem, props inventadas ou faltando, props que precisam de outra (`iconOnly` sem `icon`), valores que a prop não aceita, padrões antigos e as diretrizes conferidas no código (texto do botão, rótulo do campo, nome do botão só com ícone). |
| `review-giro-css` | Revisa CSS, SCSS ou `style={{}}`: valores fixos (também os números de `style={{}}`, como `padding: 12`, e os negativos), tokens que não existem, legados e core, com o token semântico do papel. |
| `review-giro-dart` | Revisa um trecho Dart (Flutter): cores e medidas fixas (com o token do Dart), ícones do Material, widgets do Material onde o Giro tem o seu e `MaterialApp` sem `applyGiroTheme`. |
| `review-giro-file` | Revisa um arquivo inteiro (props, APIs obsoletas e CSS; em `.dart`, as regras do Dart) e devolve a versão corrigida, no React. |
| `get-giro-system-prompt` | Devolve um prompt de sistema que apresenta o Giro a qualquer IA. |
| `get-giro-changelog` | Lista as APIs obsoletas, com a versão, a prop e a substituta. |
| `giro-migration-guide` | Devolve o guia de migração entre versões major. |

As três ferramentas de revisão começam com um resumo de uma linha (`Conferi: 1 import inexistente e 2 props obsoletas.`), a mesma frase que o console "Usar com IA" do Hub diz para o mesmo código. As duas saem de `src/data/voice.ts`.

## Configuração

### VS Code (GitHub Copilot)

Ao instalar o `@giro-ds/mcp` como dependência, o pacote cria o `.vscode/mcp.json` na raiz do projeto, se ele ainda não existir. Para configurar à mão, ou usar com `npx` sem instalar:

```json
{
  "servers": {
    "giro-ds": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@giro-ds/mcp"]
    }
  }
}
```

### Cursor

Em `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "giro-ds": {
      "command": "npx",
      "args": ["-y", "@giro-ds/mcp"]
    }
  }
}
```

### Claude Desktop

Em `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "giro-ds": {
      "command": "npx",
      "args": ["-y", "@giro-ds/mcp"]
    }
  }
}
```

### No monorepo

```json
{
  "servers": {
    "giro-ds": {
      "type": "stdio",
      "command": "node",
      "args": ["packages/mcp/dist/index.js"]
    }
  }
}
```

## Exemplos

```text
list-giro-components
get-giro-component-metadata name="Button"
get-giro-component-examples name="Drawer"
find-giro-component query="modal de confirmação"
list-giro-tokens category="spacing"
resolve-giro-token intent="cor de erro"
review-giro-usage code="<Button variant='ghost' size='xl'>Salvar</Button>"
review-giro-css code="color: #3b45f2; padding: 16px;"
generate-giro-component description="formulário de login com e-mail, senha e botão de entrar"
get-giro-changelog component="Dialog"
```

## Desenvolvimento

### Dados dos componentes

As props saem dos arquivos `*.types.ts` do `@giro-ds/react`, lidos com `ts-morph`.

### Dados dos tokens

Os tokens saem do build do `@giro-ds/tokens`: os semânticos (`semantic.css`), com as referências aos core resolvidas para o valor final do tema claro. Cada token leva também o nome no Flutter, lido de `build/dart/names.json`. Os nomes core e legados ficam só para a revisão de CSS apontá-los.

### Build

```bash
pnpm --filter @giro-ds/mcp build
```

O build refaz os tokens, gera de novo os dados dos componentes e dos tokens, roda os testes dos geradores e compila o servidor. Um erro na geração para o build antes da publicação. Depois do build, reinicie o cliente MCP para carregar os dados novos.

### Release

Continue criando os changesets do React e dos tokens normalmente. O `pnpm changeset:version` (ou `pnpm release`) acrescenta um patch do MCP quando o release inclui React ou tokens e ainda não inclui o MCP. Um minor ou major do MCP já previsto é mantido.

Use os scripts do repositório: chamar `pnpm exec changeset version` direto pula essa sincronização. O changeset do pacote de origem continua obrigatório.

O Turbo acompanha o código do React e o build dos tokens, então o cache do MCP é invalidado quando um deles muda. O MCP não depende do build do React, para evitar o ciclo React → MCP → React. Os guias de migração e os exemplos mantidos à mão ainda precisam de revisão.

Testes do release: `pnpm test:release` (usa repositórios Git temporários).

## Versões

As mudanças de cada versão estão no [changelog](https://giro.zanthusonline.com.br/changelog).

## Licença

© Zanthus. Todos os direitos reservados. As versões publicadas até a 1.2.6 continuam sob a licença MIT com que foram distribuídas.
