import assert from 'node:assert/strict';
import { afterEach, describe, it } from 'node:test';

import { isNumber, isString, storedList, storedText, storeText } from './storage';

/** Um armazenamento em memória, ou um que recusa tudo (navegação privada, política da empresa). */
function fakeStorage(blocked = false): Storage {
  const data = new Map<string, string>();
  const refuse = () => {
    throw new Error('bloqueado');
  };
  return {
    get length() {
      return data.size;
    },
    clear: () => data.clear(),
    key: (index) => [...data.keys()][index] ?? null,
    getItem: (key) => (blocked ? refuse() : (data.get(key) ?? null)),
    setItem: (key, value) => (blocked ? refuse() : void data.set(key, value)),
    removeItem: (key) => void data.delete(key),
  };
}

function useWindow(blocked = false) {
  (globalThis as { window?: unknown }).window = { localStorage: fakeStorage(blocked), sessionStorage: fakeStorage(blocked) };
}

describe('storage', () => {
  afterEach(() => {
    delete (globalThis as { window?: unknown }).window;
  });

  it('grava e lê o texto em cada área', () => {
    useWindow();
    assert.equal(storeText('local', 'k', 'a'), true);
    assert.equal(storeText('session', 'k', 'b'), true);
    assert.equal(storedText('local', 'k'), 'a');
    assert.equal(storedText('session', 'k'), 'b');
    assert.equal(storedText('local', 'outra'), null);
  });

  it('com o armazenamento bloqueado, devolve o padrão e não quebra', () => {
    useWindow(true);
    assert.equal(storedText('local', 'k'), null);
    assert.equal(storeText('local', 'k', 'a'), false);
    assert.deepEqual(storedList('local', 'k', isString), []);
  });

  it('a lista deixa de fora o que não é do tipo e o JSON inválido', () => {
    useWindow();
    storeText('local', 'numeros', JSON.stringify([1, 'dois', 3, null]));
    assert.deepEqual(storedList('local', 'numeros', isNumber), [1, 3]);
    storeText('local', 'objeto', JSON.stringify({ a: 1 }));
    assert.deepEqual(storedList('local', 'objeto', isNumber), []);
    storeText('local', 'quebrado', '[1,');
    assert.deepEqual(storedList('local', 'quebrado', isNumber), []);
  });
});
