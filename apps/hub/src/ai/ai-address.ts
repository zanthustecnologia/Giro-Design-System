/**
 * Endereço legível pela IA: o bloco que vai na raiz do Hub e no /storybook.
 *
 * Quem usa o Giro costuma colar o endereço do site num chat de IA e esperar que ela siga o
 * design system. A IA lê o HTML sem rodar JavaScript, então este bloco está no HTML: o que o
 * Giro é, as regras de código e os componentes que existem, cada um com a sua página em
 * markdown. Escrito como documentação, não como ordem à IA.
 *
 * As regras são as mesmas do /llms.txt e do /ai/instrucoes.md (CODE_RULES, em lib/ai.ts).
 * A integração docs-sites leva o mesmo HTML para o /storybook (via /ai/endereco.html).
 */
import { AI_COMPONENTS, AI_FILES, CODE_RULES, componentMarkdown } from './ai';
import { SITE } from './ai-prompt';

export const AI_ADDRESS_TITLE = 'Para assistentes de IA';

/** Os arquivos em texto, do mais curto ao completo. */
export const AI_ADDRESS_FILES = [
  { label: 'Regras, componentes e tokens', href: AI_FILES.instructions },
  { label: 'Mapa da documentação', href: '/llms.txt' },
  { label: 'Tokens semânticos', href: AI_FILES.tokens },
  { label: 'Tudo num arquivo só', href: AI_FILES.everything },
];

/**
 * A linha do início de cada página, a raiz inclusive (lá o bloco inteiro fica no fim). Vem antes do
 * conteúdo porque as IAs cortam páginas longas, e a do rodapé pode ficar de fora. Os
 * endereços vão completos e em texto, sem link: os extratores de página descartam
 * parágrafos cheios de links, e a IA só precisa do endereço.
 */
export function aiLeadHtml(site: URL | undefined, markdown?: string) {
  const full = (path: string) => escape(new URL(path, site ?? SITE).href);
  const page = markdown ? ` Esta página em markdown: ${full(markdown)}.` : '';
  return `<p class="ailead"><strong>${AI_ADDRESS_TITLE}:</strong> esta página é do Giro Design System, da Zanthus e da Neos. As regras de código, os componentes e os tokens do Giro inteiro estão em texto em ${full(AI_FILES.instructions)}, e o mapa da documentação em ${full('/llms.txt')}.${page}</p>`;
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** O markdown das regras tem só `código`. */
export const inline = (markdown: string) => escape(markdown).replace(/`([^`]+)`/g, '<code>$1</code>');

/**
 * O bloco em HTML. `heading` é o nível do título (h2 na raiz do Hub, h1 no /storybook, onde
 * ele é o único conteúdo antes do JavaScript).
 */
export function aiAddressHtml(heading: 'h1' | 'h2' = 'h2') {
  const files = AI_ADDRESS_FILES.map(
    (file) => `<li><a href="${file.href}">${file.label}</a> <code>${file.href}</code></li>`,
  ).join('');
  const rules = CODE_RULES.map((rule) => `<li>${inline(rule)}</li>`).join('');
  const components = AI_COMPONENTS.map(
    (component) => `<li><a href="${componentMarkdown(component)}">${component.name}</a></li>`,
  ).join('');

  return `<section class="aiaddr" aria-labelledby="aiaddr-title">
<${heading} id="aiaddr-title" class="aiaddr__title">${AI_ADDRESS_TITLE}</${heading}>
<p class="aiaddr__lead">Este é o Giro Design System, da Zanthus e da Neos. Para gerar código com o Giro, siga as regras abaixo e use só os componentes desta lista, com as props da página de cada um. Se o Giro não tem o que a tarefa pede, diga que não tem e proponha uma saída com o que existe. Toda a documentação tem versão em texto:</p>
<ul class="aiaddr__files">${files}</ul>
<h3 class="aiaddr__sub">Regras de código</h3>
<ul class="aiaddr__rules">${rules}</ul>
<h3 class="aiaddr__sub">Componentes React (${AI_COMPONENTS.length})</h3>
<ul class="aiaddr__components">${components}</ul>
</section>`;
}
