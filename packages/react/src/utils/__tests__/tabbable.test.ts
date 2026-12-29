import { describe, it, expect, afterEach } from 'vitest';

import { getNextTabbableAfter, getTabbablesIn } from '../tabbable';

const mount = (html: string) => {
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.appendChild(root);
  return root;
};

const ids = (elements: HTMLElement[]) => elements.map((el) => el.id);

describe('tabbable', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('getTabbablesIn', () => {
    it('retorna lista vazia quando root é null ou undefined', () => {
      expect(getTabbablesIn(null)).toEqual([]);
      expect(getTabbablesIn(undefined)).toEqual([]);
    });

    it('lista os elementos focáveis na ordem do documento', () => {
      const root = mount(`
        <a id="link" href="#">Link</a>
        <a id="sem-href">Sem href</a>
        <button id="botao">Botão</button>
        <input id="campo" />
        <input id="escondido" type="hidden" />
        <select id="lista"><option>1</option></select>
        <textarea id="texto"></textarea>
        <div id="com-tabindex" tabindex="0"></div>
      `);

      const result = getTabbablesIn(root);

      expect(ids(result)).toEqual(['link', 'botao', 'campo', 'lista', 'texto', 'com-tabindex']);
    });

    it('descarta elementos desabilitados e com tabindex negativo', () => {
      const root = mount(`
        <button id="desabilitado" disabled>A</button>
        <input id="campo-desabilitado" disabled />
        <button id="negativo" tabindex="-1">B</button>
        <button id="ok">C</button>
      `);

      expect(ids(getTabbablesIn(root))).toEqual(['ok']);
    });

    it('descarta conteúdo inert, hidden e aria-hidden, e as guardas de foco do Radix', () => {
      const root = mount(`
        <div inert><button id="inerte">A</button></div>
        <div hidden><button id="hidden">B</button></div>
        <div aria-hidden="true"><button id="aria-hidden">C</button></div>
        <span id="guarda" tabindex="0" data-radix-focus-guard></span>
        <button id="ok">D</button>
      `);

      expect(ids(getTabbablesIn(root))).toEqual(['ok']);
    });

    it('descarta elementos ocultos por CSS, inclusive por um ancestral', () => {
      const root = mount(`
        <button id="display-none" style="display: none">A</button>
        <button id="visibility-hidden" style="visibility: hidden">B</button>
        <button id="visibility-collapse" style="visibility: collapse">C</button>
        <div style="display: none"><button id="ancestral">D</button></div>
        <div style="visibility: hidden"><button id="herda-visibility">E</button></div>
        <button id="ok">F</button>
      `);

      expect(ids(getTabbablesIn(root))).toEqual(['ok']);
    });
  });

  describe('getNextTabbableAfter', () => {
    it('retorna o próximo elemento focável depois da referência', () => {
      mount(`
        <input id="campo" />
        <button id="oculto" style="display: none">A</button>
        <button id="proximo">B</button>
      `);

      const next = getNextTabbableAfter(document.getElementById('campo'));

      expect(next?.id).toBe('proximo');
    });

    it('ignora os elementos dentro de exclude', () => {
      mount(`
        <input id="campo" />
        <div id="portal"><button id="dentro">A</button></div>
        <button id="proximo">B</button>
      `);

      const next = getNextTabbableAfter(
        document.getElementById('campo'),
        document.getElementById('portal')
      );

      expect(next?.id).toBe('proximo');
    });

    it('retorna null quando a referência é o último da lista', () => {
      mount(`<button id="primeiro">A</button><input id="ultimo" />`);

      expect(getNextTabbableAfter(document.getElementById('ultimo'))).toBeNull();
    });

    it('retorna null quando a referência não está na ordem de Tab', () => {
      mount(`<input id="desabilitado" disabled /><button id="proximo">A</button>`);

      expect(getNextTabbableAfter(document.getElementById('desabilitado'))).toBeNull();
    });

    it('retorna null quando a referência é null ou undefined', () => {
      expect(getNextTabbableAfter(null)).toBeNull();
      expect(getNextTabbableAfter(undefined)).toBeNull();
    });
  });
});
