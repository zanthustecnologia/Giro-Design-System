// tina/config.ts
import { defineConfig } from "tinacms";
var slugify = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
var config_default = defineConfig({
  // Localmente não precisa de credenciais.
  // Para produção, crie uma conta em https://app.tina.io e preencha:
  // clientId: process.env.TINA_CLIENT_ID,
  // token: process.env.TINA_TOKEN,
  branch: process.env.GITHUB_BRANCH ?? process.env.VERCEL_GIT_COMMIT_REF ?? "main",
  build: {
    outputFolder: "admin",
    publicFolder: "public"
  },
  media: {
    tina: {
      mediaRoot: "images",
      publicFolder: "public"
    }
  },
  schema: {
    collections: [
      {
        // Mantenha igual ao schema de authors em src/content.config.ts.
        name: "author",
        label: "Autores",
        path: "src/content/authors",
        format: "json",
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => slugify(values?.name ?? "novo-autor")
          }
        },
        fields: [
          { type: "string", name: "name", label: "Nome", isTitle: true, required: true },
          { type: "string", name: "role", label: "Cargo", description: "Opcional. Aparece ao lado do nome no post." },
          {
            type: "image",
            name: "avatar",
            label: "Foto",
            description: "Opcional. Quadrada, m\xEDnimo de 200 \xD7 200 px. Sem foto, o post mostra as iniciais."
          },
          {
            type: "string",
            name: "initials",
            label: "Iniciais",
            description: "Opcional, at\xE9 2 letras. S\xF3 quando as iniciais do nome n\xE3o servem, como num time.",
            ui: { validate: (value) => value && value.length > 2 ? "Use no m\xE1ximo 2 letras." : void 0 }
          },
          {
            type: "string",
            name: "url",
            label: "Perfil",
            description: "Opcional. Link completo (https://\u2026) para o perfil da pessoa, como GitLab ou LinkedIn.",
            ui: {
              validate: (value) => value && !/^https?:\/\//.test(value) ? "Use um link completo, com https://" : void 0
            }
          }
        ]
      },
      {
        name: "blog",
        label: "Blog",
        path: "src/content/blog",
        format: "md",
        defaultItem: () => ({
          author: "src/content/authors/time-giro-ds.json",
          pubDate: (/* @__PURE__ */ new Date()).toISOString(),
          category: "guia",
          // Todo post nasce como rascunho: aparece no ambiente local, fica fora do site publicado.
          draft: true,
          tags: []
        }),
        ui: {
          filename: {
            readonly: false,
            slugify: (values) => slugify(values?.title ?? "novo-artigo")
          }
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "T\xEDtulo",
            isTitle: true,
            required: true
          },
          {
            type: "string",
            name: "description",
            label: "Descri\xE7\xE3o curta",
            required: true,
            ui: { component: "textarea" }
          },
          {
            type: "datetime",
            name: "pubDate",
            label: "Data de publica\xE7\xE3o",
            required: true
          },
          {
            type: "reference",
            name: "author",
            label: "Autor",
            description: "N\xE3o est\xE1 na lista? Cadastre a pessoa em Autores.",
            required: true,
            collections: ["author"]
          },
          {
            // Mantenha igual a CATEGORIES em src/content.config.ts.
            type: "string",
            name: "category",
            label: "Categoria",
            required: true,
            options: [
              { value: "release", label: "Release" },
              { value: "guia", label: "Guia" },
              { value: "fundamentos", label: "Fundamentos" },
              { value: "bastidores", label: "Bastidores" }
            ]
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            description: "Opcional. Palavras-chave em min\xFAsculas, sem repetir a categoria.",
            list: true
          },
          {
            type: "image",
            name: "cover",
            label: "Imagem de capa",
            description: "Opcional. Propor\xE7\xE3o 16:9, m\xEDnimo de 1600 \xD7 900 px. Sem capa, o card usa a primeira imagem do texto ou o grafismo padr\xE3o."
          },
          {
            type: "string",
            name: "coverAlt",
            label: "Texto alternativo da capa",
            description: "Obrigat\xF3rio quando h\xE1 capa. Descreva o que a imagem mostra.",
            ui: {
              validate: (value, data) => data?.cover && !value?.trim() ? "Descreva a capa para quem usa leitor de tela." : void 0
            }
          },
          {
            type: "object",
            name: "versions",
            label: "Vers\xF5es da release",
            description: "S\xF3 na categoria Release: os pacotes lan\xE7ados e as vers\xF5es publicadas.",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.package ? `${item.package} ${item.version ?? ""}` : "Pacote" })
            },
            fields: [
              { type: "string", name: "package", label: "Pacote", required: true },
              { type: "string", name: "version", label: "Vers\xE3o", required: true }
            ]
          },
          {
            type: "string",
            name: "generation",
            label: "Gera\xE7\xE3o",
            description: "S\xF3 quando a release abre uma nova gera\xE7\xE3o do Giro (ex.: Aicher)."
          },
          {
            type: "boolean",
            name: "draft",
            label: "Rascunho",
            description: "Rascunhos aparecem s\xF3 no ambiente local (pnpm hub), nunca no site publicado."
          },
          {
            type: "rich-text",
            name: "body",
            label: "Conte\xFAdo",
            isBody: true
          }
        ]
      }
    ]
  }
});
export {
  config_default as default
};
