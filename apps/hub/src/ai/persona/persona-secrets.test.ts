import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { moodOf, secretWord } from './persona-secrets';

describe('persona-secrets', () => {
  it('só reage à palavra terminada, ao digitar', () => {
    assert.equal(secretWord('', 'giro'), undefined, 'a palavra ainda não acabou');
    assert.equal(secretWord('giro ', 'giro'), undefined, 'apagar não conta');
    assert.equal(secretWord('', 'giro ')?.id, 'giro');
    assert.equal(secretWord('', 'um botão do giro ')?.id, undefined, '"giro" só vale sozinho no campo');
  });

  it('a saudação sabe se combina com a hora', () => {
    assert.deepEqual(secretWord('', 'bom dia ', 9), { id: 'saudacao', detail: { night: false, fits: true } });
    assert.deepEqual(secretWord('', 'Boa noite!', 10), { id: 'saudacao', detail: { night: true, fits: false } });
  });

  it('o humor segue a hora, o dia e o calendário', () => {
    assert.ok(moodOf(new Date(2026, 11, 22, 3)).ids.includes('madrugada'));
    assert.ok(moodOf(new Date(2026, 11, 25, 15)).ids.includes('sexta'));
    assert.deepEqual(moodOf(new Date(2026, 11, 22, 10)).ids, []);
    // 2027: 2 de janeiro cai num sábado, então o primeiro dia útil é a segunda, dia 4.
    assert.equal(moodOf(new Date(2027, 0, 4, 10)).newYear, true);
    assert.equal(moodOf(new Date(2027, 0, 2, 10)).newYear, false);
    // Páscoa de 2027 em 28/03: o Carnaval vai de sábado, 6/02, à quarta de cinzas, 10/02.
    assert.ok(moodOf(new Date(2027, 1, 8, 10)).ids.includes('calendario'));
    assert.ok(!moodOf(new Date(2027, 1, 11, 10)).ids.includes('calendario'));
  });
});
