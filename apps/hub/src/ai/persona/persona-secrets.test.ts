import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { claimSecret, moodOf, secretHere, secretReply, SECRETS, secretWord, smallTalk, type SecretId } from './persona-secrets';

describe('persona-secrets', () => {
  it('só reage à palavra terminada, ao digitar', () => {
    assert.equal(secretWord('', 'giro'), undefined, 'a palavra ainda não acabou');
    assert.equal(secretWord('giro ', 'giro'), undefined, 'apagar não conta');
    assert.equal(secretWord('', 'giro ')?.id, 'giro');
    assert.equal(secretWord('', 'um botão do giro ')?.id, undefined, '"giro" só vale sozinho no campo');
  });

  it('mexer no meio do texto não repete a palavra do fim', () => {
    assert.equal(secretWord('um card obrigado.', 'um card azul obrigado.'), undefined);
    assert.equal(secretWord('um card obrigad', 'um card obrigado ')?.id, 'obrigado');
    assert.equal(secretWord('obirgado', 'obrigado ')?.id, 'obrigado', 'a correção automática troca a palavra');
  });

  it('reconhece "oi" e "olá", sem confundir com outras palavras', () => {
    for (const text of ['oi ', 'Oiii ', 'olá ', 'Ola!']) assert.equal(secretWord('', text)?.id, 'oi', text);
    for (const text of ['oito ', 'olaria ', 'boi ']) assert.equal(secretWord('', text), undefined, text);
  });

  it('separa a conversa da tarefa', () => {
    assert.equal(smallTalk('alo')?.id, 'alo');
    assert.equal(smallTalk('Oi, tudo bem?')?.id, 'oi');
    assert.equal(smallTalk('muito obrigado')?.id, 'obrigado');
    assert.equal(smallTalk('oi Chu')?.id, 'nome');
    assert.deepEqual(smallTalk('oi, bom dia', 9), { id: 'saudacao', detail: { night: false, fits: true } });
    for (const text of ['', 'tudo bem', 'oi, quero um botão', 'um card de obrigado', 'giro muito']) assert.equal(smallTalk(text), undefined, text);
  });

  it('tem uma resposta para cada palavra secreta', () => {
    const words = (Object.keys(SECRETS) as SecretId[]).filter((id) => (SECRETS[id].where as string[]).includes('console') && id !== 'enter3' && !(SECRETS[id].where as string[]).includes('corner'));
    assert.ok(words.length >= 10);
    for (const id of words) assert.ok(secretReply({ id }), id);
    assert.notEqual(secretReply({ id: 'saudacao', detail: { night: true, fits: true } }), secretReply({ id: 'saudacao', detail: { night: false, fits: true } }));
  });

  it('com o console aberto, o teclado e a janela também chegam a ela', () => {
    for (const id of ['setas', 'tab', 'konami', 'capslock', 'desfazer', 'tela-cheia', 'duas-janelas'] as const) {
      assert.ok(secretHere(id, 'console'), id);
      assert.ok(secretHere(id, 'corner'), id);
    }
  });

  it('uma palavra vale de novo depois de 5 s; os outros segredos, depois de 30 s', (context) => {
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    Object.assign(globalThis, { window: { matchMedia: () => ({ matches: false }) }, document: { hidden: false } });
    try {
      assert.equal(claimSecret('alo'), true);
      assert.equal(claimSecret('setas'), true);
      context.mock.timers.tick(4_000);
      assert.equal(claimSecret('alo'), false);
      context.mock.timers.tick(1_000);
      assert.equal(claimSecret('alo'), true);
      assert.equal(claimSecret('setas'), false);
      context.mock.timers.tick(25_000);
      assert.equal(claimSecret('setas'), true);
    } finally {
      Reflect.deleteProperty(globalThis, 'window');
      Reflect.deleteProperty(globalThis, 'document');
    }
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
