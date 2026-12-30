import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { intentEntries, looksLikeCode, platformOf, readAssistant, readTask } from './ai-intent';

/** Um índice pequeno, com os nomes e os resumos do Giro, para a leitura não depender do build. */
const component = (name: string, summary: string) => ({ name, summary, markdown: `/ai/componentes/${name}.md` });
const page = (title: string, description: string, components: string[] = []) =>
  ({ title, description, components, group: 'Padrões', markdown: `/ai/${title}.md` });
const ENTRIES = intentEntries({
  components: [
    component('Callout', 'Bloco em destaque para dicas, avisos e informações importantes.'),
    component('Card', 'Agrupa conteúdos relacionados numa superfície com borda.'),
    component('Checkbox', 'Marca ou desmarca uma opção, sozinha ou em grupo.'),
    component('Dialog', 'Janela que pede uma decisão ou confirmação antes de seguir.'),
    component('Drawer', 'Painel lateral para conteúdo secundário, formulários ou filtros.'),
    component('ListItem', 'Item de lista com texto, ícone ou checkbox.'),
    component('Radio', 'Escolhe exatamente uma opção dentro de um grupo.'),
    component('TextField', 'Campo de texto de uma linha, com validação e ícones.'),
    component('Toast', 'Mensagem curta e temporária sobre o resultado de uma ação.'),
    component('VerificationCode', 'Campo para códigos de uso único, com uma casa por caractere.'),
    component('VirtualKeyboard', 'Teclado virtual para totens, terminais e caixas.'),
  ],
  pages: [
    page('Mensagens e notificações', 'Quando usar Toast, Callout, Dialog, Badge ou o erro no campo.', ['Toast', 'Callout']),
    page('Vazio, carregando e erro', 'O que mostrar enquanto carrega, quando não há nada e quando algo falha.', ['Callout']),
  ],
});
const found = (task: string) => readTask(task, ENTRIES).focus.map((item) => item.title);
const gaps = (task: string) => readTask(task, ENTRIES).gaps.map((gap) => gap.label);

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

  it('acha a escolha única pelas opções escritas na tarefa', () => {
    for (const task of ['Forma de pagamento: cartão, Pix ou dinheiro', 'Escolher entre retirada e entrega', 'Selecionar o turno: manhã, tarde ou noite', 'Tipo de entrega: normal, expressa ou agendada']) {
      assert.deepEqual(found(task), ['Radio'], task);
    }
    // Escolher vários é outra coisa; "por nome ou código" diz como procurar.
    assert.ok(!found('Selecionar várias lojas: Centro, Norte ou Sul').includes('Radio'));
    assert.ok(!found('Selecionar o produto por nome, código ou marca').includes('Radio'));
    assert.ok(!found('Relatório de vendas por forma de pagamento').includes('Radio'));
  });

  it('separa o cartão de pagar do Card', () => {
    for (const task of ['Pagar com cartão de débito', 'Finalizar a compra com cartão']) assert.ok(!found(task).includes('Card'), task);
    assert.deepEqual(found('Cartão de produto'), ['Card']);
    // O nome oficial vale sempre.
    assert.deepEqual(found('Card com os pagamentos em Pix'), ['Card']);
  });

  it('separa o código que a pessoa recebe do que identifica um produto', () => {
    for (const task of ['Código de verificação enviado por SMS', 'Digitar o código que chegou no WhatsApp', 'Código de confirmação']) {
      assert.equal(found(task)[0], 'VerificationCode', task);
    }
    for (const task of ['Código de barras do item', 'Mostrar o QR code', 'Campo para o código do produto']) {
      assert.ok(!found(task).includes('VerificationCode'), task);
    }
  });

  it('diz que o Giro não tem QR code nem leitor de código de barras', () => {
    assert.deepEqual(gaps('Gerar um QR-code para pagar'), ['QR code']);
    assert.deepEqual(gaps('Ler o código de barras no caixa'), ['leitor de código de barras']);
    assert.deepEqual(gaps('Campo para o código do produto'), []);
  });

  it('leva a autorização de outra pessoa ao Dialog', () => {
    assert.deepEqual(found('Pedir a senha do fiscal para cancelar um item'), ['Dialog', 'TextField']);
    for (const task of ['O gerente precisa liberar o desconto', 'Exigir aprovação para vender bebida']) assert.deepEqual(found(task), ['Dialog'], task);
    assert.ok(!found('Senha do gerente para abrir a gaveta').includes('Drawer'));
  });

  it('separa o teclado da tela do teclado de quem navega sem mouse', () => {
    assert.ok(found('Teclado numérico no totem').includes('VirtualKeyboard'));
    assert.ok(!found('Navegar pelo teclado').includes('VirtualKeyboard'));
  });

  it('separa a mensagem temporária da que fica na página', () => {
    for (const task of ['Aviso que some sozinho', 'Alerta que fecha depois de 5 segundos']) {
      assert.deepEqual(found(task), ['Toast', 'Mensagens e notificações'], task);
    }
    assert.deepEqual(found('Aviso de licença vencida'), ['Callout', 'Mensagens e notificações']);
  });

  it('reconhece a lista vazia', () => {
    for (const task of ['Quando não há pedidos', 'Tela sem resultados', 'Se não houver vendas no dia']) {
      assert.deepEqual(found(task), ['Vazio, carregando e erro'], task);
    }
  });
});
