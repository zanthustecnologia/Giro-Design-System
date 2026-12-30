import type { ComponentMetadata } from '../types.js';

/**
 * Reading of JSX shared by the audits (usage-audit, guideline-audit and css-audit). Runs in the
 * browser too, in the Hub: no Node APIs here.
 */

/** Names imported from @giro-ds/react: in `Button as B`, `Button` is the export and `B` the local name. */
export function giroImports(code: string): { name: string; local: string }[] {
  const imports: { name: string; local: string }[] = [];
  for (const [, specifiers] of code.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*['"]@giro-ds\/react['"]/g)) {
    for (const raw of specifiers.split(',')) {
      const [name, local] = raw.trim().replace(/^type\s+/, '').split(/\s+as\s+/).map((part) => part.trim());
      if (name) imports.push({ name, local: local ?? name });
    }
  }
  return imports;
}

/**
 * The tags the code uses for each component, for the components it uses. The imports say the name
 * (`Button as B` → `<B`, and `G_Button` is the Button); a snippet without them uses the name of the
 * component.
 */
export function tagsInUse(code: string, components: ComponentMetadata[]): { component: ComponentMetadata; tags: string[] }[] {
  const imports = giroImports(code);
  return components.flatMap((component) => {
    const locals = imports.filter(({ name }) => name.replace(/^G_/, '') === component.name).map(({ local }) => local);
    const names = locals.length ? [...new Set(locals)] : [component.name];
    const tags = names.filter((name) => new RegExp(`<${name.replace(/\$/g, '\\$')}[\\s/>]`).test(code));
    return tags.length ? [{ component, tags }] : [];
  });
}

/** Calls `visit` for each character outside quotes and brackets. It stops when `visit` returns true. */
function eachTopLevel(text: string, visit: (char: string, index: number) => boolean | void): void {
  let depth = 0;
  let quote = '';
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quote) {
      if (char === '\\') index += 1;
      else if (char === quote) quote = '';
    } else if (char === '"' || char === "'" || char === '`') quote = char;
    else if ('([{'.includes(char)) depth += 1;
    else if (')]}'.includes(char)) depth -= 1;
    else if (depth === 0 && visit(char, index)) return;
  }
}

/** The parts between commas outside quotes and brackets. */
export function splitCommas(text: string): string[] {
  const cuts: number[] = [];
  eachTopLevel(text, (char, index) => void (char === ',' && cuts.push(index)));
  return [...cuts, text.length].map((end, n) => text.slice(n ? cuts[n - 1] + 1 : 0, end).trim()).filter(Boolean);
}

/** Whether one pair of parentheses holds it all: `(a)` does, `(a) + (b)` does not. */
function isWrapped(text: string): boolean {
  if (!text.startsWith('(') || !text.endsWith(')')) return false;
  // Without the first one, the text only leaves the parentheses at its last character.
  let depth = 1;
  return [...text.slice(1, -1)].every((char) => (depth += char === '(' ? 1 : char === ')' ? -1 : 0) > 0);
}

/** The values an expression can have, through its ternaries: `a ? 12 : b ? 8 : c` → 12, 8, c. */
export function branches(expression: string): string[] {
  const text = expression.trim();
  if (isWrapped(text)) return branches(text.slice(1, -1));
  let question = -1;
  let colon = -1;
  let nested = 0;
  eachTopLevel(text, (char, index) => {
    // Not `a?.b` nor `a ?? b`.
    const isQuestion = char === '?' && text[index + 1] !== '?' && text[index - 1] !== '?' && !/^\?\.(?!\d)/.test(text.slice(index, index + 3));
    if (isQuestion) {
      if (question === -1) question = index;
      else nested += 1;
    } else if (char === ':' && question !== -1) {
      if (nested === 0) colon = index;
      else nested -= 1;
    }
    return colon !== -1;
  });
  return colon === -1 ? [text] : [...branches(text.slice(question + 1, colon)), ...branches(text.slice(colon + 1))];
}
