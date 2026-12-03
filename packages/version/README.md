# @giro-ds/version

Fonte única de verdade da **geração** e das **versões dos pacotes** do Giro Design System.

---

## Duas dimensões de versionamento

O Giro tem duas formas de versionamento, independentes entre si:

| Dimensão | Exemplo | O que identifica |
| --- | --- | --- |
| **Geracional** | `Aicher` | Grandes ciclos de evolução conceitual, técnica e arquitetural do sistema, nomeados em homenagem a personalidades da história do design |
| **Pacotes (SemVer)** | `@giro-ds/react 13.0.0` | O estado de cada pacote, com as alterações e os impactos de compatibilidade de cada um, pelo Changesets |

Os pacotes **não precisam compartilhar a mesma versão numérica** para pertencer a uma geração. Por isso o nome oficial do Giro é só a geração:

```text
Giro · Aicher
```

Quando for útil, a versão de um pacote vem ao lado: `Giro · Aicher · react 13.0.0`.

---

## Gerações

| Geração | Homenagem | Conceito | Princípios | Síntese |
| --- | --- | --- | --- | --- |
| **Moholy-Nagy** | László Moholy-Nagy (Bauhaus) | Experimentação | Investigar, descobrir e construir | Construir os fundamentos é estabelecer as possibilidades do futuro. |
| **Aicher** | Otl Aicher (Escola de Ulm) | Sistematização | Organizar, integrar e expandir | Uma linguagem comum. Infinitas possibilidades de construção. |

A sucessão entre Moholy-Nagy e Aicher estabelece uma continuidade histórica: da experimentação tecnológica da Bauhaus à maturidade metodológica da Escola de Ulm.

Os dados completos (homenageado, resumo, destaques, datas e versões inaugurais) ficam em [`src/generations.json`](src/generations.json), lido pelo pacote, pelo Storybook (página **Gerações**) e pelo Hub.

Cada geração tem um `status`:

- `past`: encerrada (tem `startedAt` e `endedAt`);
- `current`: vigente; só uma por vez;
- `next`: anunciada e ainda não lançada (sem datas nem versões inaugurais).

---

## Quando abrir uma nova geração

Uma nova geração marca uma **evolução estrutural** do sistema, não uma release comum:

- mudança de arquitetura (ex.: reestruturação dos design tokens, independência dos pacotes);
- nova linguagem visual ou mudança forte de tokens;
- mudança de paradigma de interação.

**Não** abre geração: novos componentes, ajustes visuais, correções ou melhorias incrementais.

---

## O que este pacote exporta

```ts
import {
  giroVersion,
  formatGiroVersion,
  generations,
  currentGeneration,
  nextGeneration,
} from '@giro-ds/version';

giroVersion.system            // "Giro"
giroVersion.generation        // "Moholy-Nagy"
giroVersion.packages.react    // "12.8.1"
giroVersion.packages.tokens   // "2.0.2"

formatGiroVersion()                      // "Giro · Moholy-Nagy"
formatGiroVersion({ package: 'react' })  // "Giro · Moholy-Nagy · react 12.8.1"

currentGeneration.concept     // "Experimentação"
nextGeneration?.name          // "Aicher"
```

`giroVersion.conceptual` continua disponível por compatibilidade, mas está obsoleto: use `giroVersion.generation`.

---

## Estrutura do pacote

```text
packages/version/
├── scripts/
│   ├── read-versions.ts         # Lê os package.json / pubspec.yaml de packages/*
│   ├── generate.ts              # Grava src/generated/semver.ts
│   └── activate-generation.ts   # Ativa uma geração no lançamento oficial
├── src/
│   ├── generated/
│   │   └── semver.ts            # AUTO-GERADO — não editar manualmente
│   ├── generations.json         # Registro das gerações
│   └── index.ts                 # API pública
└── package.json
```

As versões dos pacotes são descobertas automaticamente em `packages/*`: `package.json` (npm) ou `pubspec.yaml` (Flutter).

---

## Fluxo de release

### Release comum

```bash
pnpm changeset            # descreve a mudança
pnpm changeset:version    # aplica as versões e regenera semver.ts
pnpm build
pnpm changeset:publish
```

O Flutter não passa pelo Changesets. Quando só a versão dele mudar, regenere manualmente:

```bash
pnpm --filter @giro-ds/version generate
```

### Lançamento de uma nova geração

No commit de release da geração, **depois** de `pnpm changeset:version`:

```bash
pnpm --filter @giro-ds/version generation:activate aicher
```

O script:

1. encerra a geração vigente (`status: past`, `endedAt` = hoje);
2. ativa a nova (`status: current`, `startedAt` = hoje);
3. grava em `inauguralVersions` as versões de todos os pacotes nesse momento, que são as versões que inauguram o novo ciclo.

Inclua no lançamento a documentação da geração com essas versões (página **Gerações** do Storybook e changelog).

---

## Onde é usado

- **Storybook:** o título da marca exibe `formatGiroVersion()` e a página **Gerações** lê `generations`.
- **Hub:** o bloco de gerações lê `generations.json`.
- **Código:** qualquer parte do sistema pode importar `giroVersion` para logs, suporte e QA.
