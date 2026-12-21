# Checklist de Revisão (@giro-ds/react)

Lista para o revisor (pessoa ou skill) percorrer em cada MR. IDs e severidade: ver [general.md](./general.md). Só regras 🔴; as 🟡 são apontadas quando aparecerem.

**MR e versionamento**
- [ ] DS-05 · Template do MR preenchido: tipo de mudança e componentes afetados.
- [ ] DS-02 · O tipo marcado (PATCH/MINOR/MAJOR) corresponde ao diff; MAJOR traz tabela de breaking changes, migração e justificativa.
- [ ] DS-01, DS-03 · Nada exportado foi removido ou alterado sem depreciação.
- [ ] DS-04 · A descrição traz o texto da mudança para o changeset.
- [ ] DS-06 · Commits no padrão Conventional Commits.

**Escopo e qualidade**
- [ ] GEN-01 · O MR só contém o que o ticket pede.
- [ ] GEN-02, GEN-03 · Nenhuma funcionalidade removida ou quebrada.
- [ ] GEN-04 · Lógica nova/alterada tem testes; testes e `pnpm typecheck` passam.
- [ ] GEN-05 · Nenhuma mudança visual não pedida.
- [ ] GEN-08 · Props opcionais tratadas; sem checagens redundantes.
- [ ] GEN-10, GEN-11 · Nomes seguem as convenções e estão em inglês.
- [ ] GEN-12, GEN-13 · Sem HTML não sanitizado; sem segredo no código.

**Componente e API**
- [ ] DS-07 · Não duplica um componente existente.
- [ ] DS-08, DS-09 · Pasta do componente completa e export no barrel principal (nome, alias `G_`, tipos).
- [ ] DS-12, DS-13 · Radix nos componentes complexos; teclado, papel/estado ARIA e foco visível.
- [ ] DS-14 a DS-16 · Story nova ou atualizada, usando `@giro-ds/react`.
- [ ] DS-17, DS-18 · pnpm/`workspace:*`; só breakpoints oficiais.

**Arquitetura**
- [ ] ARQ-01, ARQ-10, ARQ-13, ARQ-15 · Arquivos novos nas pastas certas.
- [ ] ARQ-11, ARQ-14 · Hooks e utils novos com TSDoc.
- [ ] ARQ-20, ARQ-22 · Exports no padrão do pacote; sem barrel novo fora da API pública.

**React**
- [ ] CMP-03 · Componentes funcionais.
- [ ] CMP-05 a CMP-07 · Compound component quando os critérios pedem, com a estrutura certa.
- [ ] CMP-08 a CMP-12 · Subcomponentes, SVG e interfaces novas com `I` no padrão.
- [ ] CMP-13 · Compound components testados por composição.
- [ ] CMP-14, CMP-16 · Regras dos Hooks e `exhaustive-deps`; efeitos com limpeza.
- [ ] CMP-17 · `key` estável em listas dinâmicas.
- [ ] CMP-18 a CMP-21 · Botões semânticos, labels, `alt`, foco em overlays, sem avisos do jsx-a11y.

**TypeScript**
- [ ] TS-01 · Arrow functions (exceção `forwardRef`).
- [ ] TS-02 · Tipos públicos exportados.
- [ ] TS-03, TS-04 · Hooks e utils no lugar certo.
- [ ] TS-06 · Sem `any` em código novo ou alterado.
- [ ] TS-08 · Testes seguem as mesmas regras.
- [ ] TS-09 · Sem `enum`.
- [ ] TS-11 · Sem `@ts-ignore`; `strict` mantido.

**Estilos**
- [ ] CSS-02 a CSS-04 · CSS Modules na pasta do componente; sem inline (exceto valor dinâmico).
- [ ] CSS-06, CSS-07 · Até 3 níveis de aninhamento; só tokens.
- [ ] CSS-14 · Sem IDs para estilo.

**Testes**
- [ ] TEST-01 · Testa comportamento, não implementação.
- [ ] TEST-02 a TEST-05 · Teste em `__tests__/` com `.test.tsx`, estrutura e mocks no padrão.
- [ ] TEST-09 · Caminho feliz, erros e bordas.
- [ ] TEST-10 · Pisos de cobertura mantidos.
