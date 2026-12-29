import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { syncFlutterVersion } from './sync-flutter-version.mjs';

/** Um monorepo com o pacote Flutter na versão do package.json; o resto já na 0.5.0. */
function fixture(t, version, eol = '\n') {
  const root = mkdtempSync(join(tmpdir(), 'giro-flutter-version-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const dir = join(root, 'packages', 'flutter');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'flutter_giro', version, private: true }));
  writeFileSync(join(dir, 'pubspec.yaml'), ['name: flutter_giro', 'description: Giro.', 'version: 0.5.0', 'publish_to: none', ''].join(eol));
  writeFileSync(
    join(dir, 'CHANGELOG.md'),
    ['﻿# flutter_giro', '', `## ${version}`, '', '### Minor Changes', '', '- abc1234: Novo componente.', '', '## [0.5.0] - 2026-11-10', ''].join(eol),
  );
  return dir;
}

test('copia a versão para o pubspec.yaml e data o título no CHANGELOG.md', (t) => {
  const dir = fixture(t, '0.6.0');
  assert.equal(syncFlutterVersion(join(dir, '../..'), '2026-12-06'), true);
  assert.match(readFileSync(join(dir, 'pubspec.yaml'), 'utf8'), /^version: 0\.6\.0$/m);
  const changelog = readFileSync(join(dir, 'CHANGELOG.md'), 'utf8');
  assert.match(changelog, /^## 0\.6\.0 - 2026-12-06$/m);
  assert.match(changelog, /^## \[0\.5\.0\] - 2026-11-10$/m);
});

test('mantém o CRLF dos arquivos', (t) => {
  const dir = fixture(t, '0.6.0', '\r\n');
  syncFlutterVersion(join(dir, '../..'), '2026-12-06');
  assert.match(readFileSync(join(dir, 'pubspec.yaml'), 'utf8'), /\r\nversion: 0\.6\.0\r\npublish_to/);
  assert.match(readFileSync(join(dir, 'CHANGELOG.md'), 'utf8'), /\r\n## 0\.6\.0 - 2026-12-06\r\n/);
});

test('sem versão nova, não mexe em nada', (t) => {
  const dir = fixture(t, '0.5.0');
  const before = readFileSync(join(dir, 'CHANGELOG.md'), 'utf8');
  assert.equal(syncFlutterVersion(join(dir, '../..'), '2026-12-06'), false);
  assert.equal(readFileSync(join(dir, 'CHANGELOG.md'), 'utf8'), before);
});
