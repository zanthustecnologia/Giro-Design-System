/**
 * Digitar rápido no console. No React 19, um efeito que pede outra atualização a cada tecla deixa
 * trabalho pendente; se as teclas chegam antes de ele rodar, depois de 50 o React acusa um laço
 * (erro 185) dentro do `onChange`, e a tecla se perde. Aqui as teclas chegam todas de uma vez.
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { after, afterEach, before, describe, it } from 'node:test';

import { createElement, useState } from 'react';

import { looksLikeCode } from './ai-intent';
import { useCodeReview } from './useCodeReview';
import { useTextFiles } from './useTextFiles';

import type { Root } from 'react-dom/client';

// O jsdom é o dos testes do @giro-ds/react: o Hub não tem uma dependência só para este teste.
const { JSDOM } = createRequire(new URL('../../../../packages/react/package.json', import.meta.url))('jsdom');
const dom = new JSDOM('<div id="root"></div>', { url: 'https://giro.test/' });

const KEYS = 160;
const TEXT = 'tela de cadastro com nome e telefone '.repeat(10).slice(0, KEYS);
const CODE = '<Button variant="ghost">';
const settle = () => new Promise((resolve) => setTimeout(resolve, 60));

/** As páginas que o texto pede: uma lista nova a cada tecla, como no console. */
const pagesOf = (text: string) => ['/ai/base.md', ...(text.includes('tabela') ? ['/ai/tabela.md'] : [])];

let root: Root;
const errors: unknown[] = [];
const loads: string[] = [];
let failing = false;
const load = async (path: string) => {
  loads.push(path);
  if (failing) throw new Error('sem rede');
  return `# ${path}`;
};
let failures = 0;
const onError = () => {
  failures += 1;
};

function Console({ mode }: { mode: 'link' | 'text' }) {
  const [draft, setDraft] = useState('');
  const { review, checking } = useCodeReview(draft, looksLikeCode(draft));
  const files = useTextFiles(mode === 'text', pagesOf(draft), load, onError);
  return createElement(
    'div',
    null,
    createElement('textarea', { value: draft, onChange: (event: { target: { value: string } }) => setDraft(event.target.value) }),
    createElement('output', null, JSON.stringify({ review: review && (review === 'failed' ? review : review.lines), checking, ...files })),
  );
}

const field = () => dom.window.document.querySelector('textarea') as HTMLTextAreaElement;
const shown = () => JSON.parse(dom.window.document.querySelector('output')?.textContent ?? '{}');
const write = (value: string) => {
  Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype, 'value')?.set?.call(field(), value);
  field().dispatchEvent(new dom.window.Event('input', { bubbles: true }));
};
/** Uma tecla atrás da outra, sem folga para o React rodar o que ficou pendente. */
const type = (text: string) => {
  for (const key of text) write(field().value + key);
};

describe('digitar rápido no console', () => {
  before(() => {
    Object.assign(globalThis, { window: dom.window, document: dom.window.document });
    dom.window.addEventListener('error', (event: ErrorEvent) => {
      event.preventDefault();
      errors.push(event.error);
    });
  });

  const open = async (mode: 'link' | 'text') => {
    const { createRoot } = await import('react-dom/client');
    root = createRoot(dom.window.document.getElementById('root') as HTMLElement, { onUncaughtError: (error) => errors.push(error) });
    root.render(createElement(Console, { mode }));
    await settle();
  };

  afterEach(async () => {
    root.unmount();
    await settle();
    errors.length = 0;
    loads.length = 0;
    failures = 0;
    failing = false;
  });
  after(() => dom.window.close());

  for (const mode of ['link', 'text'] as const) {
    for (const [what, start] of [['uma frase', ''], ['depois de um código colado', CODE]] as const) {
      it(`não perde teclas: ${what}, no modo ${mode === 'link' ? 'Link' : 'Texto'}`, async () => {
        await open(mode);
        if (start) write(start);
        await settle();

        type(TEXT);
        await settle();

        assert.deepEqual(errors, []);
        assert.equal(field().value, start + TEXT);
      });
    }
  }

  it('confere o código colado e esquece a conferência quando ele sai', async () => {
    await open('link');
    assert.deepEqual([shown().review, shown().checking], [null, false]);

    write(CODE);
    await settle();
    await settle();
    assert.ok(Array.isArray(shown().review));
    assert.equal(shown().checking, false);

    write('uma frase');
    await settle();
    assert.deepEqual([shown().review, shown().checking], [null, false]);
  });

  it('baixa as páginas de novo só quando elas mudam', async () => {
    await open('text');
    assert.deepEqual([shown().appendix, shown().loading], [['# /ai/base.md'], false]);
    loads.length = 0;

    write('uma ta');
    await settle();
    assert.deepEqual(loads, []);

    write('uma tabela');
    await settle();
    assert.deepEqual(shown().appendix, ['# /ai/base.md', '# /ai/tabela.md']);
  });

  it('avisa quando as páginas não vêm', async () => {
    failing = true;
    await open('text');

    assert.equal(failures, 1);
    assert.deepEqual([shown().appendix, shown().loading], [[], false]);
  });
});
