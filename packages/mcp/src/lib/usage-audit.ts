import { COMPONENTS, REACT_EXPORTS } from '../data/react/components.js';
import { DEPRECATED_PROPS } from '../data/react/migration.js';

import type { ComponentMetadata } from '../types.js';

const EXPORTED = new Set(REACT_EXPORTS);

/**
 * Component usage audit shared by review-giro-usage, review-giro-file and the Hub's
 * "Giro para IA" console (which runs it in the browser, so: no Node APIs here).
 *
 * Returns findings as data; each caller writes them in its own words and language.
 */
export type UsageFinding =
  /** Imported from @giro-ds/react but not exported by it. */
  | { kind: 'unknown-import'; name: string }
  /** A prop the component does not declare. */
  | { kind: 'unknown-prop'; component: string; prop: string; known: string[] }
  /** A required prop that is not passed. */
  | { kind: 'missing-prop'; component: string; prop: string; type: string }
  /** A prop that still works but is on its way out. */
  | { kind: 'deprecated-prop'; component: string; prop: string; since?: string; replacement?: string; note: string };

export interface UsageAudit {
  /** Giro components used in the code, in catalog order. */
  components: string[];
  findings: UsageFinding[];
}

/** Props every component takes, besides its own. */
const ALWAYS_ALLOWED = new Set(['className', 'style', 'ref', 'key', 'id', 'children']);

/** One opening tag: its attribute names, whether it spreads props and whether it self-closes. */
interface OpeningTag {
  attributes: string[];
  spreads: boolean;
  selfClosing: boolean;
}

/**
 * Every opening tag of `name`. Reads character by character, so `=>` and `>` inside `{…}`
 * or quotes do not end the tag.
 */
function openingTags(code: string, name: string): OpeningTag[] {
  const tags: OpeningTag[] = [];
  for (const match of code.matchAll(new RegExp(`<${name}(?=[\\s/>])`, 'g'))) {
    let depth = 0;
    let quote = '';
    let flat = '';
    let index = (match.index ?? 0) + match[0].length;
    for (; index < code.length; index += 1) {
      const char = code[index];
      if (quote) {
        if (char === quote) quote = '';
        continue;
      }
      if (char === '"' || char === "'" || char === '`') {
        if (depth === 0) flat += ' ';
        quote = char;
      } else if (char === '{') {
        if (depth === 0) flat += '{';
        depth += 1;
      } else if (char === '}') {
        depth -= 1;
        if (depth === 0) flat += '}';
      } else if (char === '>' && depth === 0) break;
      else if (depth === 0) flat += char;
    }
    const selfClosing = flat.trimEnd().endsWith('/');
    // A `{…}` that is not an attribute value is a spread (`{...props}`).
    const spreads = /(?:^|\s)\{\}/.test(flat);
    const attributes = [...flat.matchAll(/(?:^|\s)([A-Za-z][\w-]*)(?=\s*=|\s|\/|$)/g)].map((found) => found[1]);
    tags.push({ attributes, spreads, selfClosing });
  }
  return tags;
}

/** Names imported from @giro-ds/react (`B` in `A as B` is the local name; the export is `A`). */
function giroImports(code: string): string[] {
  const names: string[] = [];
  for (const [, specifiers] of code.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*['"]@giro-ds\/react['"]/g)) {
    for (const raw of specifiers.split(',')) {
      const name = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
      if (name) names.push(name);
    }
  }
  return names;
}

function deprecationOf(component: ComponentMetadata, prop: string): UsageFinding | undefined {
  const declared = component.props.find((entry) => entry.name === prop);
  if (declared?.deprecated) return { kind: 'deprecated-prop', component: component.name, prop, note: declared.deprecated };
  // The migration list is history: it only applies when the replacement exists in the current
  // API (Dialog went back to `show`, so "show → open" no longer holds). Same rule as the
  // auto-fix in review-giro-file.
  const listed = DEPRECATED_PROPS.find((entry) => entry.component === component.name && entry.prop === prop);
  const current = new Set(component.props.map((entry) => entry.name));
  const replacementExists = listed?.replacement && /^\w+$/.test(listed.replacement) ? current.has(listed.replacement) : !current.has(prop);
  if (listed && replacementExists) {
    return { kind: 'deprecated-prop', component: component.name, prop, since: listed.since, replacement: listed.replacement, note: listed.note };
  }
  return undefined;
}

/**
 * Audits JSX that uses @giro-ds/react.
 * - Unknown props are only reported for components that do not inherit HTML attributes
 *   (`extends`): for the others, `onClick` or `disabled` are valid and not listed.
 * - Required props are not reported when the tag spreads props (`{...props}`), and
 *   `children` is not required from a tag that has content.
 * - Imports from @giro-ds/react are checked against `exported`, by default every name the
 *   package exports (generated from its source by scripts/generate.ts).
 */
export function auditUsage(code: string, exported: Set<string> = EXPORTED): UsageAudit {
  const findings: UsageFinding[] = [];
  for (const name of giroImports(code)) if (!exported.has(name)) findings.push({ kind: 'unknown-import', name });

  const used = COMPONENTS.filter((component) => new RegExp(`<${component.name}[\\s/>]`).test(code));
  for (const component of used) {
    const known = component.props.map((prop) => prop.name);
    const inherits = (component.extends ?? []).length > 0;
    for (const tag of openingTags(code, component.name)) {
      for (const prop of new Set(tag.attributes)) {
        const deprecated = deprecationOf(component, prop);
        if (deprecated) findings.push(deprecated);
        else if (!inherits && !known.includes(prop) && !ALWAYS_ALLOWED.has(prop) && !/^(aria|data)-/.test(prop)) {
          findings.push({ kind: 'unknown-prop', component: component.name, prop, known });
        }
      }
      if (tag.spreads) continue;
      for (const prop of component.props.filter((entry) => entry.required)) {
        if (prop.name === 'children' && !tag.selfClosing) continue;
        if (!tag.attributes.includes(prop.name)) findings.push({ kind: 'missing-prop', component: component.name, prop: prop.name, type: prop.type });
      }
    }
  }

  const unique = new Map(findings.map((finding) => [JSON.stringify(finding), finding]));
  return { components: used.map((component) => component.name), findings: [...unique.values()] };
}
