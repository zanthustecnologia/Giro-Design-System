/**
 * O header lê o fundo que passa por baixo dele (scripts/header-ground.ts) e, quando o fundo é do
 * tema oposto (uma capa clara no tema escuro, um bloco escuro no claro), troca o tema só dentro
 * dele. Esta função gera esse CSS a partir dos próprios tokens, para não copiar valores:
 *
 * - `data-ground="light"`: as cores semânticas do tema claro (semantic.css);
 * - `data-ground="dark"`: as do tema escuro (themes/dark.css).
 *
 * Os tokens de botão (components.css) são declarados de novo nos dois casos: eles apontam para
 * as cores semânticas e só resolvem para o tema do header se forem declarados nele.
 */
const declarations = (css: string, keep: (name: string) => boolean) =>
  [...css.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)]
    .filter(([, name]) => keep(name))
    .map(([, name, value]) => `${name}: ${value};`)
    .join('');

export function headerGroundCss(semantic: string, dark: string, components: string) {
  const buttons = declarations(components, (name) => name.startsWith('--button-'));
  const light = declarations(semantic, (name) => name.startsWith('--color-'));
  const darkColors = declarations(dark, (name) => name.startsWith('--color-'));
  return (
    `.header[data-ground='light']{color-scheme:light;${light}${buttons}}` +
    `.header[data-ground='dark']{color-scheme:dark;${darkColors}${buttons}}`
  );
}
