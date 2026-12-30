import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { reviewCode } from './ai-review';
import { VOICE } from './persona/persona-voice';

const button = (attributes: string) =>
  `import { Button } from '@giro-ds/react';\n\nexport const Teste = () => <Button ${attributes}>Salvar</Button>;\n`;

describe('ai-review', () => {
  it('aponta os 4 erros do botão com prop, valor, medida e token inventados', () => {
    const review = reviewCode(button(`variant="primary" foo="bar" style={{ padding: 12, color: 'var(--color-inexistente)' }}`));

    assert.equal(review.lines.length, 4);
    const text = review.lines.join('\n');
    assert.match(text, /`variant` não aceita `primary`\. Valores aceitos: `filled`, `outlined`, `text`/);
    assert.match(text, /a prop `foo` não existe/);
    assert.match(text, /--color-inexistente/);
    assert.match(text, /padding: 12/);
    assert.match(VOICE.reviewed(review.counts), /^Conferi: .*Copie para a IA corrigir\.$/);
  });

  it('sem achados, não diz que o código está todo certo', () => {
    const review = reviewCode(button('variant="filled" onClick={salvar}'));

    assert.deepEqual(review.lines, []);
    assert.match(VOICE.reviewed(review.counts), /^Não encontrei problemas no que consigo conferir\./);
  });
});
