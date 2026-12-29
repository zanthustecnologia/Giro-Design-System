/**
 * Os segredos da personalidade, escritos: o grupo, o nome e o gatilho de cada um. Só o estúdio
 * (/rascunho/personalidade) lê este arquivo, e o estúdio só existe no servidor de
 * desenvolvimento (integrations/persona-studio.mjs): isto nunca chega ao Hub publicado.
 * O que roda está em persona-secrets.ts; um id que falte aqui quebra a verificação de tipos.
 */
import type { PersonaCue, SecretId } from './persona-secrets';

export const SECRET_GROUPS = ['Console', 'Com ela', 'No Hub', 'Teclado', 'Tela e tema', 'Tempo e humor', 'Raros', 'Celular'] as const;
export type SecretGroup = (typeof SECRET_GROUPS)[number];

export interface SecretNote {
  group: SecretGroup;
  name: string;
  /** O gatilho, em poucas palavras. É o único lugar em que ele aparece escrito. */
  trigger: string;
  /**
   * Como o estúdio mostra o segredo sem o gesto ou o contexto: uma sequência própria, a cor
   * escolhida (`paint`) ou o humor ligado por 30 s (`mood`). Sem isso, os passos do registro.
   */
  demo?: PersonaCue[] | 'paint' | 'mood';
}

export const SECRET_NOTES: Record<SecretId, SecretNote> = {
  alo: { group: 'Console', name: 'Alô', trigger: '"alô" ou "alo" no campo da tarefa' },
  oi: { group: 'Console', name: 'Oi', trigger: '"oi" ou "olá"' },
  nome: { group: 'Console', name: 'O nome dela', trigger: 'Chu, o nome dela, no campo' },
  obrigado: { group: 'Console', name: 'Obrigado', trigger: '"obrigado" ou "obrigada"' },
  tchau: { group: 'Console', name: 'Tchau', trigger: '"tchau": acena e cochila' },
  giro: { group: 'Console', name: 'Giro', trigger: '"giro" sozinho no campo' },
  risada: { group: 'Console', name: 'Risada', trigger: '"kkk" (3 ou mais k) ou "haha"' },
  danca: { group: 'Console', name: 'Dança', trigger: '"dança"' },
  saudacao: {
    group: 'Console',
    name: 'Bom dia',
    trigger: '"bom dia" de manhã ou "boa noite" depois das 18 h; fora da hora, ela fica confusa',
    demo: [{ act: 'glad' }, { act: 'cheer' }],
  },
  atchim: { group: 'Console', name: 'Atchim', trigger: '"atchim"' },
  enter3: { group: 'Console', name: 'Impaciente', trigger: 'Enter 3 vezes seguidas com o campo vazio' },
  cliques: { group: 'Com ela', name: 'Desmaio', trigger: '20 cliques em até 10 s (recepção e estúdio)' },
  segurar: { group: 'Com ela', name: 'Segurar', trigger: 'Segurar o clique: vira massinha (recepção e estúdio; no botão do canto, o clique sempre abre o console)' },
  puxar: { group: 'Com ela', name: 'Puxar', trigger: 'Segurar e arrastar: estica e volta; soltar rápido é estilingue (recepção e estúdio)' },
  carinho: {
    group: 'Com ela',
    name: 'Carinho',
    trigger: 'Ponteiro devagar, de um lado para o outro, 3 vezes em cima dela',
    demo: [{ act: 'pet', side: 1 }],
  },
  cocegas: { group: 'Com ela', name: 'Cócegas', trigger: 'Ponteiro rápido e curto em cima dela por mais de 0,6 s' },
  volta: { group: 'Com ela', name: 'Tonta', trigger: 'Duas voltas do ponteiro em volta dela (recepção e estúdio)' },
  costas: { group: 'Com ela', name: 'De costas', trigger: 'Botão direito nela' },
  rodinha: { group: 'Com ela', name: 'Rodinha', trigger: 'Rodinha do mouse em cima dela: gira o anel' },
  vesga: { group: 'Com ela', name: 'Vesga', trigger: 'Ponteiro parado a até 12 px do centro por 0,4 s' },
  cor: { group: 'No Hub', name: 'Cor', trigger: 'Copiar um token de cor: ela fica dessa cor por 3 s', demo: 'paint' },
  componentes: { group: 'No Hub', name: 'Todos os componentes', trigger: 'Visitar todas as páginas de componentes na sessão' },
  estreita: {
    group: 'No Hub',
    name: 'Espremida',
    trigger: 'A janela passa a ter menos de 360 px; acima de 480 px, ela respira',
    demo: [{ act: 'squeeze' }, { act: 'stretch' }],
  },
  'duas-janelas': {
    group: 'No Hub',
    name: 'Duas janelas',
    trigger: 'Outra janela do Hub visível ao mesmo tempo',
    demo: [{ act: 'cheer', side: -1 }],
  },
  recarregar: { group: 'No Hub', name: 'Recargas', trigger: 'Recarregar 3 vezes em até 20 s' },
  konami: { group: 'Teclado', name: 'Konami', trigger: '↑ ↑ ↓ ↓ ← → ← → B A' },
  capslock: { group: 'Teclado', name: 'Caps Lock', trigger: 'Caps Lock ligado' },
  desfazer: { group: 'Teclado', name: 'Desfazer', trigger: 'Ctrl+Z ou Cmd+Z até 10 s depois de um ato' },
  setas: { group: 'Teclado', name: 'Setas', trigger: 'Uma seta: ela olha para lá', demo: [{ act: 'glance', x: 1, y: 0 }] },
  tab: { group: 'Teclado', name: 'Tab', trigger: 'Tab: os olhos seguem o foco', demo: [{ act: 'glance', x: -0.7, y: -0.7 }] },
  escuro: { group: 'Tela e tema', name: 'Cochilo no escuro', trigger: 'Trocar para o tema escuro (1 vez em 3)' },
  'tela-cheia': { group: 'Tela e tema', name: 'Tela cheia', trigger: 'Tela cheia, ou a janela do tamanho da tela (com mouse)' },
  festa: { group: 'Tela e tema', name: 'Festa', trigger: 'Trocar o tema 4 vezes em até 5 s' },
  madrugada: { group: 'Tempo e humor', name: 'Madrugada', trigger: 'Das 0 h às 5 h. Aqui, liga por 30 s', demo: 'mood' },
  sexta: { group: 'Tempo e humor', name: 'Sexta', trigger: 'Sexta depois das 14 h. Aqui, liga por 30 s', demo: 'mood' },
  calendario: {
    group: 'Tempo e humor',
    name: 'Calendário',
    trigger: 'Ano Novo, Carnaval e o aniversário do Giro. Aqui, liga por 30 s',
    demo: 'mood',
  },
  esconde: {
    group: 'Tempo e humor',
    name: 'Esconde-esconde',
    trigger: 'O ponteiro fora da janela por mais de 5 s, e depois a volta',
    demo: [{ act: 'look' }, { act: 'cheer', side: 1 }],
  },
  soluco: { group: 'Raros', name: 'Soluço', trigger: 'Sorteio dos atos sozinha' },
  bolha: { group: 'Raros', name: 'Bolha de sabão', trigger: 'Sorteio dos atos sozinha' },
  mosca: { group: 'Raros', name: 'Pegar a mosca', trigger: '1 em 5 moscas' },
  'espirro-forte': { group: 'Raros', name: 'Espirro forte', trigger: '1 em 8 espirros' },
  ronco: { group: 'Raros', name: 'Ronco', trigger: 'Cochilando por mais de 20 s' },
  chacoalhar: { group: 'Celular', name: 'Chacoalhar', trigger: 'Chacoalhar o celular (sem iOS)' },
  virar: { group: 'Celular', name: 'Virar', trigger: 'Virar o celular de lado' },
};
