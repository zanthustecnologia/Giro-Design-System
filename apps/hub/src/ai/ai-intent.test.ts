import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { looksLikeCode, platformOf, readAssistant } from './ai-intent';

describe('ai-intent', () => {
  it('reconhece a plataforma citada na tarefa', () => {
    assert.equal(platformOf('Quero um formulário no Flutter'), 'flutter');
    assert.equal(platformOf('uma tela em React com tabela'), 'react');
    assert.equal(platformOf('um código em Dart'), 'flutter');
    // "Widget" sozinho não decide: na web também se diz "widget de busca".
    assert.equal(platformOf('um widget de busca'), undefined);
  });

  it('reconhece a IA citada e o modo que serve a ela', () => {
    assert.deepEqual(
      [readAssistant('vou colar no Copilot')?.name, readAssistant('vou colar no Copilot')?.mode],
      ['Copilot', 'text'],
    );
    assert.equal(readAssistant('pergunta para o ChatGPT')?.mode, 'link');
    assert.equal(readAssistant('uma tela de login'), undefined);
  });

  it('separa código colado de uma frase em português', () => {
    assert.equal(looksLikeCode('<Button variant="primary">Salvar</Button>'), true);
    assert.equal(looksLikeCode("import { Button } from '@giro-ds/react';"), true);
    assert.equal(looksLikeCode('Padding(\n  padding: EdgeInsets.all(8),'), true);
    assert.equal(looksLikeCode('Uma tela de login com campo de senha e botão de entrar.'), false);
  });
});
