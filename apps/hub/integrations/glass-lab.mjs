/*
 * O laboratório do vidro (/rascunho/vidro): estudos do material nos temas claro e escuro, para
 * decidir o vidro do Giro antes dos tokens. Existe só no servidor de desenvolvimento (pnpm hub):
 * fica fora do build publicado. A página fica em src/studio, fora de src/pages, para o build
 * não a encontrar.
 */
export default function glassLab() {
  return {
    name: 'giro-glass-lab',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command !== 'dev') return;
        injectRoute({
          pattern: '/rascunho/vidro',
          entrypoint: new URL('../src/studio/vidro.astro', import.meta.url),
        });
      },
    },
  };
}
