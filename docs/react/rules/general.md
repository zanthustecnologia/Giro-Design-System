# Diretrizes Gerais do Monorepo @giro-ds

Estas regras valem para o desenvolvimento web do monorepo: a biblioteca `@giro-ds/react` (`packages/react/`) e o Storybook que a consome (`apps/storybook-react/`). Os pacotes mobile (Flutter) são de responsabilidade de outra equipe e não fazem parte destas regras.

## Como usar estas regras

- **IDs:** cada regra tem um ID (`GEN-01`, `DS-02`, `CSS-03`). Comentários de revisão citam o ID: `[DS-02 · bloqueante] o MR remove uma prop e está marcado como PATCH`.
- **Severidade:**
  - 🔴 **Bloqueante** — o MR não é aprovado enquanto a regra for violada.
  - 🟡 **Recomendação** — o revisor aponta; o autor corrige ou justifica no MR.
- **Fonte única:** cada regra aparece em um só arquivo; os outros apenas apontam para o ID.
- **Código novo:** as regras valem para o código novo ou alterado no MR. Código antigo que não segue uma regra é corrigido quando for tocado, não em massa.
- **Base:** os IDs seguem o padrão de regras React da empresa. Regras exclusivas de biblioteca ficam em [design-system.md](./design-system.md) (`DS-xx`).
- **Instruções para agentes de IA** ficam no `CLAUDE.md` da raiz. O checklist de revisão está em [review-checklist.md](./review-checklist.md).

| Arquivo | Assunto |
|---|---|
| [general.md](./general.md) | Princípios gerais (GEN) |
| [design-system.md](./design-system.md) | API pública, versionamento, estrutura e documentação de componentes (DS) |
| [architecture.md](./architecture.md) | Estrutura do pacote, hooks, utils, tipos e exports (ARQ) |
| [components.md](./components.md) | Implementação de componentes, hooks, efeitos e acessibilidade (CMP) |
| [typescript.md](./typescript.md) | TypeScript (TS) |
| [scss.md](./scss.md) | Estilização (CSS) |
| [testing.md](./testing.md) | Testes (TEST) |

## 1. Escopo e Funcionalidade

- 🔴 **GEN-01 · Escopo do MR:** o MR contém apenas o que o ticket pede. Funcionalidades extras, refatorações não relacionadas e mudanças de formatação em arquivos que o ticket não toca vão para outro MR.
- 🔴 **GEN-02 · Preservação de recursos:** nenhuma funcionalidade existente é removida sem estar no escopo do ticket. Se uma refatoração remover algo, isso fica explícito na descrição do MR. Para a API pública da biblioteca, vale [design-system.md](./design-system.md) DS-01.
- 🔴 **GEN-03 · Zero regressão:** o código novo não deve quebrar funcionalidades existentes. Se um MR tocar em um componente, os testes existentes dele precisam continuar passando.
- 🔴 **GEN-04 · Testes obrigatórios:** lógica nova ou alterada deve vir acompanhada de testes unitários (caminho feliz, erros e bordas), seguindo [testing.md](./testing.md). Alterar código sem manter a suíte verde (`pnpm test`, `pnpm typecheck`) é regressão.

## 2. Estilização e UI

- 🔴 **GEN-05 · Mudanças visuais:** o estilo visual e a estrutura de classes dos componentes só mudam quando o ticket pede ou com aprovação prévia do time. A revisão aponta qualquer mudança visual não pedida. Estilos novos seguem [scss.md](./scss.md).

## 3. Lógica e Arquitetura

- 🟡 **GEN-06 · Simplicidade escalável:** a lógica deve ser desenhada para ser escalável, mas evitando _over-engineering_.
- 🟡 **GEN-07 · KISS (Keep It Simple, Stupid):** prefira a solução mais legível e simples em vez de abstrações complexas desnecessárias.
- 🔴 **GEN-08 · Defensividade na borda:** props opcionais são tratadas quando ausentes (`?.`, valor padrão) e dados externos (respostas de API, `localStorage`, parâmetros de URL) são validados na entrada. Props obrigatórias e dados já validados confiam no tipo: não repita checagens de `null`/`undefined` que o TypeScript já garante.

## 4. Padrões de Código

- 🟡 **GEN-09 · Dependências conscientes:** antes de adicionar uma nova dependência, avalie: (a) a funcionalidade já pode ser resolvida com pacotes existentes no monorepo? (b) o impacto no bundle size é aceitável? (c) a lib tem tree-shaking, tipagem nativa e é mantida ativamente? Prefira pacotes já utilizados em outros pacotes do monorepo para manter coerência.
- 🔴 **GEN-10 · Convenções:** siga estritamente os padrões de nomenclatura (camelCase para variáveis/funções, PascalCase para componentes/tipos) e estrutura de arquivos já presentes no diretório em que está trabalhando.
- 🔴 **GEN-11 · Idioma dos nomes:** todo identificador novo (arquivos, componentes, hooks, funções, variáveis, props, interfaces, classes SCSS e `data-testid`) deve estar em **inglês**. Textos de `describe`/`it` ficam em PT-BR ([testing.md](./testing.md) TEST-04).
- Tipagem: ver [typescript.md](./typescript.md) TS-06.

## 5. Segurança

- 🔴 **GEN-12 · HTML dinâmico:** `dangerouslySetInnerHTML` só com conteúdo sanitizado (ex: DOMPurify) e um comentário dizendo de onde vem o HTML. Nunca com texto recebido por prop sem sanitização.
- 🔴 **GEN-13 · Segredos fora do código:** a biblioteca é publicada no npm e o Storybook é publicado. Tokens, senhas e chaves nunca entram no código, em stories ou em variáveis de ambiente do build.
