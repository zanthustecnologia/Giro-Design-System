# Hub

Site de entrada do Giro Design System: a home com os caminhos para o Storybook, o Widgetbook e o Figma, a página Temas e marca e o blog. Feito com [Astro](https://astro.build); os posts são editados com o [TinaCMS](https://tina.io) no ambiente local.

## Rodar

Na raiz do monorepo:

```bash
pnpm hub              # site em http://localhost:4321 + editor do blog em /admin
pnpm hub:build        # build do Hub em apps/hub/dist (com o Storybook e o Widgetbook já gerados)
pnpm hub:build:site   # gera o Storybook e o Widgetbook e depois o Hub: o site completo
pnpm --filter hub test # testes da lógica (arquivos *.test.ts ao lado do código)
```

## Organização do código

O código fica junto do que ele faz: cada área do Hub tem uma pasta em `src/`, com os componentes, a lógica e o CSS dela. Quem mexe numa área encontra tudo num lugar só.

| Pasta | O que tem |
| --- | --- |
| `pages/` | Só as rotas. Cada página importa da área dela. |
| `ai/` | Giro e IA: o console, os textos para IA, o MCP e o feedback. A Chu fica em `ai/persona/`. |
| `foundations/` | Os componentes, o layout e o CSS das páginas de Fundamentos. |
| `themes/` | O Playground de temas e a marca do produto. |
| `catalog/` | O catálogo de componentes. |
| `changelog/` | O changelog. |
| `blog/` | A lista, a capa e o CSS dos posts. Os posts ficam em `content/blog/`. |
| `metrics/` | A página interna de métricas e a coleta (ver o README dela). |
| `chrome/` | O que aparece em toda página: header, rodapé, menus e botões de tema e de texto. |
| `home/`, `principles/`, `generations/`, `start/` | A arte e o CSS de cada uma dessas páginas. |
| `layouts/` | O `Layout`, que monta a página com o `chrome` e o console, e o `SectionLayout`. |
| `lib/` | O que várias áreas usam: links, navegação e leitura dos tokens. |
| `data/` | Dados que várias áreas leem: o catálogo (`components.json`), o menu de Giro e IA e a lista de Fundamentos. |
| `styles/` | Só a base global (`global.css`) e o CSS de páginas soltas. |

### Regras

- **Arquivo novo entra na área que o usa.** Se uma segunda área passar a usá-lo, ele vai para `lib/` (lógica) ou `data/` (dados).
- **`lib/` e `data/` não importam de nenhuma área.** Só os layouts e as páginas montam várias áreas.
- **Uma área pode usar outra, mas sem volta.** Hoje: `chrome` e `start` usam `ai`, e `metrics` usa `catalog`, `changelog` e `chrome`. Se `ai` precisar de algo do `chrome`, o que for comum vai para `lib/`.
- **Imports de outra pasta usam `@/`**, que aponta para `src/`: `import { NAV_MENU } from '@/lib/nav'`. Na mesma pasta, use `./`.
- **Dois arquivos na mesma pasta não podem ter o mesmo nome com maiúsculas diferentes** (`Persona.tsx` e `persona.ts`): no Windows, o build confunde os dois.
- **Os endereços públicos não mudam com a pasta.** As rotas estão em `pages/`, e os `/ai/*.md` estão fixados nas instruções de IA das pessoas.

## Nome da página na aba

A aba do navegador mostra `Página · Giro`: o nome da página primeiro, porque a aba corta o fim, e o ponto médio no lugar de traço. A página nova passa ao `Layout` só o nome, igual ao do `h1`; o layout acrescenta o resto.

| Página | `Layout` recebe | A aba mostra |
| --- | --- | --- |
| Início | nada | Giro Design System |
| Qualquer página | `title="Contribua"` | Contribua · Giro |
| Página de seção (Fundamentos, IA) | o `SectionLayout` passa o nome da página | Cores · Giro |
| Blog | `title={post.data.title} site="Blog do Giro"` | Título do post · Blog do Giro |

Não escreva "Giro", "Giro Design System" nem traço no `title`.

## Buscadores e assistentes de IA

- **`public/robots.txt` libera o site inteiro**, para os buscadores e para as IAs. Numa publicação de teste antes do lançamento, troque o arquivo no pacote enviado, não aqui.
- **Toda página com versão em markdown tem o link "Ver em Markdown"**, na linha da trilha (`chrome/Breadcrumb.astro`). Página nova em `ai/ai.ts` precisa do `Breadcrumb`; sem o link, o build falha.

## Storybook e Widgetbook (`/storybook` e `/widgetbook`)

O Hub publica os dois catálogos no mesmo endereço. A integração `integrations/docs-sites.mjs` copia, no build, as pastas abaixo para o `dist`, e as serve no `pnpm hub` para os links funcionarem igual no ambiente local:

| Endereço | Pasta | Como gerar |
| --- | --- | --- |
| `/storybook` | `apps/storybook-react/storybook-static` | `pnpm --filter storybook-react build-storybook` |
| `/widgetbook` | `apps/widgetbook-flutter/build/web` | `pnpm --filter hub build:widgetbook` (precisa do Flutter) |

Se uma pasta não existir, o build avisa e segue sem ela. As pastas não são versionadas: gere de novo depois de mudar os componentes. O Widgetbook é gerado com `--base-href /widgetbook/`; sem isso, ele não carrega fora da raiz.

O card **Componentes React** da home abre a página **Components/Visão geral** do Storybook, que lista todos os componentes a partir das stories (título e `parameters.docs.description.component` do `meta`). Componente novo aparece lá sozinho; basta a story ter a descrição.

## Temas e marca (`/temas`)

O gerador da **marca de cada produto** (o Giro é multimarcas), num painel ao lado de uma amostra nos temas claro e escuro, e todos os componentes do `@giro-ds/react` no tema do Hub (botão no header). O código fica em `src/themes/`; a lógica da marca, em `src/themes/brand.ts`.

Para gerar a marca de um produto:

1. No painel **Marca do produto**, escolha uma cor pronta para cada escala (primária e secundária) ou informe a cor principal (`500`). A página calcula os tons `100`, `300`, `600` e `700` e escolhe a cor `on` (texto sobre a cor) pelo contraste. Em **Ajustar tons**, troque um tom à mão se precisar.
2. Se a marca colidir com sucesso ou alerta (marca verde ou vermelha), troque em **Cores de feedback**; o painel avisa quando a matiz está perto.
3. Se o tema escuro precisar de outros valores (uma marca preta, por exemplo), ative **Escuro com cores próprias** e ajuste a aba **Escuro**. O painel sugere isso quando a marca perde contraste no escuro.
4. Opcional: escolha a família tipográfica (lista do Google Fonts ou nome livre; desmarque o Google Fonts se o produto hospeda a fonte).
5. Confira o contraste (a linha abaixo da fonte abre os pares). Não há botão de aplicar: cada mudança válida já vale no Hub inteiro e fica salva no navegador. Fora do playground, um aviso no canto inferior direito mostra o tema customizado; o **X** volta para a marca do Giro.
6. Em **Exportar**, baixe o `brand.css` (o produto importa logo depois do Giro) e, se quiser, o `brand.json`, para reabrir a marca com **Importar brand.json** e ajustar depois.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';
@import './brand.css';
```

O contrato de marca (quais variáveis o produto pode sobrescrever) está no [README do `@giro-ds/tokens`](../../packages/tokens/README.md).

O Hub usa o build dos pacotes do monorepo. Depois de mudar um componente ou um token, gere de novo para ver na página:

```bash
pnpm --filter @giro-ds/react build
cd packages/tokens && node ./config/style-dictionary.config.js
```

## Como publicar um post

O blog é feito de arquivos Markdown no repositório. Não existe editor no site publicado: o post entra por merge request, e quem revisa o merge request aprova o texto. O site no ar é sempre o da branch `main`.

1. Crie uma branch a partir da `developer`.
2. Rode `pnpm hub` e abra <http://localhost:4321/admin>.
3. Em **Blog**, crie o post. Ele nasce como **rascunho**: aparece no ambiente local com o selo "Rascunho" e fica fora do site publicado. No ambiente local, cada post tem um link **Editar no Tina**, que abre o post direto no editor.
4. Quando o texto estiver pronto, desmarque **Rascunho** e salve. O Tina grava o arquivo em `src/content/blog`.
5. Faça o commit (inclua as imagens novas de `public/images`) e abra o merge request para a `developer`.
6. Depois do merge, o post fica na `developer`. Ele vai ao ar na próxima publicação do site, que parte da `main`: quando a `developer` é levada à `main` e o site é publicado. O RSS (`/rss.xml`), o sitemap e as prévias de link se atualizam sozinhos nessa publicação.

Sem o editor, `pnpm --filter hub new-post` cria o arquivo pelo terminal.

### Regras do post

- **Categoria** obrigatória: Release, Guia, Fundamentos ou Bastidores.
- **Capa** opcional, 16:9, mínimo de 1600 × 900 px. Com capa, o texto alternativo é obrigatório. Sem capa, o card usa a primeira imagem do texto ou o grafismo padrão.
- **Releases** podem listar as versões lançadas e, quando abrem uma geração, o nome dela.
- O post mais recente aparece em destaque no topo do blog.

## Autores

Cada autor é um arquivo em `src/content/authors` (ex.: `time-giro-ds.json`). Para cadastrar alguém, crie o autor em **Autores**, no `/admin`, e faça o commit junto com o post.

| Campo | Uso |
| --- | --- |
| Nome | Obrigatório. Aparece no post e nos cards. |
| Cargo | Opcional. Aparece ao lado do nome no post. |
| Foto | Opcional, quadrada, mínimo de 200 × 200 px. Sem foto, o post mostra as iniciais. |
| Iniciais | Opcional, só quando as do nome não servem, como num time. |
| Perfil | Opcional. Link para GitLab, LinkedIn etc. |

O post aponta para o arquivo do autor. Se o autor não existir, o build falha.

## Acesso

O controle de acesso é o do GitLab: quem tem acesso ao repositório propõe posts, e só quem pode fazer merge na `developer` aprova. O post vai ao ar quando a `developer` chega à `main` e o site é publicado. O TinaCMS roda em modo local, sem login e sem serviço externo.

## Manter em sincronia

As categorias e os campos dos posts e dos autores existem em três lugares. Ao mudar um, mude os outros:

- `src/content.config.ts` (schema que o build valida);
- `tina/config.ts` (campos do editor);
- `scripts/new-post.mjs` (criação pelo terminal).
