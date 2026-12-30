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

  it('confere o componente importado com outro nome', () => {
    const review = reviewCode("import { Button as B } from '@giro-ds/react';\n<B variant=\"primary\">Salvar</B>");

    assert.deepEqual(review.components, ['Button']);
    assert.equal(review.lines.length, 1);
  });

  it('aponta a prop que falta porque outra precisa dela', () => {
    const [icon] = reviewCode('<Button iconOnly={true} ariaLabel="Fechar" />').lines;
    const [tooltip] = reviewCode('<Button tooltipSide="right" tooltipAlign="end">Salvar</Button>').lines;

    assert.equal(icon, '`<Button>`: `iconOnly` exige `icon`, que falta.');
    assert.equal(tooltip, '`<Button>`: `tooltipSide` e `tooltipAlign` exigem `tooltipText`, que falta.');
  });

  it('escreve os avisos de token em português', () => {
    const styles = "padding: aberto ? 12 : 16, marginTop: -8, width: 999, color: '#123456', background: 'var(--color-x)', fill: 'var(--color-neutral-900)'";
    const { lines } = reviewCode(button(`style={{ ${styles} }}`));

    assert.equal(lines.length, 7);
    for (const line of lines) assert.doesNotMatch(line, /\b(is|not|use the|same value|closest|pick|has no|check)\b/i);
    assert.match(lines.join('\n'), /não é um token do Giro/);
  });

  it('sem achados, não diz que o código está todo certo', () => {
    const review = reviewCode(button('variant="filled" onClick={salvar}'));

    assert.deepEqual(review.lines, []);
    assert.match(VOICE.reviewed(review.counts), /^Não encontrei problemas no que consigo conferir\./);
  });
});
