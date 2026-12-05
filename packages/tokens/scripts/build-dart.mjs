// Gera os tokens do Flutter a partir dos mesmos JSON do CSS (src/core, src/semantic,
// src/themes/dark e src/components) e copia o resultado para packages/flutter/lib/tokens.
//
// O nome no Dart é o do CSS em camelCase, sem o "--":
//   --space-inset-sm                    → GiroTokens.spaceInsetSm
//   --color-text-brand                  → GiroColorScheme.of(context).textBrand
//   --color-brand-primary-500 (core)    → GiroPalette().brandPrimary500
//   --button-filled-background-default  → GiroButtonSpec.of(context).filledBackgroundDefault
//   --button-lg-min-width               → GiroButtonSpec.lgMinWidth
//
// O que muda com tema ou marca (cor) é lido de uma instância; o resto é constante.
// As referências continuam referências: o papel de cor aponta para a paleta, como o
// semântico aponta para o core no CSS. Por isso a marca do produto troca só a paleta.
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(root, 'build/dart');
const FLUTTER = join(root, '../flutter/lib/tokens');

// ─── Leitura ─────────────────────────────────────────────────────────────────

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.json') ? [join(dir, e.name)] : []));

function flatten(node, path, out) {
  if (node && typeof node === 'object' && 'value' in node) {
    out.set(path.join('.'), { path, value: node.value, type: node.type, comment: node.comment });
    return;
  }
  for (const key of Object.keys(node)) flatten(node[key], [...path, key], out);
}

function load(dir) {
  const out = new Map();
  for (const file of walk(join(root, 'src', dir))) flatten(JSON.parse(readFileSync(file, 'utf8')), [], out);
  return out;
}

const core = load('core');
const semantic = load('semantic');
const darkOverrides = load('themes/dark');
// A família tipográfica faz parte da marca do produto: no Flutter ela vem do tema (textTheme),
// não de uma constante. Por isso os tokens de família ficam fora do Dart.
const brandFont = (token) => token.type === 'fontFamily';
const components = new Map([...load('components')].filter(([, token]) => !brandFont(token)));

for (const key of darkOverrides.keys()) {
  if (!semantic.has(key)) fail(`o tema escuro troca ${key}, que não existe no semântico`);
}
const dark = new Map([...semantic, ...darkOverrides]);

// ─── Nomes ───────────────────────────────────────────────────────────────────

const kebab = (path) => path.map((s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()).join('-');
const camel = (name) => name.split('-').map((s, i) => (i ? s[0].toUpperCase() + s.slice(1) : s)).join('');
const pascal = (name) => camel(name)[0].toUpperCase() + camel(name).slice(1);

const RESERVED = new Set(
  'assert break case catch class const continue default do else enum extends false final finally for if in is new null rethrow return super switch this throw true try var void while with'.split(' '),
);

function identifier(name, where) {
  if (!/^[a-z][A-Za-z0-9]*$/.test(name) || RESERVED.has(name)) fail(`${where}: "${name}" não serve como nome no Dart`);
  return name;
}

const cssName = (token) => `--${kebab(token.path)}`;
/** Nome do papel de cor: o do CSS sem o "color-". */
const colorName = (token) => identifier(camel(kebab(token.path.slice(1))), cssName(token));
const tokenName = (token) => identifier(camel(kebab(token.path)), cssName(token));
const componentOf = (token) => token.path[0];
const specClass = (component) => `Giro${pascal(kebab([component]))}Spec`;
const specName = (token) => identifier(camel(kebab(token.path.slice(1))), cssName(token));

// ─── Valores ─────────────────────────────────────────────────────────────────

const DART_TYPE = {
  color: 'Color',
  dimension: 'double',
  borderRadius: 'double',
  borderWidth: 'double',
  fontSize: 'double',
  lineHeight: 'double',
  letterSpacing: 'double',
  number: 'double',
  fontWeight: 'FontWeight',
  fontFamily: 'String',
  duration: 'Duration',
  cubicBezier: 'Cubic',
  shadow: 'List<BoxShadow>',
};

const dartType = (token) => DART_TYPE[token.type] ?? fail(`${cssName(token)}: tipo "${token.type}" sem equivalente no Dart`);
const refOf = (value) => (typeof value === 'string' ? value.match(/^\{([^}]+)\}$/)?.[1] : undefined);
const num = (n) => (Number.isInteger(n) ? n.toFixed(1) : String(n));

function color(hex, where) {
  const m = String(hex).match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i) ?? fail(`${where}: cor "${hex}" fora do formato #RRGGBB ou #RRGGBBAA`);
  return `Color(0x${(m[2] ?? 'FF').toUpperCase()}${m[1].toUpperCase()})`;
}

function length(value, where) {
  const text = String(value);
  // 100% é "redondo": no Flutter, um raio maior que o lado vira círculo ou pílula.
  if (text === '100%') return '9999.0';
  const m = text.match(/^(-?\d*\.?\d+)(px|em)?$/) ?? fail(`${where}: medida "${text}" sem equivalente no Dart`);
  return num(Number(m[1]));
}

function literal(token, value) {
  const where = cssName(token);
  switch (token.type) {
    case 'color':
      return color(value, where);
    case 'dimension':
    case 'borderRadius':
    case 'borderWidth':
    case 'fontSize':
    case 'lineHeight':
    case 'letterSpacing':
    case 'number':
      return length(value, where);
    case 'fontWeight': {
      const w = Number(value);
      if (!(w >= 100 && w <= 900 && w % 100 === 0)) fail(`${where}: peso "${value}" fora de 100…900`);
      return `FontWeight.w${w}`;
    }
    case 'fontFamily':
      return `'${String(value).split(',')[0].trim().replace(/["']/g, '')}'`;
    case 'duration': {
      const m = String(value).match(/^(\d+)ms$/) ?? fail(`${where}: duração "${value}" fora do formato Nms`);
      return `Duration(milliseconds: ${m[1]})`;
    }
    case 'cubicBezier':
      if (!Array.isArray(value) || value.length !== 4) fail(`${where}: curva fora do formato [x1, y1, x2, y2]`);
      return `Cubic(${value.map(num).join(', ')})`;
    case 'shadow':
      return `[${(Array.isArray(value) ? value : [value])
        .map(
          (s) =>
            `BoxShadow(color: ${color(s.color, where)}, offset: Offset(${length(s.offsetX, where)}, ${length(s.offsetY, where)}), blurRadius: ${length(s.blur, where)}, spreadRadius: ${length(s.spread, where)})`,
        )
        .join(', ')}]`;
    default:
      return fail(`${where}: tipo "${token.type}" sem equivalente no Dart`);
  }
}

/** Valor final de um token, seguindo as referências pelo semântico (no tema dado) e pelo core. */
function resolve(token, theme, seen = []) {
  const ref = refOf(token.value);
  if (!ref) return { token, value: token.value };
  if (seen.includes(ref)) fail(`referência circular: ${[...seen, ref].join(' → ')}`);
  const next = theme.get(ref) ?? core.get(ref) ?? fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  return resolve(next, theme, [...seen, ref]);
}

/**
 * Papel de cor → campo da paleta. Segue o semântico até o primeiro token core e para ali,
 * como o CSS: o core sai resolvido, e a marca troca o core que o papel referencia.
 */
function paletteExpr(token, theme, seen = []) {
  const ref = refOf(token.value);
  if (!ref) return literal(token, token.value);
  if (seen.includes(ref)) fail(`referência circular: ${[...seen, ref].join(' → ')}`);
  const target = theme.get(ref) ?? core.get(ref) ?? fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  if (target.type !== 'color') fail(`${cssName(token)} é cor, mas aponta para ${cssName(target)}`);
  return core.get(ref) === target ? `p.${colorName(target)}` : paletteExpr(target, theme, [...seen, ref]);
}

/** Token de componente → expressão Dart (papel de cor, GiroTokens, outro token do componente ou literal). */
function specExpr(token) {
  const ref = refOf(token.value);
  if (!ref) return literal(token, token.value);
  const target = semantic.get(ref) ?? components.get(ref) ?? core.get(ref);
  if (!target) fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  if (components.get(ref) === target) {
    const owner = componentOf(target);
    const getter = specName(target);
    if (target.type === 'color') return owner === componentOf(token) ? getter : `${specClass(owner)}(colors).${getter}`;
    return owner === componentOf(token) ? getter : `${specClass(owner)}.${getter}`;
  }
  if (core.get(ref) === target) {
    if (target.type === 'color') fail(`${cssName(token)} aponta para a cor core {${ref}}: componente usa papel semântico`);
    return literal(token, resolve(target, semantic).value);
  }
  return target.type === 'color' ? `colors.${colorName(target)}` : `GiroTokens.${tokenName(target)}`;
}

// ─── Dart ────────────────────────────────────────────────────────────────────

const HEADER = [
  '// Gerado por packages/tokens/scripts/build-dart.mjs, a partir de packages/tokens/src.',
  '// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.',
  '',
];

const doc = (token, indent = '  ') => {
  const lines = [`${indent}/// \`${cssName(token)}\``];
  if (token.comment) lines.push(`${indent}///`, ...String(token.comment).split('\n').map((l) => `${indent}/// ${l}`));
  return lines.join('\n');
};

const isColor = (t) => t.type === 'color';
const coreColors = [...core.values()].filter(isColor);
const semanticColors = [...semantic.values()].filter(isColor);
const semanticOther = [...semantic.values()].filter((t) => !isColor(t) && !brandFont(t));

const giroTokens = [
  ...HEADER,
  "import 'package:flutter/material.dart';",
  '',
  '/// Tokens semânticos do Giro que não mudam com o tema nem com a marca: espaço,',
  '/// tamanho, raio, borda, tipografia, movimento, opacidade e sombra.',
  '///',
  '/// O nome é o do CSS em camelCase: `--space-inset-sm` → `GiroTokens.spaceInsetSm`.',
  '/// Medidas em pixels lógicos; `fontLetterSpacing*` em em (multiplique pelo tamanho',
  '/// da fonte); `fontLineHeight*` em pixels (divida pelo tamanho da fonte para o',
  '/// `TextStyle.height`).',
  '///',
  '/// A família tipográfica não está aqui: ela é da marca e vem do tema (`textTheme`).',
  'abstract final class GiroTokens {',
  semanticOther.map((t) => `${doc(t)}\n  static const ${dartType(t)} ${tokenName(t)} = ${literal(t, resolve(t, semantic).value)};`).join('\n\n'),
  '}',
  '',
  '/// Cores core do Giro. A marca do produto troca estas cores (contrato de marca do',
  '/// `@giro-ds/tokens`), e os papéis do [GiroColorScheme] acompanham.',
  '///',
  '/// `GiroPalette()` é a marca Giro.',
  '@immutable',
  'class GiroPalette {',
  '  const GiroPalette({',
  coreColors.map((t) => `    this.${colorName(t)} = const ${literal(t, resolve(t, core).value)},`).join('\n'),
  '  });',
  '',
  coreColors.map((t) => `${doc(t)}\n  final Color ${colorName(t)};`).join('\n\n'),
  '',
  '  GiroPalette copyWith({',
  coreColors.map((t) => `    Color? ${colorName(t)},`).join('\n'),
  '  }) =>',
  '      GiroPalette(',
  coreColors.map((t) => `        ${colorName(t)}: ${colorName(t)} ?? this.${colorName(t)},`).join('\n'),
  '      );',
  '}',
  '',
  '/// Papéis de cor do Giro (`--color-*` semânticos), claros ou escuros, para a marca dada.',
  '///',
  '/// O `applyGiroTheme` registra o esquema no tema; leia com `GiroColorScheme.of(context)`.',
  '@immutable',
  'class GiroColorScheme extends ThemeExtension<GiroColorScheme> {',
  '  const GiroColorScheme({',
  semanticColors.map((t) => `    required this.${colorName(t)},`).join('\n'),
  '  });',
  '',
  ...['light', 'dark'].flatMap((name) => {
    const theme = name === 'light' ? semantic : dark;
    return [
      `  /// Tema ${name === 'light' ? 'claro' : 'escuro'}. [p] é a paleta da marca${name === 'dark' ? ' no escuro (a mesma do claro, se a marca não tiver cores próprias para o escuro)' : ''}.`,
      `  factory GiroColorScheme.${name}([GiroPalette p = const GiroPalette()]) => GiroColorScheme(`,
      semanticColors.map((t) => `        ${colorName(t)}: ${paletteExpr(theme.get(t.path.join('.')), theme)},`).join('\n'),
      '      );',
      '',
    ];
  }),
  '  /// O esquema do tema atual. Sem `applyGiroTheme`, segue o brilho do tema com a marca Giro.',
  '  static GiroColorScheme of(BuildContext context) {',
  '    final theme = Theme.of(context);',
  '    return theme.extension<GiroColorScheme>() ??',
  '        (theme.brightness == Brightness.dark ? GiroColorScheme.dark() : GiroColorScheme.light());',
  '  }',
  '',
  semanticColors.map((t) => `${doc(t)}\n  final Color ${colorName(t)};`).join('\n\n'),
  '',
  '  @override',
  '  GiroColorScheme copyWith({',
  semanticColors.map((t) => `    Color? ${colorName(t)},`).join('\n'),
  '  }) =>',
  '      GiroColorScheme(',
  semanticColors.map((t) => `        ${colorName(t)}: ${colorName(t)} ?? this.${colorName(t)},`).join('\n'),
  '      );',
  '',
  '  @override',
  '  GiroColorScheme lerp(covariant ThemeExtension<GiroColorScheme>? other, double t) {',
  '    if (other is! GiroColorScheme) return this;',
  '    return GiroColorScheme(',
  semanticColors.map((t) => `      ${colorName(t)}: Color.lerp(${colorName(t)}, other.${colorName(t)}, t)!,`).join('\n'),
  '    );',
  '  }',
  '}',
  '',
].join('\n');

const byComponent = new Map();
for (const token of components.values()) {
  const list = byComponent.get(componentOf(token)) ?? [];
  list.push(token);
  byComponent.set(componentOf(token), list);
}

const giroSpecs = [
  ...HEADER,
  "import 'package:flutter/material.dart';",
  '',
  "import 'giro_tokens.dart';",
  '',
  ...[...byComponent].flatMap(([component, tokens]) => {
    const cls = specClass(component);
    const colors = tokens.filter(isColor);
    const other = tokens.filter((t) => !isColor(t));
    return [
      `/// Tokens do componente (\`--${kebab([component])}-*\`). As cores vêm do [GiroColorScheme]`,
      '/// do tema; as medidas são constantes.',
      `class ${cls} {`,
      `  const ${cls}(this.colors);`,
      '',
      `  factory ${cls}.of(BuildContext context) => ${cls}(GiroColorScheme.of(context));`,
      '',
      '  final GiroColorScheme colors;',
      ...(colors.length ? ['', colors.map((t) => `${doc(t)}\n  Color get ${specName(t)} => ${specExpr(t)};`).join('\n\n')] : []),
      ...(other.length ? ['', other.map((t) => `${doc(t)}\n  static const ${dartType(t)} ${specName(t)} = ${specExpr(t)};`).join('\n\n')] : []),
      '}',
      '',
    ];
  }),
].join('\n');

// Cada token Dart ao lado do nome no CSS: o teste do Flutter compara os dois.
const giroCssValues = [
  ...HEADER,
  "import 'package:flutter/material.dart';",
  '',
  "import 'giro_specs.dart';",
  "import 'giro_tokens.dart';",
  '',
  '/// Cada token Dart com o nome dele no CSS, para o teste que compara o Dart com o CSS.',
  '@visibleForTesting',
  'Map<String, Object> giroCssValues(GiroPalette p, GiroColorScheme colors) => {',
  coreColors.map((t) => `      '${cssName(t)}': p.${colorName(t)},`).join('\n'),
  semanticColors.map((t) => `      '${cssName(t)}': colors.${colorName(t)},`).join('\n'),
  semanticOther.map((t) => `      '${cssName(t)}': GiroTokens.${tokenName(t)},`).join('\n'),
  [...components.values()]
    .map((t) => `      '${cssName(t)}': ${isColor(t) ? `${specClass(componentOf(t))}(colors)` : specClass(componentOf(t))}.${specName(t)},`)
    .join('\n'),
  '    };',
  '',
  '/// Paleta com cada cor dada pelo nome dela no CSS. O teste troca todas as cores e confere',
  '/// se o Dart segue as mesmas referências que o CSS, como faz a marca do produto.',
  '@visibleForTesting',
  'GiroPalette giroPaletteFromCss(Color Function(String cssName) color) => GiroPalette(',
  coreColors.map((t) => `      ${colorName(t)}: color('${cssName(t)}'),`).join('\n'),
  '    );',
  '',
].join('\n');

// ─── Escrita ─────────────────────────────────────────────────────────────────

const files = {
  'giro_tokens.dart': giroTokens,
  'giro_specs.dart': giroSpecs,
  'giro_css_values.dart': giroCssValues,
};

mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries(files)) writeFileSync(join(OUT, name), content);

// O pacote Flutter recebe a cópia.
for (const name of Object.keys(files)) cpSync(join(OUT, name), join(FLUTTER, name));

console.log(
  `Dart: ${semanticOther.length} GiroTokens, ${coreColors.length} cores na paleta, ${semanticColors.length} papéis de cor, ${components.size} tokens em ${byComponent.size} componentes.`,
);

function fail(message) {
  console.error(`build-dart: ${message}`);
  process.exit(1);
}
