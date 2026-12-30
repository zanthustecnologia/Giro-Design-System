/**
 * Perguntas para avaliar a personalidade do Giro para IA: o que quem consome o Giro pergunta,
 * com a resposta certa. `scripts/ai-eval.ts` faz cada pergunta e dá a nota.
 *
 * As primeiras foram escritas pelo time do Hub para ter uma linha de base. Troque e acrescente
 * perguntas reais (do Feedback, do canal do time, de quem chega): a nota vale o que valem as
 * perguntas.
 *
 * `expect` é a resposta certa. Para passar, ela precisa trazer tudo o que está em `expect` e,
 * no máximo, um item a mais que não esteja em `ok` (o que também serve, sem ser o principal).
 * - components, pages: nomes como no índice (`TextField`, `Formulários`);
 * - gaps: o que o Giro não tem, como na lista de lacunas (`abas`);
 * - tokens: nomes CSS (`--color-text-alert`);
 * - props: `Componente.prop`;
 * - answers: fatos que a resposta precisa dizer (`flutter:Calendar:missing`, `changelog`).
 *   A situação no Flutter vem de `flutter('Calendar')`, que lê o components.json do pacote.
 */
import { readFileSync } from 'node:fs';

const FLUTTER: Record<string, { status: string }> = JSON.parse(
  readFileSync(new URL('../../../../packages/flutter/components.json', import.meta.url), 'utf8'),
).components;

/** `flutter:Menu:giro`: a situação vem do components.json, a mesma fonte do catálogo. */
function flutter(name: string) {
  const status = FLUTTER[name]?.status;
  if (!status) throw new Error(`[ai-eval] ${name} não está em packages/flutter/components.json`);
  return `flutter:${name}:${status}`;
}

export type Who = 'desenvolvimento' | 'design' | 'produto' | 'chegando';
export type Kind = 'criar' | 'existe' | 'token' | 'como' | 'plataforma' | 'versao' | 'comecar';

export interface Expectation {
  components?: string[];
  pages?: string[];
  gaps?: string[];
  tokens?: string[];
  props?: string[];
  answers?: string[];
}

export interface Question {
  q: string;
  who: Who;
  kind: Kind;
  expect: Expectation;
  /** Também serve: não conta como ruído. */
  ok?: Expectation;
}

export const QUESTIONS: Question[] = [
  /* ---------- Criar: a pessoa descreve o que vai fazer ---------- */
  { q: 'Tela de login com e-mail e senha', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField', 'Button'], pages: ['Formulários'] } },
  { q: 'Cadastro de cliente com nome, CPF e telefone', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField', 'Button'], pages: ['Formulários'] } },
  // "Lançamento" também é palavra de quem pergunta o que mudou: aqui é o assunto da tarefa.
  { q: 'Formulário de lançamento de notas fiscais', who: 'produto', kind: 'criar', expect: { components: ['TextField', 'Button'], pages: ['Formulários'] } },
  {
    q: 'Listagem de pedidos com filtro por status e busca',
    who: 'desenvolvimento',
    kind: 'criar',
    expect: { components: ['TableV2', 'Filter', 'Search'], pages: ['Tabelas e filtros'] },
    ok: { components: ['ListItem'] },
  },
  { q: 'Excluir um produto com confirmação', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Dialog'], pages: ['Ações destrutivas'] }, ok: { components: ['Button', 'Menu'] } },
  { q: 'Avisar que o pedido foi salvo', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Toast'], pages: ['Mensagens e notificações'] }, ok: { components: ['Callout'] } },
  { q: 'Escolher a data de entrega do pedido', who: 'desenvolvimento', kind: 'criar', expect: { components: ['DatePicker'] }, ok: { components: ['Calendar'] } },
  { q: 'Ajustar a quantidade de itens no carrinho', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Quantity'] } },
  { q: 'Código de verificação enviado por SMS', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VerificationCode'] }, ok: { components: ['TextField'] } },
  { q: 'Menu lateral com as seções do sistema', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Drawer'], pages: ['Navegação'] }, ok: { components: ['Menu'] } },
  { q: 'Painel de vendas com gráfico por loja', who: 'produto', kind: 'criar', expect: { gaps: ['componente de gráfico'], pages: ['Visualização de dados'] } },
  { q: 'Formulário em etapas para abrir uma conta', who: 'produto', kind: 'criar', expect: { gaps: ['etapas'], pages: ['Formulários', 'Navegação'] }, ok: { components: ['TextField'] } },
  { q: 'O que mostrar quando não há pedidos na lista', who: 'design', kind: 'criar', expect: { pages: ['Vazio, carregando e erro'] }, ok: { components: ['TableV2', 'ListItem'] } },
  { q: 'Carregando os dados da tabela', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TableV2'], pages: ['Vazio, carregando e erro'] }, ok: { pages: ['Tabelas e filtros'] } },
  { q: 'Enviar a foto do documento', who: 'desenvolvimento', kind: 'criar', expect: { components: ['FileUpload'] } },
  { q: 'Ligar e desligar o envio de e-mail nas configurações', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Switch'] }, ok: { components: ['Checkbox'] } },
  { q: 'Escolher uma loja numa lista longa, com busca', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Select'] }, ok: { components: ['Search', 'ListItem'] } },
  { q: 'Teclado virtual para o terminal touch', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VirtualKeyboard'] }, ok: { pages: ['Toque e densidade'] } },
  {
    q: 'Selecionar vários pedidos da tabela e excluir de uma vez',
    who: 'produto',
    kind: 'criar',
    expect: { components: ['TableV2', 'Dialog'], pages: ['Ações destrutivas'] },
    ok: { components: ['Checkbox'], pages: ['Tabelas e filtros'] },
  },
  { q: 'Dica ao passar o mouse no ícone', who: 'design', kind: 'criar', expect: { components: ['Tooltip'] } },
  { q: 'Escolher a forma de pagamento: cartão, Pix ou dinheiro', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['Select', 'ToggleButton'] } },
  { q: 'Observação do pedido com várias linhas', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextArea'] } },
  { q: 'Mostrar o status do pedido como etiqueta', who: 'design', kind: 'criar', expect: { components: ['Chips'] }, ok: { components: ['Badge'] } },
  { q: 'Contador de notificações no sino', who: 'design', kind: 'criar', expect: { components: ['Badge'] } },
  { q: 'Abas para dados, pedidos e histórico do cliente', who: 'produto', kind: 'criar', expect: { gaps: ['abas'], pages: ['Navegação'] } },
  { q: 'Mensagem de erro no campo de CPF', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField'], pages: ['Mensagens e notificações'] }, ok: { pages: ['Formulários', 'Escrita'] } },
  { q: 'Aviso de certificado perto de vencer no topo da página', who: 'design', kind: 'criar', expect: { components: ['Callout'], pages: ['Mensagens e notificações'] } },

  /* ---------- Frente de loja: o caixa, o self checkout e o terminal ---------- */
  // Cada situação tem variações: a leitura vale para o assunto, não para uma frase.
  // Escolher uma opção entre poucas.
  { q: 'Tela de pagamento do self checkout com Pix, cartão e dinheiro', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['ToggleButton'] } },
  { q: 'O cliente escolhe se paga no débito, no crédito ou no Pix', who: 'produto', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['ToggleButton'] } },
  { q: 'Selecionar o meio de pagamento no caixa', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['Select', 'ToggleButton'] } },
  { q: 'Escolher entre retirada na loja ou entrega', who: 'produto', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['ToggleButton'] } },
  { q: 'Definir o tipo de pessoa: física ou jurídica', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['ToggleButton'] } },
  { q: 'Selecionar várias formas de pagamento aceitas pela loja', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Checkbox'] }, ok: { components: ['Select'] } },
  // QR code e código de barras não são o código que a pessoa recebe e digita.
  { q: 'Mostrar o QR code do Pix', who: 'desenvolvimento', kind: 'criar', expect: { gaps: ['QR code'] } },
  { q: 'Gerar um QR-code para o cliente pagar', who: 'produto', kind: 'criar', expect: { gaps: ['QR code'] } },
  { q: 'Leitor de código de barras no PDV', who: 'desenvolvimento', kind: 'criar', expect: { gaps: ['leitor de código de barras'] } },
  { q: 'Campo para bipar o código de barras', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField'], gaps: ['leitor de código de barras'] } },
  { q: 'Campo para o código do produto', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField'] } },
  { q: 'Digitar o código que chegou por e-mail', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VerificationCode'] }, ok: { components: ['TextField'] } },
  // Outra pessoa autoriza.
  { q: 'Pedir a senha do fiscal para cancelar um item', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Dialog', 'TextField'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Pedir senha do gerente para abrir a gaveta', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Dialog', 'TextField'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Bloquear bebida por idade e pedir liberação', who: 'produto', kind: 'criar', expect: { components: ['Dialog'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Autorização do supervisor para dar desconto', who: 'produto', kind: 'criar', expect: { components: ['Dialog'] }, ok: { pages: ['Ações destrutivas'] } },
  // Teclado na tela, e não o teclado de quem navega sem mouse.
  { q: 'Teclado numérico para digitar o CPF na nota', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VirtualKeyboard', 'TextField'] } },
  { q: 'Teclado na tela para digitar o telefone', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VirtualKeyboard', 'TextField'] } },
  { q: 'Navegação por teclado na tabela', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TableV2'], pages: ['Acessibilidade'] }, ok: { pages: ['Navegação', 'Tabelas e filtros'] } },
  // A mensagem temporária, e não a que fica na página.
  { q: 'Aviso que some sozinho', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Toast'] }, ok: { pages: ['Mensagens e notificações'] } },
  { q: 'Mensagem que desaparece depois de alguns segundos', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Toast'], pages: ['Mensagens e notificações'] } },
  { q: 'Aviso de licença vencida', who: 'produto', kind: 'criar', expect: { components: ['Callout'], pages: ['Mensagens e notificações'] } },
  // A lista vazia.
  { q: 'Quando não houver vendas no dia', who: 'produto', kind: 'criar', expect: { pages: ['Vazio, carregando e erro'] } },
  { q: 'Lista de clientes sem registros', who: 'desenvolvimento', kind: 'criar', expect: { pages: ['Vazio, carregando e erro'] }, ok: { components: ['TableV2', 'ListItem'], pages: ['Tabelas e filtros'] } },
  // Agir sobre vários registros.
  { q: 'Apagar todas as notas marcadas na tabela', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TableV2', 'Dialog'], pages: ['Ações destrutivas'] }, ok: { components: ['Checkbox', 'Menu'], pages: ['Tabelas e filtros'] } },
  // Desfazer a operação inteira, ou parte dela, pede confirmação.
  { q: 'Cancelar a compra inteira no self checkout', who: 'produto', kind: 'criar', expect: { components: ['Dialog'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Anular o cupom fiscal', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Dialog'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Esvaziar o carrinho', who: 'produto', kind: 'criar', expect: { components: ['Dialog'] }, ok: { pages: ['Ações destrutivas'] } },
  { q: 'Botão de cancelar no formulário', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Button'] }, ok: { components: ['TextField'], pages: ['Formulários'] } },
  // Digitar numa tela sem teclado.
  { q: 'Digitar o peso do produto na tela touch', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VirtualKeyboard', 'TextField'] }, ok: { pages: ['Toque e densidade'] } },
  { q: 'Informar o CPF no totem', who: 'produto', kind: 'criar', expect: { components: ['VirtualKeyboard', 'TextField'] }, ok: { pages: ['Toque e densidade'] } },
  { q: 'Campo de valor no terminal de autoatendimento', who: 'desenvolvimento', kind: 'criar', expect: { components: ['VirtualKeyboard', 'TextField'] }, ok: { pages: ['Toque e densidade'] } },
  { q: 'Informar a quantidade no totem', who: 'produto', kind: 'criar', expect: { components: ['Quantity'] } },
  // Escolher vários: o que se soma ao item, ou uma lista no plural.
  { q: 'Escolher adicionais do lanche: bacon, queijo, ovo', who: 'produto', kind: 'criar', expect: { components: ['Checkbox'] } },
  { q: 'Marcar os ingredientes que o cliente quer tirar', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Checkbox'] } },
  { q: 'Escolher os extras: borda, catupiry ou cheddar', who: 'produto', kind: 'criar', expect: { components: ['Checkbox'] } },
  { q: 'Selecionar os sabores: morango, uva e limão', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Checkbox'] }, ok: { components: ['Select'] } },
  { q: 'Escolher o tamanho do lanche: pequeno, médio ou grande', who: 'produto', kind: 'criar', expect: { components: ['Radio'] }, ok: { components: ['ToggleButton'], pages: ['Espaçamento e tamanho'] } },
  // O leitor, chamado de scanner ou de pistola; o de documento é um envio de arquivo.
  { q: 'Cliente precisa passar o produto no scanner', who: 'produto', kind: 'criar', expect: { gaps: ['leitor de código de barras'] } },
  { q: 'Escanear os itens da compra', who: 'desenvolvimento', kind: 'criar', expect: { gaps: ['leitor de código de barras'] } },
  { q: 'Ler o código do produto com a pistola', who: 'produto', kind: 'criar', expect: { gaps: ['leitor de código de barras'] } },
  { q: 'Escanear um documento', who: 'desenvolvimento', kind: 'criar', expect: { components: ['FileUpload'] } },
  // O aviso de algo que acabou de dar certo.
  { q: 'Mensagem rápida de item adicionado', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Toast'] }, ok: { pages: ['Mensagens e notificações'] } },
  { q: 'Avisar que o produto entrou no carrinho', who: 'produto', kind: 'criar', expect: { components: ['Toast'] }, ok: { pages: ['Mensagens e notificações'] } },
  { q: 'Avisar que o item foi removido', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Toast'] }, ok: { pages: ['Mensagens e notificações'] } },
  { q: 'Aviso de estoque baixo', who: 'produto', kind: 'criar', expect: { components: ['Callout'] }, ok: { pages: ['Mensagens e notificações'] } },
  // "Cartão" sozinho é o Card; o de pagamento, não.
  { q: 'Cartão de produto', who: 'desenvolvimento', kind: 'criar', expect: { components: ['Card'] } },
  { q: 'Card com os pagamentos do dia', who: 'produto', kind: 'criar', expect: { components: ['Card'] } },
  { q: 'Cadastro do cartão de crédito', who: 'desenvolvimento', kind: 'criar', expect: { components: ['TextField', 'Button'], pages: ['Formulários'] } },

  /* ---------- Existe? ---------- */
  { q: 'Tem componente de carrossel?', who: 'design', kind: 'existe', expect: { gaps: ['carrossel'] } },
  { q: 'Existe acordeão no Giro?', who: 'design', kind: 'existe', expect: { gaps: ['acordeão'] } },
  { q: 'Tem select com busca?', who: 'design', kind: 'existe', expect: { components: ['Select'], props: ['Select.search'] } },
  { q: 'Tem tabela com paginação?', who: 'produto', kind: 'existe', expect: { components: ['TableV2'], props: ['TableV2.footer'] } },
  { q: 'Existe breadcrumb?', who: 'design', kind: 'existe', expect: { gaps: ['trilha de navegação'], pages: ['Navegação'] } },
  { q: 'Tem botão para alternar entre lista e grade?', who: 'design', kind: 'existe', expect: { components: ['ToggleButton'] } },
  { q: 'Tem um balão para mostrar detalhes ao clicar?', who: 'design', kind: 'existe', expect: { components: ['Popover'] }, ok: { components: ['Tooltip'] } },

  /* ---------- Qual token? ---------- */
  { q: 'Qual a cor do texto de erro?', who: 'design', kind: 'token', expect: { tokens: ['--color-text-alert'] } },
  { q: 'Cor de fundo da página', who: 'design', kind: 'token', expect: { tokens: ['--color-background-default'] } },
  { q: 'Sombra de um modal', who: 'design', kind: 'token', expect: { tokens: ['--shadow-dialog'] } },
  { q: 'Sombra de um dropdown', who: 'design', kind: 'token', expect: { tokens: ['--shadow-overlay'] } },
  { q: 'Cor do anel de foco', who: 'desenvolvimento', kind: 'token', expect: { tokens: ['--color-focus-ring-default'] } },
  { q: 'Cor do texto secundário', who: 'design', kind: 'token', expect: { tokens: ['--color-text-secondary'] } },
  { q: 'Raio de borda totalmente redondo', who: 'design', kind: 'token', expect: { tokens: ['--radius-full'] }, ok: { tokens: ['--radius-round'] } },
  { q: 'Cor do fundo de escurecimento atrás do modal', who: 'desenvolvimento', kind: 'token', expect: { tokens: ['--color-scrim'] }, ok: { tokens: ['--opacity-scrim'] } },
  // "Interativo" e "interno" têm o mesmo radical: um não pode apagar o outro.
  { q: 'Cor interativa primária', who: 'design', kind: 'token', expect: { tokens: ['--color-interactive-primary-default'] } },
  // A cor de um componente está no contrato dele, não num token geral.
  { q: 'Qual a cor de fundo do botão?', who: 'design', kind: 'token', expect: { components: ['Button'] }, ok: { pages: ['Cores', 'Formulários'] } },

  /* ---------- Como uso? ---------- */
  { q: 'Como mostro o erro num TextField?', who: 'desenvolvimento', kind: 'como', expect: { components: ['TextField'], props: ['TextField.errorMessage'] }, ok: { props: ['TextField.error'] } },
  { q: 'Como deixo o botão carregando?', who: 'desenvolvimento', kind: 'como', expect: { components: ['Button'], props: ['Button.loading'] } },
  { q: 'Como abro o Dialog?', who: 'desenvolvimento', kind: 'como', expect: { components: ['Dialog'], props: ['Dialog.show'] } },
  { q: 'Como fecho o Modal clicando fora?', who: 'desenvolvimento', kind: 'como', expect: { components: ['Modal'], props: ['Modal.closeOnOverlayClick'] } },

  /* ---------- Em qual plataforma? ---------- */
  { q: 'O Calendar existe no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Calendar'], answers: [flutter('Calendar')] } },
  { q: 'Tem Button no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Button'], answers: [flutter('Button')] } },
  // Uma pergunta por situação do components.json: giro, theme, material e missing.
  { q: 'Tem Select no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Select'], answers: [flutter('Select')] } },
  { q: 'Posso usar o Menu no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Menu'], answers: [flutter('Menu')] } },
  { q: 'Checkbox no Flutter', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Checkbox'], answers: [flutter('Checkbox')] } },
  { q: 'Como mostro um Toast no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Toast'], answers: [flutter('Toast')] } },
  { q: 'Dá para usar Avatar no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Avatar'], answers: [flutter('Avatar')] } },
  { q: 'Existe Quantity no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Quantity'], answers: [flutter('Quantity')] } },
  // Os que só existem no Flutter: lá existem; no React, a pergunta das abas continua lacuna.
  { q: 'Tem Slider no Flutter?', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['Slider'], answers: [flutter('Slider')] } },
  { q: 'Abas para dados e histórico do cliente no app Flutter', who: 'desenvolvimento', kind: 'plataforma', expect: { components: ['TabBar'] }, ok: { pages: ['Navegação'] } },
  // Uma tarefa em Flutter traz a situação de cada componente que ela usa.
  {
    q: 'Tela de login em Flutter com e-mail e senha',
    who: 'desenvolvimento',
    kind: 'plataforma',
    expect: { components: ['TextField', 'Button'], pages: ['Formulários'], answers: [flutter('TextField'), flutter('Button')] },
  },
  { q: 'Cor do texto de erro no Flutter', who: 'desenvolvimento', kind: 'plataforma', expect: { tokens: ['--color-text-alert'] } },

  /* ---------- O que mudou? ---------- */
  { q: 'O que mudou na última versão?', who: 'desenvolvimento', kind: 'versao', expect: { answers: ['changelog'] } },
  { q: 'Quais as novidades do Giro?', who: 'produto', kind: 'versao', expect: { answers: ['changelog'] } },

  /* ---------- Por onde começo? ---------- */
  { q: 'Por onde começo a usar o Giro?', who: 'chegando', kind: 'comecar', expect: { pages: ['Comece aqui'] } },
  { q: 'Como instalar o Giro no Flutter?', who: 'chegando', kind: 'comecar', expect: { pages: ['Comece aqui'] } },
  { q: 'Quais são os princípios do Giro?', who: 'chegando', kind: 'comecar', expect: { pages: ['Princípios'] } },
  { q: 'Como usar o Giro com o Copilot?', who: 'chegando', kind: 'comecar', expect: { pages: ['Fixe o Giro na sua IA'] }, ok: { pages: ['Giro e IA'] } },
];
