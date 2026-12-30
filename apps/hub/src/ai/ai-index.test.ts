import assert from 'node:assert/strict';
import { describe, it } from 'node:test';


import { indexProp } from './ai-index';
import { intentEntries, readTask } from './ai-intent';
import { COMPONENTS } from '../../../../packages/mcp/src/data/components.generated';

const prop = (type: string, extra = {}) => ({ name: 'size', type, required: false, description: 'Tamanho.', ...extra });

describe('indexProp', () => {
  it('leva o nome, a primeira linha da descrição, o tipo e se é obrigatória', () => {
    const entry = indexProp(prop('string', { required: true, description: 'Tamanho.\nMais detalhes.' }));

    assert.deepEqual(entry, { name: 'size', description: 'Tamanho.', type: 'string', required: true });
  });

  for (const [type, values] of [
    ["'sm' | 'lg'", ['sm', 'lg']],
    ["4 | 8 | 'none'", [4, 8, 'none']],
    ["',' | '.'", [',', '.']],
    ["('a' | 'b')", ['a', 'b']],
  ] as const) {
    it(`lista os valores aceitos de ${type}`, () => {
      assert.deepEqual(indexProp(prop(type)).values, values);
    });
  }

  for (const type of ['string', 'boolean', '() => void', "'dd/mm/yyyy' | (string & {})", "BaseProps['className']", "(type: ('a' | 'b')) => void"]) {
    it(`não inventa uma lista fechada para ${type}`, () => {
      assert.equal('values' in indexProp(prop(type)), false);
    });
  }

  it('diz o que usar no lugar da prop obsoleta', () => {
    assert.equal(indexProp(prop('string', { deprecated: 'Use `variant`.\nSai na próxima major.' })).deprecated, 'Use `variant`. Sai na próxima major.');
    assert.equal('deprecated' in indexProp(prop('string')), false);
  });

  it('diz de que outras props ela precisa, e com qual valor', () => {
    assert.deepEqual(indexProp(prop('boolean', { requires: [{ prop: 'icon', when: 'true' }] })).requires, [{ prop: 'icon', when: true }]);
    assert.deepEqual(indexProp(prop('string', { requires: [{ prop: 'items', when: "'single'" }] })).requires, [{ prop: 'items', when: 'single' }]);
    assert.deepEqual(indexProp(prop('string', { requires: [{ prop: 'tooltipText' }] })).requires, [{ prop: 'tooltipText' }]);
    assert.equal('requires' in indexProp(prop('string')), false);
  });

  it('dá o tipo de todas as props de todos os componentes', () => {
    const props = COMPONENTS.flatMap((component) => component.props.map(indexProp));

    assert.ok(props.length > 0);
    assert.deepEqual(props.filter((entry) => !entry.type || typeof entry.required !== 'boolean'), []);
  });
});

describe('a prop obsoleta no console', () => {
  it('não vira resposta da Chu', () => {
    const select = (deprecated?: string) =>
      intentEntries({
        pages: [],
        components: [
          {
            name: 'Select',
            summary: 'Campo de seleção.',
            markdown: '/ai/componentes/select.md',
            props: [indexProp({ name: 'multiple', type: 'boolean', required: false, description: 'Seleção múltipla.', deprecated })],
          },
        ],
      });
    const question = 'Como deixo o Select com seleção múltipla?';

    assert.equal(readTask(question, select()).props.length, 1);
    assert.equal(readTask(question, select('Use `variant="checkbox"`.')).props.length, 0);
  });
});
