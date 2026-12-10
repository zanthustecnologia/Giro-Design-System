# Hub

Site de entrada do Giro Design System: a home com os caminhos para o Storybook, o Widgetbook e o Figma, a página Temas e marca e o blog. Feito com [Astro](https://astro.build); os posts são editados com o [TinaCMS](https://tina.io) no ambiente local.

## Rodar

Na raiz do monorepo:

```bash
pnpm hub              # site em http://localhost:4321 + editor do blog em /admin
pnpm hub:build        # build do Hub em apps/hub/dist (com o Storybook e o Widgetbook já gerados)
pnpm hub:build:site   # gera o Storybook e o Widgetbook e depois o Hub: o site completo
```

## Nome da página na aba

A aba do navegador mostra `Página · Giro`: o nome da página primeiro, porque a aba corta o fim, e o ponto médio no lugar de traço. A página nova passa ao `Layout` só o nome, igual ao do `h1`; o layout acrescenta o resto.

| Página | `Layout` recebe | A aba mostra |
| --- | --- | --- |
| Início | nada | Giro Design System |
| Qualquer página | `title="Contribua"` | Contribua · Giro |
| Página de seção (Fundamentos, IA) | o `SectionLayout` passa o nome da página | Cores · Giro |
| Blog | `title={post.data.title} site="Blog do Giro"` | Título do post · Blog do Giro |

Não escreva "Giro", "Giro Design System" nem traço no `title`.

## Storybook e Widgetbook (`/storybook` e `/widgetbook`)

O Hub publica os dois catálogos no mesmo endereço. A integração `integrations/docs-sites.mjs` copia, no build, as pastas abaixo para o `dist`, e as serve no `pnpm hub` para os links funcionarem igual no ambiente local:

| Endereço | Pasta | Como gerar |
| --- | --- | --- |
| `/storybook` | `apps/storybook-react/storybook-static` | `pnpm --filter storybook-react build-storybook` |
| `/widgetbook` | `apps/widgetbook-flutter/build/web` | `pnpm --filter hub build:widgetbook` (precisa do Flutter) |

Se uma pasta não existir, o build avisa e segue sem ela. As pastas não são versionadas: gere de novo depois de mudar os componentes. O Widgetbook é gerado com `--base-href /widgetbook/`; sem isso, ele não carrega fora da raiz.

O card **Componentes React** da home abre a página **Components/Visão geral** do Storybook, que lista todos os componentes a partir das stories (título e `parameters.docs.description.component` do `meta`). Componente novo aparece lá sozinho; basta a story ter a descrição.

## Temas e marca (`/temas`)

O gerador da **marca de um produto whitelabel**, num painel ao lado de uma amostra nos temas claro e escuro, e todos os componentes do `@giro-ds/react` no tema do Hub (botão no header). O código fica em `src/components/playground`; a lógica da marca, em `src/lib/brand.ts`.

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

## Métricas (`/metricas`, interna)

Onde o Giro é usado nos projetos do GitLab, em que versão, quais componentes e onde outra biblioteca de UI faz o papel dele. Os filtros agrupam por semana, mês ou ano, escolhem o período e recortam por pacote, projeto e componente; cada número mostra a diferença para o período anterior. Embaixo, a saúde do Giro, tirada do próprio monorepo.

A página é interna: os dados têm nome de projeto. Por isso ela só existe no servidor de desenvolvimento de quem a liga, e nunca no build publicado. Os dados ficam fora do monorepo, na pasta `giro-metricas`, ao lado dele, porque o monorepo tem um espelho público.

**Uma vez só:**

1. No `.env.local` da raiz do monorepo (fora do Git), ponha o endereço do GitLab da empresa e o seu token pessoal com o escopo `read_api`: `GITLAB_URL=<endereço>` e `GITLAB_TOKEN=<token>`. O endereço fica fora do código porque o monorepo tem um espelho público.
2. No `apps/hub/.env.local` (fora do Git), ponha `GIRO_METRICS=1`. Para guardar os dados em outra pasta, ponha também `GIRO_METRICS_DIR=<pasta>`.

**Para atualizar o relatório**, quando quiser, na raiz do monorepo:

```bash
pnpm reports generate
```

O comando (`scripts/metrics/reports.mjs`, que chama o `collect.mjs`) só lê o GitLab. Ele varre o grupo `web` e grava o retrato da semana ISO (`2026-W50.json`) na pasta das métricas; gerar de novo na mesma semana substitui o retrato dela. Se a pasta for o clone de um repositório Git, `GIRO_METRICS_PUSH=1` faz o commit e o push do retrato.

**Para conferir:** `pnpm reports check` confere o último retrato por um caminho diferente da coleta (`check.mjs`). Nos projetos que ficaram de fora, procura o Giro em todas as branches com commit no último ano; nos que usam, clona a branch lida numa pasta temporária e recalcula pacotes, versões e componentes com `git grep`. Sai com código 1 se algum projeto com o Giro faltou ou se algum número não bate com o código. Leva alguns minutos e só lê.

**Para ver:** `pnpm hub` e <http://localhost:4321/metricas>.

O mês e o ano não têm coleta própria: a página usa o último retrato de cada período, porque o retrato é um estado (quem usa, em que versão). Os downloads se somam: cada retrato guarda os downloads diários do último ano no npm. O que a página conta está no fim dela, em "Como medimos".

## Como publicar um post

O blog é feito de arquivos Markdown no repositório. Não existe editor no site publicado: o post entra no site por merge request, e quem revisa o merge request aprova a publicação.

1. Crie uma branch a partir da `developer`.
2. Rode `pnpm hub` e abra <http://localhost:4321/admin>.
3. Em **Blog**, crie o post. Ele nasce como **rascunho**: aparece no ambiente local com o selo "Rascunho" e fica fora do site publicado. No ambiente local, cada post tem um link **Editar no Tina**, que abre o post direto no editor.
4. Quando o texto estiver pronto, desmarque **Rascunho** e salve. O Tina grava o arquivo em `src/content/blog`.
5. Faça o commit (inclua as imagens novas de `public/images`) e abra o merge request para a `developer`.
6. Depois do merge, o pipeline gera o site. O RSS (`/rss.xml`), o sitemap e as prévias de link se atualizam sozinhos.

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

O controle de acesso é o do GitLab: quem tem acesso ao repositório propõe posts, e só quem pode fazer merge na `developer` publica. O TinaCMS roda em modo local, sem login e sem serviço externo.

## Manter em sincronia

As categorias e os campos dos posts e dos autores existem em três lugares. Ao mudar um, mude os outros:

- `src/content.config.ts` (schema que o build valida);
- `tina/config.ts` (campos do editor);
- `scripts/new-post.mjs` (criação pelo terminal).
