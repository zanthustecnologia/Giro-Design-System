// Gera lib/generated/catalog.g.dart: o que a story "Uso" e a página inicial do Widgetbook mostram.
//
// Cada fato tem uma fonte só, e este script só copia:
// - componentes, widget e README: packages/flutter/components.json
// - resumo de cada componente: o catálogo do Hub (apps/hub/src/data/components.ts)
// - código de exemplo: os blocos dart da seção "## Uso" do README do componente
// - versão: packages/flutter/pubspec.yaml
// - endereço do Hub: `site` em apps/hub/astro.config.mjs
//
// Roda antes de lint, test e build (package.json). O arquivo gerado vai para o git, para quem
// abre o projeto direto no Flutter.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = join(dirname(fileURLToPath(import.meta.url)), '..');
const repo = join(app, '../..');
const read = (path) => readFileSync(join(repo, path), 'utf8').replace(/\r\n/g, '\n');

const catalog = JSON.parse(read('packages/flutter/components.json')).components;
const hubData = read('apps/hub/src/data/components.ts');
const version = read('packages/flutter/pubspec.yaml').match(/^version:\s*(\S+)/m)?.[1];
const site = read('apps/hub/astro.config.mjs').match(/site:\s*'([^']+)'/)?.[1];
if (!version) throw new Error('packages/flutter/pubspec.yaml: sem version');
if (!site) throw new Error('apps/hub/astro.config.mjs: sem site');

const summaries = new Map(
  [...hubData.matchAll(/\{\s*name:\s*'([^']+)',\s*summary:\s*'([^']+)'/g)].map(([, name, summary]) => [name, summary]),
);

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
    if (!summary) throw new Error(`${name}: sem resumo em apps/hub/src/data/components.ts`);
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
// apps/hub/src/data/components.ts, packages/flutter/pubspec.yaml e apps/hub/astro.config.mjs.

/// Versão do flutter_giro.
const giroVersion = ${dartString(version)};

/// Endereço do Hub.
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
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, out);
console.log(`catalog.g.dart: ${entries.length} componentes, flutter_giro ${version}`);
