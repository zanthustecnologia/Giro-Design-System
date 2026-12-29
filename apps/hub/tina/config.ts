import { defineConfig } from 'tinacms';

/** Nome do arquivo a partir de um texto: "Olá, Mundo" → "ola-mundo". */
const slugify = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default defineConfig({
  // Localmente não precisa de credenciais.
  // Para produção, crie uma conta em https://app.tina.io e preencha:
  // clientId: process.env.TINA_CLIENT_ID,
  // token: process.env.TINA_TOKEN,
  branch: process.env.GITHUB_BRANCH ?? process.env.VERCEL_GIT_COMMIT_REF ?? 'main',

  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },

  media: {
    tina: {
      mediaRoot: 'images',
      publicFolder: 'public',
    },
  },

  schema: {
    collections: [
      {
        // Mantenha igual ao schema de authors em src/content.config.ts.
        name: 'author',
        label: 'Autores',
        path: 'src/content/authors',
        format: 'json',
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => slugify(values?.name ?? 'novo-autor'),
          },
        },
        fields: [
          { type: 'string', name: 'name', label: 'Nome', isTitle: true, required: true },
          { type: 'string', name: 'role', label: 'Cargo', description: 'Opcional. Aparece ao lado do nome no post.' },
          {
            type: 'image',
            name: 'avatar',
            label: 'Foto',
            description: 'Opcional. Quadrada, mínimo de 200 × 200 px. Sem foto, o post mostra as iniciais.',
          },
          {
            type: 'string',
            name: 'initials',
            label: 'Iniciais',
            description: 'Opcional, até 2 letras. Só quando as iniciais do nome não servem, como num time.',
            ui: { validate: (value) => (value && value.length > 2 ? 'Use no máximo 2 letras.' : undefined) },
          },
          {
            type: 'string',
            name: 'url',
            label: 'Perfil',
            description: 'Opcional. Link completo (https://…) para o perfil da pessoa, como GitLab ou LinkedIn.',
            ui: {
              validate: (value) => (value && !/^https?:\/\//.test(value) ? 'Use um link completo, com https://' : undefined),
            },
          },
        ],
      },
      {
        name: 'blog',
        label: 'Blog',
        path: 'src/content/blog',
        format: 'md',
        defaultItem: () => ({
          author: 'src/content/authors/time-giro-ds.json',
          pubDate: new Date().toISOString(),
          category: 'guia',
          // Todo post nasce como rascunho: aparece no ambiente local, fica fora do site publicado.
          draft: true,
          tags: [],
        }),
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => slugify(values?.title ?? 'novo-artigo'),
          },
        },
        fields: [
          {
            type: 'string',
            name: 'title',
            label: 'Título',
            isTitle: true,
            required: true,
          },
          {
            type: 'string',
            name: 'description',
            label: 'Descrição curta',
            required: true,
            ui: { component: 'textarea' },
          },
          {
            type: 'datetime',
            name: 'pubDate',
            label: 'Data de publicação',
            required: true,
          },
          {
            type: 'reference',
            name: 'author',
            label: 'Autor',
            description: 'Não está na lista? Cadastre a pessoa em Autores.',
            required: true,
            collections: ['author'],
          },
          {
            // Mantenha igual a CATEGORIES em src/content.config.ts.
            type: 'string',
            name: 'category',
            label: 'Categoria',
            required: true,
            options: [
              { value: 'release', label: 'Release' },
              { value: 'guia', label: 'Guia' },
              { value: 'fundamentos', label: 'Fundamentos' },
              { value: 'bastidores', label: 'Bastidores' },
            ],
          },
          {
            type: 'string',
            name: 'tags',
            label: 'Tags',
            description: 'Opcional. Palavras-chave em minúsculas, sem repetir a categoria.',
            list: true,
          },
          {
            type: 'image',
            name: 'cover',
            label: 'Imagem de capa',
            description:
              'Opcional. Proporção 16:9, mínimo de 1600 × 900 px. Sem capa, o card usa a primeira imagem do texto ou o grafismo padrão.',
          },
          {
            type: 'string',
            name: 'coverAlt',
            label: 'Texto alternativo da capa',
            description: 'Obrigatório quando há capa. Descreva o que a imagem mostra.',
            ui: {
              validate: (value, data) =>
                data?.cover && !value?.trim() ? 'Descreva a capa para quem usa leitor de tela.' : undefined,
            },
          },
          {
            type: 'object',
            name: 'versions',
            label: 'Versões da release',
            description: 'Só na categoria Release: os pacotes lançados e as versões publicadas.',
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.package ? `${item.package} ${item.version ?? ''}` : 'Pacote' }),
            },
            fields: [
              { type: 'string', name: 'package', label: 'Pacote', required: true },
              { type: 'string', name: 'version', label: 'Versão', required: true },
            ],
          },
          {
            type: 'string',
            name: 'generation',
            label: 'Geração',
            description: 'Só quando a release abre uma nova geração do Giro (ex.: Aicher).',
          },
          {
            type: 'boolean',
            name: 'draft',
            label: 'Rascunho',
            description: 'Rascunhos aparecem só no ambiente local (pnpm hub), nunca no site publicado.',
          },
          {
            type: 'rich-text',
            name: 'body',
            label: 'Conteúdo',
            isBody: true,
          },
        ],
      },
    ],
  },
});
