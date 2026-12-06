import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COMPONENT_NAMES } from '../src/data/react/components.js';
import { flutterOf } from '../src/data/flutter/components.js';

// A situação no Flutter vem de packages/flutter/components.json, pelo nome oficial. Um
// componente novo no React precisa entrar lá (e no catálogo do Hub), ou um nome diferente
// do oficial precisa entrar no OFFICIAL_NAME de src/data/flutter/components.ts.
test('every React component has its Flutter status', () => {
  const missing = COMPONENT_NAMES.filter((name) => !flutterOf(name));
  assert.deepEqual(missing, [], `sem situação no Flutter: ${missing.join(', ')}`);
});
