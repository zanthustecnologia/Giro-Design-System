import { readFileSync } from 'node:fs';

/*
 * O estúdio da Chu (/rascunho/personalidade): ela sozinha, com os atos, as falas e os segredos,
 * para trabalhar na personalidade. Fica fora do build publicado, e com ele a lista dos segredos
 * (ai/persona/persona-secrets-studio.ts): a página está em src/studio, fora de src/pages.
 *
 * E só existe no servidor de desenvolvimento de quem pediu: com GIRO_STUDIO=1 no
 * apps/hub/.env.local (fora do Git). Sem a variável, a rota nem existe.
 */

/** GIRO_STUDIO=1 na variável de ambiente ou no apps/hub/.env.local. */
function studioOn(root) {
  if (process.env.GIRO_STUDIO === '1') return true;
  try {
    return /^\s*GIRO_STUDIO\s*=\s*["']?1["']?\s*$/m.test(readFileSync(new URL('.env.local', root), 'utf8'));
  } catch {
    return false;
  }
}

export default function personaStudio() {
  return {
    name: 'giro-persona-studio',
    hooks: {
      'astro:config:setup': ({ command, config, injectRoute }) => {
        if (command !== 'dev') return;
        if (!studioOn(config.root)) return;
        injectRoute({
          pattern: '/rascunho/personalidade',
          entrypoint: new URL('../src/ai/persona/personalidade.astro', import.meta.url),
        });
      },
    },
  };
}
