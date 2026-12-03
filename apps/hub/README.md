# Hub

Site de entrada do Giro Design System: a home com os caminhos para o Storybook, o Widgetbook e o Figma, e o blog. Feito com [Astro](https://astro.build); os posts são editados com o [TinaCMS](https://tina.io) no ambiente local.

## Rodar

Na raiz do monorepo:

```bash
pnpm hub          # site em http://localhost:4321 + editor do blog em /admin
pnpm hub:build    # build de produção em apps/hub/dist
```

## Como publicar um post

O blog é feito de arquivos Markdown no repositório. Não existe editor no site publicado: o post entra no site por merge request, e quem revisa o merge request aprova a publicação.

1. Crie uma branch a partir da `developer`.
2. Rode `pnpm hub` e abra <http://localhost:4321/admin>.
3. Em **Blog**, crie o post. Ele nasce como **rascunho**: aparece no ambiente local com o selo "Rascunho" e fica fora do site publicado.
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
