/**
 * generate.ts — Auto-generates src/data/components.generated.ts from .types.ts source files
 * Run: pnpm --filter @giro-ds/mcp generate
 */
import { Project, JSDocableNode, Node, PropertySignature } from 'ts-morph';
import { collectProps, type Prop, type Requirement, type Shape } from './lib/collect-props.js';
import * as path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';

import type { PropRequirement } from '../src/types.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// GIRO_REACT_DIR lê outra cópia do pacote React (a de uma versão publicada, extraída da tag), e
// GIRO_API_JSON grava só a API pública em JSON, sem mexer nos metadados. É o que o
// scripts/check-breaking.mjs da raiz usa para comparar a versão publicada com a atual.
const REACT_DIR = process.env.GIRO_REACT_DIR
  ? path.resolve(process.env.GIRO_REACT_DIR)
  : path.resolve(__dirname, '../../react');
const API_JSON = process.env.GIRO_API_JSON;

const COMPONENTS_DIR = path.join(REACT_DIR, 'src/components');
const OUTPUT_FILE = path.resolve(__dirname, '../src/data/components.generated.ts');
const PACKAGE_INDEX = path.join(REACT_DIR, 'src/index.ts');

const SKIP_DIRS = ['.deprecated'];

/**
 * Texto com fim de linha LF em qualquer máquina. No Windows, o Git baixa os fontes com CRLF, e o
 * \r ia parar nas descrições e exemplos: o arquivo saía diferente do gerado no Linux (a CI).
 */
const lf = (_key: string, value: unknown) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n') : value);

interface PropEntry {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
  since?: string;
  deprecated?: string;
  /** Props this one needs, read from the unions of the type. */
  requires?: PropRequirement[];
}

interface TypeEntry {
  name: string;
  description: string;
  props: PropEntry[];
}

interface ComponentEntry {
  name: string;
  description: string;
  category: string;
  props: PropEntry[];
  /** Inherited types that are not listed prop by prop, as written (`React.HTMLAttributes<HTMLDivElement>`). */
  extends: string[];
  /** Types the props refer to by name (items, nested props), with their fields. */
  types: TypeEntry[];
  examples: string[];
  keywords: string[];
  /** Native attributes inherited from React's types; empty without `extends`. Not in the metadata: see main(). */
  native: string[];
}

/** One project for every component, so imports (BaseProps, ScalableProps…) resolve. */
const project = new Project({
  tsConfigFilePath: path.join(REACT_DIR, 'tsconfig.json'),
  skipAddingFilesFromTsConfig: true,
});

function extractJsDocComment(node: JSDocableNode): string {
  const docs = node.getJsDocs();
  if (!docs.length) return '';
  return docs.map(d => d.getDescription().trim()).join(' ').trim();
}

function extractExamples(node: JSDocableNode): string[] {
  const docs = node.getJsDocs();
  const examples: string[] = [];
  for (const doc of docs) {
    for (const tag of doc.getTags()) {
      if (tag.getTagName() === 'example') {
        const text = tag.getText()
          .replace(/\r\n/g, '\n')          // normalize Windows line endings
          .replace(/^@example\s*/m, '')    // remove @example prefix
          .replace(/^\s*\*\s?/gm, '')      // strip JSDoc * prefixes from each line
          .replace(/^```tsx?\n/, '')       // remove opening code fence
          .replace(/\n```\s*$/, '')        // remove closing code fence
          .trim();
        if (text) examples.push(text);
      }
    }
  }
  return examples;
}

function getTypeText(prop: PropertySignature): string {
  try {
    return prop.getTypeNode()?.getText() ?? prop.getType().getText();
  } catch {
    return 'unknown';
  }
}

function deriveKeywords(name: string, description: string): string[] {
  const words = `${name} ${description}`.toLowerCase()
    .replace(/[^a-záàâãéèêíïóôõöúüç\s]/gi, ' ')
    .split(/\s+/)
    .filter(w => w.length > 3);
  return [...new Set(words)];
}

function toPropEntries({ props, requirements }: { props: Map<string, Prop>; requirements: Requirement[] }): PropEntry[] {
  return [...props].map(([name, entry]) => {
    const requires = requirements.filter(r => r.prop === name).map(({ requires: prop, when }) => ({ prop, ...(when && { when }) }));
    const prop = entry.declarations.find(p => getTypeText(p) !== 'never') ?? entry.declarations[0];
    const propDescription = extractJsDocComment(prop as unknown as JSDocableNode);
    const typeText = entry.type;

    // Extract @default, @since, @deprecated from JSDoc
    let defaultValue: string | undefined;
    let since: string | undefined;
    let deprecated: string | undefined;
    const jsDocs = entry.declarations.flatMap(p => p.getJsDocs());
    for (const doc of jsDocs) {
      for (const tag of doc.getTags()) {
        const tagName = tag.getTagName();
        if (tagName === 'default') defaultValue = tag.getCommentText()?.trim();
        if (tagName === 'since') since = tag.getCommentText()?.trim();
        if (tagName === 'deprecated') deprecated = tag.getCommentText()?.trim() || 'deprecated';
      }
    }

    return {
      name,
      type: typeText,
      required: entry.required,
      ...(defaultValue && { defaultValue }),
      description: propDescription,
      ...(since && { since }),
      ...(deprecated && { deprecated }),
      ...(requires.length && { requires }),
    };
  });
}

/** The props type the component is declared with (`React.FC<RadioGroupProps>`), or `<Name>Props`. */
function propsTypeName(componentDir: string, componentName: string): string {
  const files = [`${componentName}.tsx`, ...fs.readdirSync(componentDir).filter(f => f.endsWith('.tsx'))]
    .map(f => path.join(componentDir, f))
    .filter(f => fs.existsSync(f) && !/\.(test|stories)\./.test(f));
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    const match = source.match(/\bFC<\s*(\w+Props)\b/) ?? source.match(/forwardRef<[^>]*?,\s*(\w+Props)\b/);
    if (match) return match[1];
  }
  return `${componentName}Props`;
}

/** Every type the props refer to by name, and the types those refer to, with their fields. */
function describeShapes(start: Map<string, Prop>, opaque: string[]): TypeEntry[] {
  const types = new Map<string, TypeEntry>();
  const queue: Shape[] = [...start.values()].flatMap(p => p.shapes);
  while (queue.length) {
    const shape = queue.shift()!;
    const name = shape.getName();
    if (types.has(name)) continue;
    const collected = collectProps(shape);
    opaque.push(...collected.opaque.map(prop => `${name}.${prop}`));
    types.set(name, {
      name,
      description: Node.isJSDocable(shape) ? extractJsDocComment(shape) : '',
      props: toPropEntries(collected),
    });
    queue.push(...[...collected.props.values()].flatMap(p => p.shapes));
  }
  return [...types.values()];
}

/**
 * Every native attribute the props take besides the listed ones, as the checker resolves them
 * (`Omit` included). `aria-*` and `data-*` are left out: the review accepts them all.
 */
function nativeAttributes(declaration: Node, props: Map<string, Prop>): string[] {
  const type = declaration.getType();
  const names = (type.isUnion() ? type.getUnionTypes() : [type]).flatMap(t => t.getApparentProperties().map(p => p.getName()));
  return [...new Set(names)].filter(name => !props.has(name) && !/^(aria|data)-/.test(name)).sort();
}

function parseComponent(typesFile: string, componentName: string): ComponentEntry | null {
  const sourceFile = project.addSourceFileAtPath(typesFile);
  project.resolveSourceFileDependencies();

  const typeName = propsTypeName(path.dirname(typesFile), componentName);
  const declaration = sourceFile.getInterface(typeName) ?? sourceFile.getTypeAlias(typeName);
  if (!declaration) return null;

  const collected = collectProps(declaration);
  const description = extractJsDocComment(declaration);
  const examples = [...new Set(collected.docs.flatMap(extractExamples))];
  const opaque = [...collected.opaque];
  const types = describeShapes(collected.props, opaque);
  // An AI reading a bare type name would guess its values: fail instead.
  if (opaque.length) throw new Error(`type without values or fields: ${opaque.join('; ')}`);

  return {
    name: componentName,
    description,
    category: 'Components',
    props: toPropEntries(collected),
    extends: collected.external,
    types,
    examples,
    keywords: deriveKeywords(componentName, description),
    native: collected.external.length ? nativeAttributes(declaration, collected.props) : [],
  };
}

function main() {
  const entries: ComponentEntry[] = [];
  let failed = false;

  const componentDirs = fs.readdirSync(COMPONENTS_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory() && !SKIP_DIRS.includes(d.name))
    .map(d => d.name);

  for (const componentName of componentDirs) {
    // Try multiple naming conventions for the types file
    const typesFileCandidates = [
      path.join(COMPONENTS_DIR, componentName, `${componentName}.types.ts`),
      path.join(COMPONENTS_DIR, componentName, `${componentName}.type.ts`),
      // Fallback: first *.types.ts or *.type.ts file in the directory
      ...fs.readdirSync(path.join(COMPONENTS_DIR, componentName))
        .filter(f => /\.types?\.ts$/.test(f) && !f.includes('.test.') && !f.includes('.spec.'))
        .map(f => path.join(COMPONENTS_DIR, componentName, f)),
    ];
    const typesFile = typesFileCandidates.find(f => fs.existsSync(f));
    if (!typesFile) continue;

    try {
      const entry = parseComponent(typesFile, componentName);
      if (entry) {
        entries.push(entry);
        console.log(`✅ ${componentName} — ${entry.props.length} props`);
      } else {
        failed = true;
        console.warn(`⚠️  ${componentName} — props declaration not found`);
      }
    } catch (err) {
      failed = true;
      console.error(`❌ ${componentName} — ${err}`);
    }
  }

  // Na comparação de API, uma versão antiga pode ter um componente fora da convenção de hoje:
  // ele fica de fora da comparação (o check avisa) em vez de derrubar tudo.
  if (failed && API_JSON && entries.length > 0) failed = false;

  if (failed || entries.length === 0) {
    throw new Error('Component generation failed; refusing to replace metadata with a partial catalogue.');
  }

  // Everything the package entry exports (components, G_ aliases, types, hooks): the review
  // tools flag an import from @giro-ds/react that is not in this list.
  const index = project.addSourceFileAtPath(PACKAGE_INDEX);
  project.resolveSourceFileDependencies();
  const exported = [...index.getExportedDeclarations().keys()].sort();
  const missing = entries.filter((entry) => !exported.includes(entry.name));
  if (missing.length && !API_JSON) {
    throw new Error(`Components not exported by @giro-ds/react: ${missing.map((entry) => entry.name).join(', ')}`);
  }

  if (API_JSON) {
    const api = entries.map(({ name, props }) => ({
      name,
      props: props.map(({ name, type, required, defaultValue }) => ({ name, type, required, defaultValue })),
    }));
    fs.writeFileSync(API_JSON, JSON.stringify({ components: api, exports: exported }), 'utf-8');
    console.log(`\n✨ API pública: ${entries.length} componentes, ${exported.length} exports → ${API_JSON}`);
    return;
  }

  // Most native attributes are the same for every component: they are written once.
  const inheriting = entries.filter(entry => entry.native.length);
  const shared = inheriting.map(entry => entry.native).reduce((a, b) => a.filter(name => b.includes(name)));
  const own = Object.fromEntries(inheriting.map(({ name, native }) => [name, native.filter(attribute => !shared.includes(attribute))]));
  const metadata = entries.map(({ native: _native, ...entry }) => entry);

  const output = `// AUTO-GENERATED — do not edit manually
// Run: pnpm --filter @giro-ds/mcp generate
import type { ComponentMetadata } from '../types.js';

export const COMPONENTS: ComponentMetadata[] = ${JSON.stringify(metadata, lf, 2)};

export const COMPONENT_NAMES = COMPONENTS.map((c) => c.name);

/** Every name exported by @giro-ds/react (components, G_ aliases, types, hooks). */
export const REACT_EXPORTS: string[] = ${JSON.stringify(exported)};

/** Native attributes (React's types) every component with \`extends\` takes. */
export const SHARED_NATIVE_ATTRIBUTES: string[] = ${JSON.stringify(shared)};

/** The other native attributes, by component. Only components with \`extends\` are here. */
export const NATIVE_ATTRIBUTES: Record<string, string[]> = ${JSON.stringify(own)};
`;

  fs.writeFileSync(OUTPUT_FILE, output, 'utf-8');
  console.log(`\n✨ Generated ${entries.length} components, ${exported.length} exports → ${OUTPUT_FILE}`);
}

main();
