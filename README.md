<div align="center">
  <img src="apps/hub/public/giro-logo.svg" alt="Giro Design System" width="480" />
</div>

<br />

O Giro é o design system da Zanthus. Reúne tokens, componentes para React e Flutter, guias de uso e ferramentas de IA numa base só, que cada produto adapta à própria marca e ao tema escuro sem copiar estilos.

**Documentação:** [giro.zanthusonline.com.br](https://giro.zanthusonline.com.br)

---

## Pacotes

| Pacote | O que é | Onde instalar |
| --- | --- | --- |
| [`@giro-ds/tokens`](packages/tokens) | Os tokens em três camadas (core, semântico e de componente), em CSS, SCSS, JavaScript, Dart e Kotlin. Inclui o tema escuro e o contrato de marca. | [npm](https://www.npmjs.com/package/@giro-ds/tokens) |
| [`@giro-ds/react`](packages/react) | Os componentes para React. | [npm](https://www.npmjs.com/package/@giro-ds/react) |
| [`flutter_giro`](packages/flutter) | O tema do Giro para o Material 3 e os componentes que o Material não tem. | [pub.dev](https://pub.dev/packages/flutter_giro) |
| [`giro_compose`](packages/compose) | O tema e os componentes para Compose (Android, desktop e web). Em construção. | — |
| [`@giro-ds/mcp`](packages/mcp) | Servidor MCP: dá aos assistentes de IA os componentes, os tokens e as revisões de código do Giro. | [npm](https://www.npmjs.com/package/@giro-ds/mcp) |
| [`@giro-ds/utilities`](packages/utilities) | Classes utilitárias de CSS (espaçamento, flex, grid…). | [npm](https://www.npmjs.com/package/@giro-ds/utilities) |
| [`@giro-ds/version`](packages/version) | A geração do Giro e as versões de cada pacote, para o Hub e os scripts de release. Interno, não é publicado. | — |

As versões atuais e o histórico de cada pacote estão no [changelog](https://giro.zanthusonline.com.br/changelog).

## Começar

O passo a passo para React e para Flutter está em [Comece aqui](https://giro.zanthusonline.com.br/comece-aqui). Em resumo, no React:

```bash
pnpm add @giro-ds/react @giro-ds/tokens
```

```tsx
// main.tsx
import '@giro-ds/tokens/build/css/giro-tokens.css';
import '@giro-ds/react/dist/styles.css';
```

E no Flutter:

```bash
flutter pub add flutter_giro
```

## Documentação

O [Giro Hub](https://giro.zanthusonline.com.br) é a referência para quem usa o sistema:

- [Fundamentos](https://giro.zanthusonline.com.br/fundamentos): cor, tipografia, espaço, forma, movimento e os demais estilos, com o nome de cada token no CSS e no Flutter.
- [Componentes](https://giro.zanthusonline.com.br/componentes): quando usar cada um e a situação dele no React e no Flutter.
- [Playground de temas](https://giro.zanthusonline.com.br/temas): gera o arquivo da marca do produto, para CSS e Flutter.
- [IA](https://giro.zanthusonline.com.br/ia): como fazer os assistentes de IA escreverem código Giro.
- [Storybook](https://giro.zanthusonline.com.br/storybook/) e [Widgetbook](https://giro.zanthusonline.com.br/widgetbook/): os componentes ao vivo, em React e em Flutter.

## Estrutura do repositório

```text
apps/
  hub/                 Giro Hub, o site de documentação (Astro)
  storybook-react/     Storybook dos componentes React
  widgetbook-flutter/  Widgetbook dos componentes Flutter
  showcase-compose/    Showcase dos componentes Compose
packages/
  tokens/              Fonte dos tokens e o build para cada plataforma
  react/               Componentes React
  flutter/             Pacote flutter_giro
  compose/             Pacote giro_compose
  mcp/                 Servidor MCP
  utilities/           Classes utilitárias de CSS
  version/             Geração e versões dos pacotes (interno)
docs/                  Guias para quem trabalha no repositório
scripts/               Scripts de release
```

O monorepo usa pnpm e Turborepo. Os tokens são gerados com Style Dictionary, e as versões saem com Changesets.

## Desenvolvimento

Precisa do pnpm 9. Para o Flutter, também do Flutter 3.29; para o Compose, do JDK 17.

```bash
pnpm install
pnpm build        # todos os pacotes
pnpm hub          # Giro Hub em http://localhost:4321
pnpm storybook    # Storybook do React
pnpm widgetbook   # Widgetbook do Flutter
pnpm showcase     # Showcase do Compose
```

Toda mudança num pacote publicado leva um changeset (`pnpm changeset`). O processo de release está em [`packages/version`](packages/version/README.md).

## Contribuição

Como sugerir, relatar um problema ou propor uma mudança: [`CONTRIBUTING.md`](CONTRIBUTING.md) e a página [Contribua](https://giro.zanthusonline.com.br/contribua) do Hub.

## Licença

© Zanthus. Todos os direitos reservados. Veja o [LICENSE](LICENSE) e, para as dependências de terceiros, o [NOTICE](NOTICE.md).
