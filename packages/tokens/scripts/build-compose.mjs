// Gera os tokens do Compose (Kotlin) a partir dos mesmos JSON do CSS e do Dart (src/core,
// src/semantic, src/themes/dark e src/components) e copia o resultado para packages/compose.
//
// O nome no Kotlin é o do CSS em camelCase, sem o "--", igual ao do Dart:
//   --space-inset-sm                    → GiroTokens.spaceInsetSm
//   --color-text-brand                  → GiroTheme.colors.textBrand
//   --color-brand-primary-500 (core)    → GiroPalette().brandPrimary500
//   --button-filled-background-default  → GiroButtonSpec(GiroTheme.colors).filledBackgroundDefault
//   --button-lg-min-width               → GiroButtonSpec.lgMinWidth
//
// O que muda com tema ou marca (cor) é lido de uma instância; o resto é constante. As referências
// continuam referências: o papel de cor aponta para a paleta, e a marca do produto troca só ela.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { components as allComponents, camel, colorName, contract, contractTokens, core, cssName, dark, fail, identifier, kebab, refOf, resolve, root, semantic } from './source.mjs';

const OUT = join(root, 'build/compose');
const PACKAGE = 'com.zanthus.giro.tokens';
const SOURCES = join(root, '../compose/src');
const MAIN = join(SOURCES, 'commonMain/kotlin', ...PACKAGE.split('.'));
const TEST = join(SOURCES, 'desktopTest/kotlin', ...PACKAGE.split('.'));

// A família tipográfica faz parte da marca do produto: no Compose ela vem do tema
// (GiroTheme.typography), não de uma constante.
const brandFont = (token) => token.type === 'fontFamily';
const components = new Map([...allComponents].filter(([, token]) => !brandFont(token)));

// ─── Nomes ───────────────────────────────────────────────────────────────────

const KOTLIN_RESERVED = new Set('as fun interface is object package typealias typeof val var when'.split(' '));
/** O nome já conferido para o Dart, sem as palavras que só o Kotlin reserva. */
const name = (value, where) => (KOTLIN_RESERVED.has(value) ? fail(`${where}: "${value}" é palavra reservada no Kotlin`) : identifier(value, where));
const pascal = (text) => camel(text)[0].toUpperCase() + camel(text).slice(1);
const color = (token) => name(colorName(token), cssName(token));
const tokenName = (token) => name(camel(kebab(token.path)), cssName(token));
const componentOf = (token) => token.path[0];
const specClass = (component) => `Giro${pascal(kebab([component]))}Spec`;
const specName = (token) => name(camel(kebab(token.path.slice(1))), cssName(token));

// ─── Valores ─────────────────────────────────────────────────────────────────

const KOTLIN_TYPE = {
  color: 'Color',
  dimension: 'Dp',
  borderRadius: 'Dp',
  borderWidth: 'Dp',
  fontSize: 'TextUnit',
  lineHeight: 'TextUnit',
  letterSpacing: 'TextUnit',
  number: 'Float',
  fontWeight: 'FontWeight',
  duration: 'Int',
  cubicBezier: 'CubicBezierEasing',
  shadow: 'List<Shadow>',
};
const UNIT = { dimension: 'dp', borderRadius: 'dp', borderWidth: 'dp', fontSize: 'sp', lineHeight: 'sp', letterSpacing: 'em' };

const kotlinType = (token) => KOTLIN_TYPE[token.type] ?? fail(`${cssName(token)}: tipo "${token.type}" sem equivalente no Kotlin`);
const float = (n) => `${n}f`;
const withUnit = (n, unit) => (n < 0 ? `(${n}).${unit}` : `${n}.${unit}`);

function hexColor(hex, where) {
  const m = String(hex).match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i) ?? fail(`${where}: cor "${hex}" fora do formato #RRGGBB ou #RRGGBBAA`);
  return `Color(0x${(m[2] ?? 'FF').toUpperCase()}${m[1].toUpperCase()})`;
}

function measure(value, unit, where) {
  const text = String(value);
  // 100% é "redondo": no Compose, um raio maior que o lado vira círculo ou pílula.
  if (text === '100%' && unit === 'dp') return '9999.dp';
  const m = text.match(/^(-?\d*\.?\d+)(px|em)?$/) ?? fail(`${where}: medida "${text}" sem equivalente no Kotlin`);
  if (m[2] && (m[2] === 'em') !== (unit === 'em')) fail(`${where}: "${text}" não cabe em ${unit}`);
  return withUnit(Number(m[1]), unit);
}

function literal(token, value) {
  const where = cssName(token);
  switch (token.type) {
    case 'color':
      return hexColor(value, where);
    case 'dimension':
    case 'borderRadius':
    case 'borderWidth':
    case 'fontSize':
    case 'lineHeight':
    case 'letterSpacing':
      return measure(value, UNIT[token.type], where);
    case 'number':
      return Number.isFinite(Number(value)) ? float(Number(value)) : fail(`${where}: número "${value}" inválido`);
    case 'fontWeight': {
      const w = Number(value);
      if (!(w >= 100 && w <= 900 && w % 100 === 0)) fail(`${where}: peso "${value}" fora de 100…900`);
      return `FontWeight(${w})`;
    }
    case 'duration':
      return (String(value).match(/^(\d+)ms$/) ?? fail(`${where}: duração "${value}" fora do formato Nms`))[1];
    case 'cubicBezier':
      if (!Array.isArray(value) || value.length !== 4) fail(`${where}: curva fora do formato [x1, y1, x2, y2]`);
      return `CubicBezierEasing(${value.map(float).join(', ')})`;
    case 'shadow':
      return `listOf(${(Array.isArray(value) ? value : [value])
        .map(
          (s) =>
            `Shadow(radius = ${measure(s.blur, 'dp', where)}, spread = ${measure(s.spread, 'dp', where)}, color = ${hexColor(s.color, where)}, offset = DpOffset(${measure(s.offsetX, 'dp', where)}, ${measure(s.offsetY, 'dp', where)}))`,
        )
        .join(', ')})`;
    default:
      return fail(`${where}: tipo "${token.type}" sem equivalente no Kotlin`);
  }
}

/** Papel de cor → campo da paleta: segue o semântico até o primeiro token core e para ali, como o CSS. */
function paletteExpr(token, theme, seen = []) {
  const ref = refOf(token.value);
  if (!ref) return literal(token, token.value);
  if (seen.includes(ref)) fail(`referência circular: ${[...seen, ref].join(' → ')}`);
  const target = theme.get(ref) ?? core.get(ref) ?? fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  if (target.type !== 'color') fail(`${cssName(token)} é cor, mas aponta para ${cssName(target)}`);
  return core.get(ref) === target ? `palette.${color(target)}` : paletteExpr(target, theme, [...seen, ref]);
}

/** Token de componente → expressão Kotlin (papel de cor, GiroTokens, outro token do componente ou literal). */
function specExpr(token) {
  const ref = refOf(token.value);
  if (!ref) return literal(token, token.value);
  const target = semantic.get(ref) ?? components.get(ref) ?? core.get(ref) ?? fail(`${cssName(token)} aponta para {${ref}}, que não existe`);
  if (components.get(ref) === target) {
    const owner = componentOf(target);
    if (owner === componentOf(token)) return specName(target);
    return target.type === 'color' ? `${specClass(owner)}(colors).${specName(target)}` : `${specClass(owner)}.${specName(target)}`;
  }
  if (core.get(ref) === target) {
    if (target.type === 'color') fail(`${cssName(token)} aponta para a cor core {${ref}}: componente usa papel semântico`);
    return literal(token, resolve(target, semantic).value);
  }
  return target.type === 'color' ? `colors.${color(target)}` : `GiroTokens.${tokenName(target)}`;
}

// ─── Kotlin ──────────────────────────────────────────────────────────────────

const file = (imports, lines) => {
  const body = lines.join('\n');
  return [
    '// Gerado por packages/tokens/scripts/build-compose.mjs, a partir de packages/tokens/src.',
    '// Não edite: mude o JSON e rode `pnpm --filter @giro-ds/tokens build`.',
    '',
    `package ${PACKAGE}`,
    '',
    // Só os imports que o arquivo usa: um import sobrando é aviso, e aviso quebra o build.
    ...imports.filter((path) => new RegExp(`\\b${path.split('.').at(-1)}\\b`).test(body)).sort().map((path) => `import ${path}`),
    '',
    body,
    '',
  ].join('\n');
};

const VALUE_IMPORTS = [
  'androidx.compose.animation.core.CubicBezierEasing',
  'androidx.compose.runtime.Immutable',
  'androidx.compose.ui.graphics.Color',
  'androidx.compose.ui.graphics.shadow.Shadow',
  'androidx.compose.ui.text.font.FontWeight',
  'androidx.compose.ui.unit.Dp',
  'androidx.compose.ui.unit.DpOffset',
  'androidx.compose.ui.unit.TextUnit',
  'androidx.compose.ui.unit.dp',
  'androidx.compose.ui.unit.em',
  'androidx.compose.ui.unit.sp',
];

const kdoc = (indent, ...lines) =>
  lines.length === 1 ? `${indent}/** ${lines[0]} */` : [`${indent}/**`, ...lines.map((l) => `${indent} *${l ? ` ${l}` : ''}`), `${indent} */`].join('\n');
const doc = (token, indent = '    ') =>
  kdoc(indent, `\`${cssName(token)}\``, ...(token.comment ? ['', ...String(token.comment).replaceAll('*/', '* /').split('\n')] : []));

const isColor = (t) => t.type === 'color';
const coreColors = [...core.values()].filter(isColor);
const semanticColors = [...semantic.values()].filter(isColor);
const semanticOther = [...semantic.values()].filter((t) => !isColor(t) && !brandFont(t));

const roleExpr = (token) => {
  const key = token.path.join('.');
  const light = paletteExpr(token, semantic);
  const night = paletteExpr(dark.get(key), dark);
  return light === night ? light : `if (isDark) ${night} else ${light}`;
};

const giroTokens = file(VALUE_IMPORTS, [
  kdoc(
    '',
    'Tokens semânticos do Giro que não mudam com o tema nem com a marca: espaço, tamanho, raio,',
    'borda, tipografia, movimento, opacidade e sombra.',
    '',
    'O nome é o do CSS em camelCase: `--space-inset-sm` → `GiroTokens.spaceInsetSm`. Durações em',
    'milissegundos, como o `tween` recebe.',
    '',
    'A família tipográfica não está aqui: ela é da marca e vem do tema (`GiroTheme.typography`).',
  ),
  'public object GiroTokens {',
  semanticOther.map((t) => `${doc(t)}\n    public val ${tokenName(t)}: ${kotlinType(t)} = ${literal(t, resolve(t, semantic).value)}`).join('\n\n'),
  '}',
]);

const giroColors = file(VALUE_IMPORTS, [
  kdoc(
    '',
    'Cores core do Giro. A marca do produto troca estas cores (contrato de marca do `@giro-ds/tokens`),',
    'e os papéis do [GiroColorScheme] acompanham.',
    '',
    '`GiroPalette()` é a marca Giro. Para a marca do produto, use o [GiroBrand], que troca só o que o',
    'contrato de marca permite e monta a paleta de cada tema.',
  ),
  '@Immutable',
  'public data class GiroPalette(',
  coreColors.map((t) => `${doc(t)}\n    val ${color(t)}: Color = ${literal(t, resolve(t, core).value)},`).join('\n'),
  ')',
  '',
  kdoc('', 'Papéis de cor do Giro (`--color-*` semânticos), claros ou escuros, para a paleta dada.', '', 'O `GiroTheme` põe o esquema na tela; leia com `GiroTheme.colors`.'),
  '@Immutable',
  'public class GiroColorScheme private constructor(',
  '    /** A paleta da marca neste tema. */',
  '    public val palette: GiroPalette,',
  '    /** `true` no tema escuro. */',
  '    public val isDark: Boolean,',
  ') {',
  semanticColors.map((t) => `${doc(t)}\n    public val ${color(t)}: Color = ${roleExpr(t)}`).join('\n\n'),
  '',
  '    override fun equals(other: Any?): Boolean =',
  '        other is GiroColorScheme && other.isDark == isDark && other.palette == palette',
  '',
  '    override fun hashCode(): Int = 31 * palette.hashCode() + isDark.hashCode()',
  '',
  '    public companion object {',
  '        /** Tema claro. */',
  '        public fun light(palette: GiroPalette = GiroPalette()): GiroColorScheme = GiroColorScheme(palette, isDark = false)',
  '',
  '        /** Tema escuro. A paleta é a do claro, se a marca não tiver cores próprias para o escuro. */',
  '        public fun dark(palette: GiroPalette = GiroPalette()): GiroColorScheme = GiroColorScheme(palette, isDark = true)',
  '    }',
  '}',
]);

const byComponent = new Map();
for (const token of components.values()) byComponent.set(componentOf(token), [...(byComponent.get(componentOf(token)) ?? []), token]);

const giroSpecs = file(
  VALUE_IMPORTS,
  [...byComponent].flatMap(([component, tokens]) => {
    const colors = tokens.filter(isColor);
    const other = tokens.filter((t) => !isColor(t));
    return [
      kdoc('', `Tokens do componente (\`--${kebab([component])}-*\`). As cores vêm do [GiroColorScheme] do tema; as medidas são`, 'constantes.'),
      '@Immutable',
      `public class ${specClass(component)}(public val colors: GiroColorScheme) {`,
      [
        ...colors.map((t) => `${doc(t)}\n    public val ${specName(t)}: Color get() = ${specExpr(t)}`),
        ...(other.length
          ? [
              [
                '    public companion object {',
                other.map((t) => `${doc(t, '        ')}\n        public val ${specName(t)}: ${kotlinType(t)} get() = ${specExpr(t)}`).join('\n\n'),
                '    }',
              ].join('\n'),
            ]
          : []),
      ].join('\n\n'),
      '}',
      '',
    ];
  }).slice(0, -1),
);

// ─── Marca (contrato) ────────────────────────────────────────────────────────

const brandFields = contractTokens.map(({ scale, step, role, token, mix }) => ({ name: color(token), token, scale, step, role, mix }));
const fieldOf = (scale, step) => brandFields.find((f) => f.scale === scale && f.step === step) ?? fail(`a escala ${scale.id} não tem o passo ${step}`);
const mixNote = ([a, b, t]) => `Se ficar de fora, é calculado: ${Math.round((1 - t) * 100)}% do ${a} com ${Math.round(t * 100)}% do ${b} da própria marca.`;
const text = (value) => JSON.stringify(value).replaceAll('$', '\\$');

/** Lado de um par de contraste: passo da escala (`500`) ou papel semântico (`{color.text.primary}`). */
function checkSide(scale, side) {
  const ref = refOf(side);
  if (!ref) return `palette.${fieldOf(scale, side).name}`;
  const role = semantic.get(ref);
  if (role?.type !== 'color') fail(`o par de contraste cita {${ref}}, que não é um papel de cor`);
  return color(role);
}

const giroBrand = file(
  [...VALUE_IMPORTS, 'androidx.compose.ui.text.font.FontFamily', 'androidx.compose.ui.graphics.toArgb', 'kotlin.math.roundToInt'],
  [
    kdoc(
      '',
      `Marca do produto, pelo contrato de marca do Giro (versão ${contract.version}): os tokens core que o produto pode`,
      'trocar e a família tipográfica. `GiroBrand()` é a marca Giro.',
    ),
    '@Immutable',
    'public data class GiroBrand(',
    brandFields
      .map(({ name: field, token, scale, role, mix }) => {
        const about = `\`${cssName(token)}\`: ${scale.title}, ${role.toLowerCase()}.`;
        return mix
          ? `${kdoc('    ', about, mixNote(mix))}\n    val ${field}: Color? = null,`
          : `${kdoc('    ', about)}\n    val ${field}: Color = ${literal(token, resolve(token, core).value)},`;
      })
      .join('\n'),
    kdoc('    ', `Família tipográfica, com os pesos ${contract.font.weights.join(', ')}. Sem ela, a Figtree, que vem no pacote.`),
    '    val fontFamily: FontFamily? = null,',
    kdoc('    ', 'Valores próprios do tema escuro, só o que muda. Sem ele, o escuro usa os mesmos do claro.'),
    '    val dark: GiroBrandDark? = null,',
    ') {',
    '    /** A paleta do tema: a do Giro com os tokens da marca (no escuro, com os valores próprios dele). */',
    '    public fun palette(isDark: Boolean): GiroPalette {',
    '        val own = if (isDark) dark else null',
    brandFields.filter((f) => !f.mix).map(({ name: f }) => `        val ${f} = own?.${f} ?: this.${f}`).join('\n'),
    '        return GiroPalette(',
    brandFields
      .map(({ name: f, scale, mix }) => {
        if (!mix) return `            ${f} = ${f},`;
        // O valor próprio do escuro vale primeiro; depois, o do claro, se o escuro não mudou as
        // cores de onde ele sai; senão, o cálculo do contrato sobre as cores do tema.
        const [a, b] = mix.slice(0, 2).map((step) => fieldOf(scale, step).name);
        return `            ${f} = own?.${f} ?: ${f}.takeIf { own?.${a} == null && own?.${b} == null } ?: mix(${a}, ${b}, ${float(mix[2])}),`;
      })
      .join('\n'),
    '        )',
    '    }',
    '',
    '    public companion object {',
    '        /** A marca Giro. */',
    '        public val Giro: GiroBrand = GiroBrand()',
    '',
    '        /** Versão do contrato de marca que esta classe segue. */',
    `        public const val CONTRACT_VERSION: Int = ${contract.version}`,
    '',
    '        /** Contraste mínimo de cada par do contrato de marca. */',
    `        public const val MIN_CONTRAST: Float = ${float(contract.minContrast)}`,
    '    }',
    '}',
    '',
    kdoc('', 'Valores da marca só para o tema escuro (bloco `[data-theme="dark"]` do contrato). O que ficar de', 'fora usa o valor do claro.'),
    '@Immutable',
    'public data class GiroBrandDark(',
    brandFields.map(({ name: f, token }) => `${kdoc('    ', `\`${cssName(token)}\` no escuro.`)}\n    val ${f}: Color? = null,`).join('\n'),
    ')',
    '',
    '// Mistura em sRGB com 8 bits por canal, igual à do contrato (`mixHex`), do Hub e do Flutter: o',
    '// resultado é o mesmo hex em todas as plataformas.',
    'private fun mix(a: Color, b: Color, t: Float): Color {',
    '    val (from, to) = a.toArgb() to b.toArgb()',
    '    fun channel(shift: Int): Int {',
    '        val (x, y) = (from shr shift and 0xFF) to (to shr shift and 0xFF)',
    '        return (x + (y - x) * t).roundToInt()',
    '    }',
    '    return Color(channel(16), channel(8), channel(0))',
    '}',
    '',
    '// Um par de cores que a marca precisa sustentar. `theme` é `light` ou `dark` (o par só vale nesse',
    '// tema) ou `both` (nos dois; no escuro, só se a marca tiver valores próprios).',
    'internal class GiroBrandCheck(',
    '    val scale: String,',
    '    val label: String,',
    '    val theme: String,',
    '    val foreground: GiroColorScheme.() -> Color,',
    '    val background: GiroColorScheme.() -> Color,',
    ')',
    '',
    '/** Os pares do contrato de marca. */',
    'internal val giroBrandChecks: List<GiroBrandCheck> = listOf(',
    contract.scales
      .flatMap((scale) =>
        scale.checks.map(
          (check) => `    GiroBrandCheck(${text(scale.title)}, ${text(check.label)}, ${text(check.theme)}, { ${checkSide(scale, check.fg)} }, { ${checkSide(scale, check.bg)} }),`,
        ),
      )
      .join('\n'),
    ')',
  ],
);

// Cada token Kotlin ao lado do nome no CSS: o teste do pacote compara os dois. Fica só nos testes.
const giroCssValues = file(VALUE_IMPORTS, [
  '/** Cada token Kotlin com o nome dele no CSS. */',
  'internal fun giroCssValues(colors: GiroColorScheme): Map<String, Any> = buildMap {',
  '    val palette = colors.palette',
  coreColors.map((t) => `    put("${cssName(t)}", palette.${color(t)})`).join('\n'),
  semanticColors.map((t) => `    put("${cssName(t)}", colors.${color(t)})`).join('\n'),
  semanticOther.map((t) => `    put("${cssName(t)}", GiroTokens.${tokenName(t)})`).join('\n'),
  [...byComponent.keys()].map((component) => `    put${pascal(kebab([component]))}(${specClass(component)}(colors))`).join('\n'),
  '}',
  '',
  ...[...byComponent].flatMap(([component, tokens]) => [
    `private fun MutableMap<String, Any>.put${pascal(kebab([component]))}(${tokens.some(isColor) ? 'spec' : '@Suppress("UNUSED_PARAMETER") spec'}: ${specClass(component)}) {`,
    tokens.map((t) => `    put("${cssName(t)}", ${isColor(t) ? 'spec' : specClass(component)}.${specName(t)})`).join('\n'),
    '}',
    '',
  ]),
  '/** Paleta com cada cor dada pelo nome dela no CSS, para trocar todas de uma vez. */',
  'internal fun giroPaletteFromCss(color: (String) -> Color): GiroPalette = GiroPalette(',
  coreColors.map((t) => `    ${color(t)} = color("${cssName(t)}"),`).join('\n'),
  ')',
]);

// ─── Nomes no Kotlin, para quem documenta (Hub, MCP) ─────────────────────────

const kotlinNames = Object.fromEntries([
  ...coreColors.map((t) => [t.path.join('.'), `GiroPalette().${color(t)}`]),
  ...semanticColors.map((t) => [t.path.join('.'), `GiroTheme.colors.${color(t)}`]),
  ...semanticOther.map((t) => [t.path.join('.'), `GiroTokens.${tokenName(t)}`]),
  ...[...components.values()].map((t) => [
    t.path.join('.'),
    isColor(t) ? `${specClass(componentOf(t))}(GiroTheme.colors).${specName(t)}` : `${specClass(componentOf(t))}.${specName(t)}`,
  ]),
]);

// ─── Escrita ─────────────────────────────────────────────────────────────────

const files = [
  ['GiroTokens.kt', giroTokens, MAIN],
  ['GiroColors.kt', giroColors, MAIN],
  ['GiroSpecs.kt', giroSpecs, MAIN],
  ['GiroBrand.kt', giroBrand, MAIN],
  ['GiroCssValues.kt', giroCssValues, TEST],
];

mkdirSync(OUT, { recursive: true });
for (const [name, content, target] of files) {
  writeFileSync(join(OUT, name), content);
  // O pacote Compose recebe a cópia.
  mkdirSync(dirname(join(target, name)), { recursive: true });
  cpSync(join(OUT, name), join(target, name));
}
// O mapa de nomes fica só no build do pacote de tokens.
writeFileSync(join(OUT, 'names.json'), `${JSON.stringify(kotlinNames, null, 2)}\n`);

console.log(
  `Compose: ${semanticOther.length} GiroTokens, ${coreColors.length} cores na paleta, ${semanticColors.length} papéis de cor, ${components.size} tokens em ${byComponent.size} componentes.`,
);
