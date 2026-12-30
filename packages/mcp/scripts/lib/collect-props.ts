import { Node, SyntaxKind, type JSDocableNode, type PropertySignature, type TypeNode } from 'ts-morph';

export interface Prop {
  declarations: PropertySignature[];
  type: string;
  required: boolean;
  /** Interfaces and object aliases the type refers to (item shapes, nested props). */
  shapes: Shape[];
}

/** A project type a prop refers to by name, whose fields must be described too. */
export type Shape = Node & { getName(): string };

/**
 * Only types written in the project are followed. Declarations in `.d.ts` files
 * (React's HTML attributes, CSS properties, DOM types) stay as their name.
 */
const isProjectDeclaration = (node: Node) => !node.getSourceFile().isDeclarationFile();

/** The interface or type alias a reference points to, across imports. */
function resolveDeclaration(name: Node): Node | undefined {
  let symbol = name.getSymbol();
  if (symbol?.isAlias()) symbol = symbol.getAliasedSymbol();
  return symbol?.getDeclarations().find(d =>
    (Node.isInterfaceDeclaration(d) || Node.isTypeAliasDeclaration(d)) && isProjectDeclaration(d));
}

/** Type text on one line (`Omit<\n  A,\n  'b'\n>` → `Omit<A, 'b'>`). */
const oneLine = (text: string) => text.replace(/\s+/g, ' ').replace(/<\s/g, '<').replace(/,?\s>/g, '>').trim();

/** `'a' | 'b'`, `1 | 1.5 | 2`… when the alias is only literals; otherwise undefined. */
function literalUnion(alias: Node): string | undefined {
  if (!Node.isTypeAliasDeclaration(alias) || alias.getTypeParameters().length) return undefined;
  // Written as literals: keep the declared order.
  const node = alias.getTypeNode();
  const written = node && (Node.isUnionTypeNode(node) ? node.getTypeNodes() : [node]);
  if (written?.every(n => Node.isLiteralTypeNode(n))) {
    return written.map(n => n.getText().replace(/^"(.*)"$/, "'$1'")).join(' | ');
  }
  const type = alias.getType();
  const members = type.isUnion() ? type.getUnionTypes() : [type];
  if (!members.every(t => t.isLiteral() || t.isBooleanLiteral() || t.isNull())) return undefined;
  return members.map(t => (t.isStringLiteral() ? `'${t.getLiteralValue()}'` : t.getText())).join(' | ');
}

/** An alias that names an object (or a union of objects) is described as a shape, not inlined. */
function isObjectAlias(alias: Node): boolean {
  if (!Node.isTypeAliasDeclaration(alias)) return false;
  const type = alias.getType();
  const members = type.isUnion() ? type.getUnionTypes() : [type];
  return members.every(t => t.isObject() && !t.getCallSignatures().length);
}

/**
 * The type as an AI can use it: project aliases of literals are replaced by their values
 * (`Variant` → `'filled' | 'outlined' | 'text'`), other project aliases are inlined, and
 * interfaces keep their name and are returned as shapes to describe.
 */
export function expandType(
  typeNode: TypeNode,
  seen = new Set<Node>(),
): { text: string; shapes: Shape[]; opaque: string[] } {
  const shapes: Shape[] = [];
  /** Project types left as a bare name, neither expanded nor described: generation must fail. */
  const opaque: string[] = [];
  const start = typeNode.getStart();
  const refs = [
    ...(Node.isTypeReference(typeNode) ? [typeNode] : []),
    ...typeNode.getDescendantsOfKind(SyntaxKind.TypeReference),
  ].sort((a, b) => a.getStart() - b.getStart());

  const edits: { from: number; to: number; text: string }[] = [];
  let coveredUntil = -1;
  for (const ref of refs) {
    if (ref.getStart() < coveredUntil) continue;
    const declaration = resolveDeclaration(ref.getTypeName());
    if (!declaration || seen.has(declaration)) continue;

    let replacement: string | undefined;
    if (Node.isInterfaceDeclaration(declaration) || isObjectAlias(declaration)) {
      shapes.push(declaration as Shape);
      // Keep the name (the original one, if imported under another); type arguments are expanded on their own.
      const typeName = ref.getTypeName();
      const original = (declaration as Shape).getName();
      if (typeName.getText() !== original) {
        edits.push({ from: typeName.getStart() - start, to: typeName.getEnd() - start, text: original });
      }
      continue;
    }
    replacement = literalUnion(declaration);
    if (!replacement && Node.isTypeAliasDeclaration(declaration) && !declaration.getTypeParameters().length) {
      const inner = declaration.getTypeNode();
      if (inner) {
        const expanded = expandType(inner, new Set(seen).add(declaration));
        shapes.push(...expanded.shapes);
        opaque.push(...expanded.opaque);
        replacement = expanded.text;
      }
    }
    if (!replacement) {
      opaque.push(ref.getText());
      continue;
    }

    const parent = ref.getParent();
    const bare = ref === typeNode || Node.isUnionTypeNode(parent) || !/[|&]|=>/.test(replacement);
    edits.push({ from: ref.getStart() - start, to: ref.getEnd() - start, text: bare ? replacement : `(${replacement})` });
    coveredUntil = ref.getEnd();
  }

  let text = typeNode.getText();
  for (const edit of edits.reverse()) text = text.slice(0, edit.from) + edit.text + text.slice(edit.to);
  return { text: oneLine(text), shapes, opaque };
}

/** `'a' | 'b'` when a prop's resolved type is only string or number literals (`Exclude<Align, 'center'>`). */
function resolvedLiterals(prop: PropertySignature): string | undefined {
  const type = prop.getType();
  const members = (type.isUnion() ? type.getUnionTypes() : [type]).filter(t => !t.isUndefined());
  if (!members.length || !members.every(t => t.isStringLiteral() || t.isNumberLiteral())) return undefined;
  return members.map(t => (t.isStringLiteral() ? `'${t.getLiteralValue()}'` : t.getText())).join(' | ');
}

/** String literal keys of `Omit<T, 'a' | 'b'>` / `Pick<T, 'a'>`. */
function literalKeys(node: TypeNode | undefined): string[] {
  if (!node) return [];
  const type = node.getType();
  return (type.isUnion() ? type.getUnionTypes() : [type])
    .filter(t => t.isStringLiteral())
    .map(t => String(t.getLiteralValue()));
}

/** A prop that needs another one: `prop` (with the value `when`, if given) needs `requires`. */
export interface Requirement {
  prop: string;
  when?: string;
  requires: string;
}

/** The props of a type and the needs between them. */
interface Collected {
  props: Map<string, Prop>;
  requirements: Requirement[];
}

const isLiteral = (text: string) => /^(?:'[^']*'|-?\d+(?:\.\d+)?|true|false)$/.test(text);

/** The members of a type that is only literals; undefined for any other type. */
function literalsOf(type: string): string[] | undefined {
  const members = (type === 'boolean' ? 'true | false' : type).match(/'[^']*'|[^|()\s]+/g) ?? [];
  return members.every(isLiteral) ? members : undefined;
}

/**
 * The needs a union creates. Passing a prop (or one of its values) leaves only the branches that
 * take it; what all of them require is needed: with `iconOnly: true`, only the branch where `icon`
 * is required is left. A branch that does not name the prop takes it, as TypeScript does.
 */
function unionRequirements(branches: Collected[]): Requirement[] {
  const requirements: Requirement[] = [];
  const needs = (branch: Collected, prop: string, when?: string) => new Set([
    ...[...branch.props].filter(([, entry]) => entry.required).map(([name]) => name),
    ...branch.requirements.filter(r => r.prop === prop && (r.when === undefined || r.when === when)).map(r => r.requires),
  ]);
  for (const prop of new Set(branches.flatMap(branch => [...branch.props.keys()]))) {
    const types = branches.map(branch => branch.props.get(prop)?.type);
    const literals = new Set([
      ...types.flatMap(type => (type && literalsOf(type)) ?? []),
      ...branches.flatMap(branch => branch.requirements.filter(r => r.prop === prop && r.when !== undefined).map(r => r.when!)),
    ]);
    for (const when of [undefined, ...literals]) {
      const left = branches.filter((_, index) => {
        const type = types[index];
        if (type === undefined) return true;
        return type !== 'never' && (when === undefined || (literalsOf(type)?.includes(when) ?? true));
      });
      if (!left.length) continue;
      const [first, ...others] = left.map(branch => needs(branch, prop, when));
      for (const requires of first) {
        if (requires === prop || !others.every(set => set.has(requires))) continue;
        if (requirements.some(r => r.prop === prop && r.requires === requires && r.when === undefined)) continue;
        requirements.push({ prop, ...(when !== undefined && { when }), requires });
      }
    }
  }
  return requirements;
}

/** Flatten the public prop catalogue, with the needs between props that its unions describe.
 * Follows interfaces and aliases written in the project (also across files, as
 * `BaseProps` and `ScalableProps`), keeping React's HTML attributes out.
 */
export function collectProps(root: Node) {
  const docs = new Set<JSDocableNode>();
  /** Inherited types that are not expanded (React's HTML attributes…), as written. */
  const external = new Set<string>();
  /** Project types a prop names without values or fields (see expandType). */
  const opaque = new Set<string>();

  function merge(parts: Map<string, Prop>[], union: boolean): Map<string, Prop> {
    const result = new Map<string, Prop>();
    for (const name of new Set(parts.flatMap(part => [...part.keys()]))) {
      const entries = parts.map(part => part.get(name)).filter((p): p is Prop => !!p);
      const types = [...new Set(entries.map(p => p.type))];
      const usable = union ? types.filter(type => type !== 'never') : types;
      result.set(name, {
        declarations: [...new Set(entries.flatMap(p => p.declarations))],
        type: usable.length > 1
          ? usable.map(type => (/[|&]|=>/.test(type) ? `(${type})` : type)).join(union ? ' | ' : ' & ')
          : usable[0] ?? 'never',
        required: union
          ? entries.length === parts.length && entries.every(p => p.required)
          : entries.some(p => p.required),
        shapes: [...new Set(entries.flatMap(p => p.shapes))],
      });
    }
    return result;
  }

  /** Props without needs: an object type, or a type that loses them (`Omit` of a union). */
  const only = (props: Map<string, Prop>): Collected => ({ props, requirements: [] });

  function visit(node: Node | undefined, ancestors = new Set<Node>()): Collected {
    if (!node || ancestors.has(node)) return only(new Map());
    const next = new Set(ancestors).add(node);
    if (Node.isInterfaceDeclaration(node) || Node.isTypeAliasDeclaration(node)) docs.add(node);
    if (Node.isTypeAliasDeclaration(node)) return visit(node.getTypeNode(), next);
    if (Node.isParenthesizedTypeNode(node)) return visit(node.getTypeNode(), next);
    if (Node.isUnionTypeNode(node) || Node.isIntersectionTypeNode(node)) {
      const union = Node.isUnionTypeNode(node);
      const parts = node.getTypeNodes().map(child => visit(child, next));
      return {
        props: merge(parts.map(part => part.props), union),
        requirements: union ? unionRequirements(parts) : parts.flatMap(part => part.requirements),
      };
    }
    if (Node.isTypeReference(node) || Node.isExpressionWithTypeArguments(node)) {
      const nameNode = Node.isTypeReference(node) ? node.getTypeName() : node.getExpression();
      const name = nameNode.getText();
      const args = node.getTypeArguments();
      // Omit/Pick over a project type keep the project props they select.
      if ((name === 'Omit' || name === 'Pick') && args.length === 2) {
        const [target] = args;
        const followed = Node.isTypeReference(target) && !target.getTypeArguments().length
          && resolveDeclaration(target.getTypeName());
        if (!followed) {
          external.add(oneLine(node.getText()));
          return only(new Map());
        }
        const keys = new Set(literalKeys(args[1]));
        const base = visit(target, next).props;
        for (const key of [...base.keys()]) if (keys.has(key) === (name === 'Omit')) base.delete(key);
        return only(base);
      }
      // Other generic utilities and types outside the project are not expanded.
      const declaration = args.length ? undefined : resolveDeclaration(nameNode);
      if (!declaration) {
        external.add(oneLine(node.getText()));
        return only(new Map());
      }
      return visit(declaration, next);
    }
    if (Node.isInterfaceDeclaration(node) || Node.isTypeLiteral(node)) {
      const inherited = Node.isInterfaceDeclaration(node)
        ? merge(node.getExtends().map(base => visit(base, next).props), false)
        : new Map<string, Prop>();
      for (const prop of node.getProperties()) {
        const typeNode = prop.getTypeNode();
        const expanded = typeNode ? expandType(typeNode) : { text: prop.getType().getText(), shapes: [], opaque: [] };
        // Still names a type (`Exclude<…>`)? Use the values the checker resolves; otherwise keep the declared order.
        const namesType = /[A-Za-z_]/.test(expanded.text.replace(/'[^']*'|"[^"]*"/g, ''));
        const literals = namesType ? resolvedLiterals(prop) : undefined;
        if (!literals) for (const name of expanded.opaque) opaque.add(`${prop.getName()}: ${name}`);
        inherited.set(prop.getName(), {
          declarations: [prop],
          type: literals ?? expanded.text,
          required: !prop.hasQuestionToken(),
          shapes: expanded.shapes,
        });
      }
      return only(inherited);
    }
    return only(new Map());
  }

  const { props, requirements } = visit(root);
  // A prop that is always required is not a need of another one.
  const unique = new Map(requirements.filter(r => !props.get(r.requires)?.required).map(r => [JSON.stringify(r), r]));
  return { props, requirements: [...unique.values()], docs: [...docs], external: [...external], opaque: [...opaque] };
}
