import { COMPONENTS, NATIVE_ATTRIBUTES, REACT_EXPORTS, SHARED_NATIVE_ATTRIBUTES } from '../data/react/components.js';
import { DEPRECATED_PROPS } from '../data/react/migration.js';
import { branches, giroImports, tagsInUse } from './jsx.js';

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
  /** A literal outside the values the prop accepts (`variant="primary"`). */
  | { kind: 'invalid-value'; component: string; prop: string; value: string; accepted: string[] }
  /** A required prop that is not passed. */
  | { kind: 'missing-prop'; component: string; prop: string; type: string }
  /** A prop that others in the tag need (`iconOnly` needs `icon`), and is not passed. */
  | { kind: 'missing-dependency'; component: string; prop: string; requiredBy: string[] }
  /** A prop that still works but is on its way out. */
  | { kind: 'deprecated-prop'; component: string; prop: string; since?: string; replacement?: string; note: string };

export interface UsageAudit {
  /** Giro components used in the code, in catalog order. */
  components: string[];
  findings: UsageFinding[];
}

/** Props every component takes, besides its own. */
const ALWAYS_ALLOWED = new Set(['className', 'style', 'ref', 'key', 'id', 'children']);

/**
 * The native attributes a component also takes, when it inherits them (`extends`): generated
 * from React's own types, so `onClick` is valid and `onClik` is not.
 */
const nativeAttributes = (component: ComponentMetadata): Set<string> =>
  new Set(component.name in NATIVE_ATTRIBUTES ? [...SHARED_NATIVE_ATTRIBUTES, ...NATIVE_ATTRIBUTES[component.name]] : []);

/** One opening tag: its attributes, whether it spreads props and whether it self-closes. */
interface OpeningTag {
  /** Attribute → its value as written: `'text'` with the quotes, or the code inside `{…}`. */
  attributes: Map<string, string>;
  spreads: boolean;
  selfClosing: boolean;
}

/**
 * Every opening tag of `name`. Reads character by character, so `=>` and `>` inside `{…}`
 * or quotes do not end the tag. Comments are skipped: their words are not attributes.
 */
function openingTags(code: string, name: string): OpeningTag[] {
  const tags: OpeningTag[] = [];
  for (const match of code.matchAll(new RegExp(`<${name}(?=[\\s/>])`, 'g'))) {
    let depth = 0;
    let quote = '';
    /** The tag without its values: each one is `{#n}`, its position in `values`. */
    let flat = '';
    const values: string[] = [];
    let start = 0;
    let index = (match.index ?? 0) + match[0].length;
    for (; index < code.length; index += 1) {
      const char = code[index];
      if (quote) {
        if (char !== quote) continue;
        quote = '';
        if (depth === 0) {
          flat += `{#${values.length}}`;
          values.push(code.slice(start, index + 1));
        }
        continue;
      }
      const comment = char === '/' && (code[index + 1] === '*' ? '*/' : code[index + 1] === '/' && depth === 0 ? '\n' : '');
      if (comment) {
        const end = code.indexOf(comment, index + 2);
        if (end === -1) break;
        index = end + comment.length - 1;
        flat += ' ';
        continue;
      }
      if (char === '"' || char === "'" || char === '`') {
        if (depth === 0) start = index;
        quote = char;
      } else if (char === '{') {
        if (depth === 0) start = index + 1;
        depth += 1;
      } else if (char === '}') {
        depth -= 1;
        if (depth === 0) {
          flat += `{#${values.length}}`;
          values.push(code.slice(start, index).trim());
        }
      } else if (char === '>' && depth === 0) break;
      else if (depth === 0) flat += char;
    }
    const selfClosing = flat.trimEnd().endsWith('/');
    // A `{…}` that is not an attribute value is a spread (`{...props}`).
    const spreads = /(?:^|\s)\{#\d+\}/.test(flat.replace(/=\s+/g, '='));
    const attributes = new Map<string, string>();
    for (const [, name, value] of flat.matchAll(/(?:^|[\s}])([A-Za-z][\w-]*)(?:\s*=\s*\{#(\d+)\}|(?=[\s/]|$))/g)) {
      // No value is `true`, as in JSX.
      attributes.set(name, value === undefined ? 'true' : values[Number(value)]);
    }
    tags.push({ attributes, spreads, selfClosing });
  }
  return tags;
}

const LITERAL = String.raw`'[^']*'|"[^"]*"|-?\d+(?:\.\d+)?|true|false|null|undefined`;
const LITERAL_UNION = new RegExp(`^(?:${LITERAL})(?:\\s*\\|\\s*(?:${LITERAL}))*$`);

/** The values a prop accepts, when its type is only literals: `'sm' | 'lg'` → sm, lg. */
function acceptedValues(type: string): string[] | undefined {
  const union = type.replace(/[()]/g, '').trim();
  // Just `boolean` or `true` has nothing to choose from.
  if (!LITERAL_UNION.test(union) || !/['"\d]/.test(union)) return undefined;
  return [...union.matchAll(new RegExp(LITERAL, 'g'))].map(([value]) => value.replace(/"/g, "'"));
}

/** A literal as the types write it (`"sm"` → `'sm'`); undefined for whatever the code does not spell out. */
function literalOf(written: string): string | undefined {
  const text = written.match(/^(["'`])([^"'`]*)\1$/);
  if (text) return text[2].includes('${') ? undefined : `'${text[2]}'`;
  return /^(?:-?\d+(?:\.\d+)?|true|false)$/.test(written) ? written : undefined;
}

/**
 * The literals outside the accepted values, also in each side of a ternary. A variable or a
 * template with `${}` is not checked: better to let it pass than to flag it wrong.
 */
function invalidValues(component: ComponentMetadata, prop: string, written: string): UsageFinding[] {
  const accepted = acceptedValues(component.props.find((entry) => entry.name === prop)?.type ?? '');
  if (!accepted) return [];
  const plain = (value: string) => value.replace(/'/g, '');
  return branches(written)
    .map(literalOf)
    .filter((value): value is string => value !== undefined && !accepted.includes(value))
    .map((value) => ({ kind: 'invalid-value', component: component.name, prop, value: plain(value), accepted: accepted.map(plain) }));
}

/**
 * The props that others in the tag need and are missing. A requirement of one value (`iconOnly` as
 * `true`) only counts when the code writes that value: a variable can have another.
 */
function missingDependencies(component: ComponentMetadata, tag: OpeningTag): UsageFinding[] {
  const missing = new Map<string, string[]>();
  for (const entry of component.props) {
    const written = tag.attributes.get(entry.name);
    if (written === undefined) continue;
    const values = branches(written);
    if (values.every((value) => value === 'undefined')) continue;
    for (const { prop, when } of entry.requires ?? []) {
      if (tag.attributes.has(prop) || (prop === 'children' && !tag.selfClosing)) continue;
      if (when !== undefined && !values.some((value) => literalOf(value) === when)) continue;
      missing.set(prop, [...new Set([...(missing.get(prop) ?? []), entry.name])]);
    }
  }
  return [...missing].map(([prop, requiredBy]) => ({ kind: 'missing-dependency', component: component.name, prop, requiredBy }));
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
 * - A prop is unknown when it is not one of the component's, nor a native attribute the
 *   component inherits (`extends`), nor `aria-*` or `data-*`.
 * - A literal value is checked when the type of the prop is a union of literals.
 * - A prop that needs another one (`requires`, read from the types) is checked too, except when
 *   the tag spreads props.
 * - A component is found by its local name (`Button as B` → `<B`).
 * - Required props are not reported when the tag spreads props (`{...props}`), and
 *   `children` is not required from a tag that has content.
 * - Imports from @giro-ds/react are checked against `exported`, by default every name the
 *   package exports (generated from its source by scripts/generate.ts).
 */
export function auditUsage(code: string, exported: Set<string> = EXPORTED): UsageAudit {
  const findings: UsageFinding[] = [];
  for (const { name } of giroImports(code)) if (!exported.has(name)) findings.push({ kind: 'unknown-import', name });

  const used = tagsInUse(code, COMPONENTS);
  for (const { component, tags } of used) {
    const known = component.props.map((prop) => prop.name);
    const native = nativeAttributes(component);
    for (const tag of tags.flatMap((name) => openingTags(code, name))) {
      for (const [prop, value] of tag.attributes) {
        const deprecated = deprecationOf(component, prop);
        const invalid = invalidValues(component, prop, value);
        if (deprecated) findings.push(deprecated);
        else if (invalid.length) findings.push(...invalid);
        else if (!known.includes(prop) && !native.has(prop) && !ALWAYS_ALLOWED.has(prop) && !/^(aria|data)-/.test(prop)) {
          findings.push({ kind: 'unknown-prop', component: component.name, prop, known });
        }
      }
      if (tag.spreads) continue;
      for (const prop of component.props.filter((entry) => entry.required)) {
        if (prop.name === 'children' && !tag.selfClosing) continue;
        if (!tag.attributes.has(prop.name)) findings.push({ kind: 'missing-prop', component: component.name, prop: prop.name, type: prop.type });
      }
      findings.push(...missingDependencies(component, tag));
    }
  }

  const unique = new Map(findings.map((finding) => [JSON.stringify(finding), finding]));
  return { components: used.map(({ component }) => component.name), findings: [...unique.values()] };
}
