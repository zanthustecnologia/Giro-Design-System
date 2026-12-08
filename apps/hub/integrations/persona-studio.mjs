/*
 * O estúdio da Chu (/rascunho/personalidade): ela sozinha, com os atos, as falas e os segredos,
 * para trabalhar na personalidade. Existe só no servidor de desenvolvimento (pnpm dev): fica
 * fora do build publicado, e com ele a lista dos segredos (lib/persona-secrets-studio.ts).
 * A página fica em src/studio, fora de src/pages, para o build não a encontrar.
 */
export default function personaStudio() {
  return {
    name: 'giro-persona-studio',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        injectRoute({
          pattern: '/rascunho/personalidade',
          entrypoint: new URL('../src/studio/personalidade.astro', import.meta.url),
        });
      },
    },
  };
}
