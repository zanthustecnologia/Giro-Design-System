// Gera lib/generated/catalog.g.dart: o que a story "Uso" e a página inicial do Widgetbook mostram.
//
// Cada fato tem uma fonte só, e este script só copia:
// - componentes, widget e README: packages/flutter/components.json
// - resumo de cada componente: o catálogo do Hub (apps/hub/src/data/components.json)
// - código de exemplo: os blocos dart da seção "## Uso" do README do componente
// - versão: packages/flutter/pubspec.yaml
// - endereço do Hub: HUB_SITE em packages/mcp/src/data/guidelines.ts
//
// Gera também lib/generated/hub_brand.g.dart: a marca do Playground do Hub no GiroBrand, para a
// amostra dos componentes (lib/sample). Fontes: o contrato da marca (packages/tokens/build/brand/
// contract.json, com o nome de cada campo do GiroBrand) e a chave do navegador (BRAND_KEY em
// apps/hub/src/themes/brand.ts).
//
// Roda antes de lint, test e build (package.json). Os arquivos gerados vão para o git, para quem
// abre o projeto direto no Flutter.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(app, '../..');
const read = (path) => readFileSync(join(repo, path), 'utf8').replace(/\r\n/g, '\n');

/**
 * Grava só se o conteúdo mudou. Reescrever o mesmo texto com outro fim de linha faz o Git do
 * Windows marcar o arquivo como modificado a cada lint, teste ou build.
 */
function writeIfChanged(file, text) {
  if (existsSync(file) && readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === text) return;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}

const catalog = JSON.parse(read('packages/flutter/components.json')).components;
const hubCatalog = JSON.parse(read('apps/hub/src/data/components.json'));
const version = read('packages/flutter/pubspec.yaml').match(/^version:\s*(\S+)/m)?.[1];
const site = read('packages/mcp/src/data/guidelines.ts').match(/export const HUB_SITE = '([^']+)'/)?.[1];
if (!version) throw new Error('packages/flutter/pubspec.yaml: sem version');
if (!site) throw new Error('packages/mcp/src/data/guidelines.ts: sem HUB_SITE');

const summaries = new Map(hubCatalog.map(({ name, summary }) => [name, summary]));

/** Blocos dart da seção "## Uso" do README, na ordem. */
function usage(readmePath) {
  const text = read(join('packages/flutter', readmePath));
  const section = text.split(/\n## /).find((part) => part.startsWith('Uso\n'));
  if (!section) throw new Error(`${readmePath}: sem a seção "## Uso"`);
  const blocks = [...section.matchAll(/```dart\n([\s\S]*?)```/g)].map(([, code]) => code.trimEnd());
  if (blocks.length === 0) throw new Error(`${readmePath}: a seção "## Uso" não tem bloco dart`);
  return blocks.join('\n\n');
}

/** Texto como string Dart entre aspas simples. */
const dartString = (text) => `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\$/g, '\\$')}'`;

const entries = Object.entries(catalog)
  .filter(([, info]) => info.status !== 'missing')
  .map(([name, info]) => {
    const summary = summaries.get(name);
    if (!summary) throw new Error(`${name}: sem resumo em apps/hub/src/data/components.json`);
    const example = usage(info.readme);
    if (example.includes("'''")) throw new Error(`${info.readme}: o exemplo tem ''' e quebra a string Dart`);
    return `  ${dartString(name)}: GiroDoc(
    widget: ${dartString(info.widget)},
    summary: ${dartString(summary)},
    example: r'''
${example}''',
  ),`;
  });

const out = `// GERADO por scripts/generate-docs.mjs. Não edite: mude a fonte e rode \`pnpm --filter widgetbook-flutter generate-docs\`.
// Fontes: packages/flutter/components.json, o README de cada componente (seção "Uso"),
// apps/hub/src/data/components.json, packages/flutter/pubspec.yaml e packages/mcp/src/data/guidelines.ts.

/// Versão do flutter_giro.
const giroVersion = ${dartString(version)};

/// Endereço do Hub publicado. Só vale com o Widgetbook rodando fora do Hub (\`flutter run\`).
const giroHub = ${dartString(site)};

/// O que a story "Uso" mostra de um componente.
class GiroDoc {
  const GiroDoc({required this.widget, required this.summary, required this.example});

  /// Widget que o app usa.
  final String widget;

  /// Para que serve, igual ao card do Hub.
  final String summary;

  /// Código da seção "Uso" do README.
  final String example;
}

/// Componentes do Giro no Flutter, pelo nome do catálogo.
const giroDocs = <String, GiroDoc>{
${entries.join('\n')}
};
`;

const target = join(app, 'lib/generated/catalog.g.dart');
writeIfChanged(target, out);
console.log(`catalog.g.dart: ${entries.length} componentes, flutter_giro ${version}`);

// ---------- A marca do Playground do Hub ----------

const contract = JSON.parse(read('packages/tokens/build/brand/contract.json'));
const brandKey = read('apps/hub/src/themes/brand.ts').match(/BRAND_KEY\s*=\s*'([^']+)'/)?.[1];
if (!brandKey) throw new Error('apps/hub/src/themes/brand.ts: sem BRAND_KEY');

const steps = contract.scales.flatMap((scale) => scale.steps.map((step) => ({ scale: scale.id, ...step })));
// Passo com regra (mix) é opcional no GiroBrand: sem valor, o Flutter calcula pela regra.
const lightField = ({ scale, step, dart, mix }) =>
  mix ? `    ${dart}: _color(json, '${scale}', '${step}'),` : `    ${dart}: _color(json, '${scale}', '${step}') ?? GiroBrand.giro.${dart},`;
const darkField = ({ scale, step, dart }) => `      ${dart}: _color(dark, '${scale}', '${step}'),`;

const brandOut = `// GERADO por scripts/generate-docs.mjs. Não edite: mude a fonte e rode \`pnpm --filter widgetbook-flutter generate-docs\`.
// Fontes: packages/tokens/build/brand/contract.json e BRAND_KEY em apps/hub/src/themes/brand.ts.

import 'package:flutter_giro/flutter_giro.dart';

/// Chave em que o Playground do Hub guarda a marca no navegador.
const hubBrandKey = ${dartString(brandKey)};

Color? _color(Map<String, dynamic>? palette, String scale, String step) {
  final value = (palette?[scale] as Map<String, dynamic>?)?[step];
  if (value is! String || !RegExp(r'^#[0-9a-fA-F]{6}$').hasMatch(value)) return null;
  return Color(int.parse('FF\${value.substring(1)}', radix: 16));
}

/// A marca do Playground (o JSON que ele guarda) como GiroBrand. O que faltar fica com o Giro;
/// o escuro, quando a marca tem cores próprias, vai inteiro no GiroBrandDark.
GiroBrand brandFromHub(Map<String, dynamic> json) {
  final dark = json['dark'] as Map<String, dynamic>?;
  return GiroBrand(
${steps.map(lightField).join('\n')}
    dark: dark == null
        ? null
        : GiroBrandDark(
${steps.map(darkField).map((line) => '    ' + line).join('\n')}
          ),
  );
}
`;

const brandTarget = join(app, 'lib/generated/hub_brand.g.dart');
writeIfChanged(brandTarget, brandOut);
console.log(`hub_brand.g.dart: ${steps.length} campos do GiroBrand`);
