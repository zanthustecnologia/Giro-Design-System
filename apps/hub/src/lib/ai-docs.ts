/**
 * A documentação de uso dos componentes, para assistentes de IA.
 *
 * O Storybook e o Widgetbook são apps: a IA não consegue ler. O que eles ensinam vem da
 * fonte, no build:
 * - React: o MDX de cada componente no Storybook (Uso, variações, o que fazer e não fazer).
 *   Os exemplos ao vivo (`<Canvas>`) ficam de fora; o texto em volta deles fica.
 * - Flutter: o README de cada componente no pacote `flutter_giro`, como está.
 */
import { GITHUB } from '../components/links';
import flutterData from '../../../../packages/flutter/components.json';

const STORYBOOK_MDX = import.meta.glob('../../../storybook-react/src/stories/Components/*/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const FLUTTER_READMES = import.meta.glob('../../../../packages/flutter/lib/src/components/*/README.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

/* ---------- MDX do Storybook → markdown ---------- */

/** Texto de um trecho JSX: `<code>` vira crase, o resto das tags sai. */
const jsxText = (text: string) =>
  text
    .replace(/\{(['"])(.*?)\1\}/g, '$2')
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** `<UsageGuidelines guidelines={[<>…</>, …]} />` → uma lista. */
const guidelines = (block: string) =>
  [...block.matchAll(/<>([\s\S]*?)<\/>/g)].map(([, item]) => `- ${jsxText(item)}`).filter((line) => line !== '- ');

/** `<ComponentRules rules={[{ negative: {…}, positive: {…} }]} />` → "Errado" e "Certo", na ordem. */
const rules = (block: string) =>
  [
    ...block.matchAll(
      /(negative|positive)\s*:\s*\{[\s\S]*?description\s*:\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|`([^`]*)`)/g,
    ),
  ].map(([, side, a, b, c]) => `- **${side === 'negative' ? 'Errado' : 'Certo'}:** ${jsxText(a ?? b ?? c)}`);

/** Seções que o arquivo para IA já tem, com os dados do código. */
const SKIP_SECTIONS = ['Importação', 'Propriedades'];

/**
 * O MDX de um componente em markdown, a partir da primeira seção (`## Uso`). A introdução e
 * o título ficam de fora: o arquivo para IA já abre com o nome e o resumo do catálogo.
 */
export function storybookMarkdown(mdx: string): string {
  const lines = mdx.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let fence = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (fence || trimmed.startsWith('```')) {
      if (trimmed.startsWith('```')) fence = !fence;
      out.push(line);
      continue;
    }
    if (/^(import|export) /.test(line)) continue;
    const tag = /^<([A-Za-z][\w.]*)/.exec(line)?.[1];
    if (!tag) {
      out.push(line);
      continue;
    }
    // Um bloco JSX: vai até a linha que o fecha, na coluna zero, como a que o abriu.
    let end = i;
    if (!trimmed.endsWith('/>') && !trimmed.endsWith(`</${tag}>`)) {
      while (end + 1 < lines.length && !/^(\/>|<\/\w[\w.]*>)\s*$/.test(lines[end + 1])) end++;
      end++;
    }
    const block = lines.slice(i, end + 1).join('\n');
    if (tag === 'UsageGuidelines') out.push(...guidelines(block));
    if (tag === 'ComponentRules') out.push(...rules(block));
    i = end;
  }

  // Do primeiro `##` em diante, sem as seções repetidas.
  const start = out.findIndex((line) => line.startsWith('## '));
  const body = start < 0 ? [] : out.slice(start);
  const sections: { level: number; title: string; lines: string[] }[] = [];
  for (const line of body) {
    const heading = /^(#{2,6}) (.+)$/.exec(line);
    if (heading) sections.push({ level: heading[1].length, title: heading[2].trim(), lines: [] });
    else sections.at(-1)?.lines.push(line);
  }

  // Um título sem texto e sem subtítulo com texto sai (ex.: uma variação só com o exemplo ao vivo).
  let skipLevel = 0;
  const kept = sections.filter((section, index) => {
    if (skipLevel && section.level > skipLevel) return false;
    skipLevel = SKIP_SECTIONS.includes(section.title) ? section.level : 0;
    if (skipLevel) return false;
    const hasText = (s: (typeof sections)[number]) => s.lines.some((line) => line.trim());
    if (hasText(section)) return true;
    for (const next of sections.slice(index + 1)) {
      if (next.level <= section.level) break;
      if (hasText(next)) return true;
    }
    return false;
  });

  return kept
    .map((section) => {
      const text = section.lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
      return `${'#'.repeat(section.level)} ${section.title}${text ? `\n\n${text}` : ''}`;
    })
    .join('\n\n');
}

/** O uso do componente React no Storybook, em markdown, pelo nome da pasta (o nome do componente). */
export function storybookDocs(name: string): string | undefined {
  const entry = Object.entries(STORYBOOK_MDX).find(([file]) => file.split('/').at(-2) === name);
  const markdown = entry && storybookMarkdown(entry[1]);
  return markdown || undefined;
}

/* ---------- README do Flutter ---------- */

const FLUTTER_ROOT = 'packages/flutter';

export interface AiFlutterComponent {
  /** Nome oficial, igual no Figma e no React. */
  name: string;
  slug: string;
  widget: string;
  status: 'giro' | 'theme' | 'material' | 'missing';
  flutterOnly: boolean;
  /** O primeiro parágrafo do README, numa linha. */
  summary: string;
  /** O README do componente, com os links relativos trocados por endereços do repositório. */
  readme: string;
}

/** O primeiro parágrafo depois do título, sem as marcas de ênfase. */
const firstParagraph = (readme: string) =>
  (readme.split(/\n\s*\n/).find((block) => block.trim() && !block.trim().startsWith('#')) ?? '')
    .replace(/\*\*|`/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Os componentes do Giro que existem no Flutter e têm README (os `missing` ficam de fora). */
export const AI_FLUTTER: AiFlutterComponent[] = Object.entries(
  flutterData.components as Record<string, { status: AiFlutterComponent['status']; widget?: string; readme?: string; flutterOnly?: boolean }>,
)
  .flatMap(([name, entry]) => {
    if (!entry.readme || entry.status === 'missing') return [];
    const source = Object.entries(FLUTTER_READMES).find(([file]) => file.endsWith(`/${entry.readme}`))?.[1];
    if (!source) throw new Error(`[ai-docs] README do Flutter não encontrado: ${entry.readme}`);
    const folder = entry.readme.split('/').slice(0, -1).join('/');
    const readme = source.replace(/\r\n/g, '\n').replace(/\]\((\.\.?\/[^)#\s]+)(#[^)]*)?\)/g, (_, relative: string, anchor = '') => {
      const parts = `${folder}/${relative}`.split('/');
      const resolved: string[] = [];
      for (const part of parts) {
        if (part === '..') resolved.pop();
        else if (part !== '.') resolved.push(part);
      }
      return `](${GITHUB}/blob/developer/${FLUTTER_ROOT}/${resolved.join('/')}${anchor})`;
    });
    return [
      {
        name,
        slug: kebab(name),
        widget: entry.widget ?? name,
        status: entry.status,
        flutterOnly: Boolean(entry.flutterOnly),
        summary: firstParagraph(readme),
        readme,
      },
    ];
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const flutterMarkdown = (component: AiFlutterComponent) => `/ai/flutter/${component.slug}.md`;
