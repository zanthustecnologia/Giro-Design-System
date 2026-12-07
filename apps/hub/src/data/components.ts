/**
 * Catálogo de componentes (fonte única da página /componentes e do llms.txt).
 *
 * O nome é o oficial: igual no Figma e no React. No Flutter, o componente do Giro leva o
 * prefixo `Giro` (`GiroButton`). Um componente só do Flutter (`flutterOnly` no components.json) não
 * tem Storybook.
 *
 * A situação no Flutter vem de `packages/flutter/components.json`, ao lado do código (um teste do
 * pacote confere o arquivo). `giro` (componente próprio) e `theme` (Material com o tema do Giro)
 * contam como disponível; `material` (Material sem o visual do Giro) e `missing` não.
 */
import flutterData from '../../../../packages/flutter/components.json';

export type FlutterStatus = 'giro' | 'theme' | 'material' | 'missing';

export interface CatalogEntry {
  /** Nome oficial (Figma e React). */
  name: string;
  /** Uma frase sobre para que serve, para o card. */
  summary: string;
  /** Título da story no Storybook, sem `Components/`. Não há no componente só do Flutter. */
  storybook?: string;
  flutter: {
    status: FlutterStatus;
    /** Widget que o produto usa hoje. */
    widget?: string;
    /** Caminho do caso de uso no Widgetbook. */
    widgetbook?: string;
    /** Componente do Giro que só existe no Flutter. */
    flutterOnly?: boolean;
  };
}

const ENTRIES: Omit<CatalogEntry, 'flutter'>[] = [
  { name: 'AppBar', summary: 'Barra do topo com o título, o voltar e as ações da página.' },
  { name: 'Autocomplete', summary: 'Campo de texto que sugere opções enquanto se digita.' },
  { name: 'Avatar', summary: 'Representa uma pessoa ou entidade com foto, ícone ou iniciais.', storybook: 'Avatar' },
  { name: 'Badge', summary: 'Indicador sobre outro elemento para notificações, contagens ou estados.', storybook: 'Badge' },
  { name: 'BottomSheet', summary: 'Folha que sobe da parte de baixo com uma lista, filtros ou um formulário curto.' },
  { name: 'Button', summary: 'Aciona uma ação, uma navegação ou uma mudança de estado.', storybook: 'Button' },
  { name: 'Calendar', summary: 'Mostra os dias do mês para escolher uma data ou um intervalo.', storybook: 'Calendar' },
  { name: 'Callout', summary: 'Bloco em destaque para dicas, avisos e informações importantes.', storybook: 'Callout' },
  { name: 'Card', summary: 'Agrupa conteúdos relacionados numa superfície com borda.', storybook: 'Card' },
  { name: 'Checkbox', summary: 'Marca ou desmarca uma opção, sozinha ou em grupo.', storybook: 'Checkbox' },
  { name: 'Chips', summary: 'Elementos compactos para atributos, categorias, status ou filtros.', storybook: 'Chips' },
  { name: 'Container', summary: 'Envolve o conteúdo principal da página, com margens responsivas.', storybook: 'Container' },
  { name: 'DatePicker', summary: 'Campo de data que aceita digitação ou escolha no calendário.', storybook: 'Date Picker' },
  { name: 'Dialog', summary: 'Janela que pede uma decisão ou confirmação antes de seguir.', storybook: 'Dialog' },
  { name: 'Divider', summary: 'Linha fina que separa grupos de conteúdo numa lista, num menu ou num painel.' },
  { name: 'Drawer', summary: 'Painel lateral para conteúdo secundário, formulários ou filtros.', storybook: 'Drawer' },
  { name: 'FileUpload', summary: 'Área para enviar arquivos com clique ou arrastando.', storybook: 'FileUpload' },
  { name: 'Filter', summary: 'Botão que abre um painel de opções para filtrar listas e tabelas.', storybook: 'Filter' },
  { name: 'ListItem', summary: 'Item de lista com texto, ícone ou checkbox.', storybook: 'ListItem' },
  { name: 'Menu', summary: 'Lista flutuante de ações ligada a um botão.', storybook: 'Menu' },
  { name: 'Modal', summary: 'Janela sobre a página para conteúdo livre, como formulários.', storybook: 'Modal' },
  { name: 'NavigationBar', summary: 'Barra de baixo com as seções principais do app, de três a cinco.' },
  { name: 'NavigationDrawer', summary: 'Gaveta lateral com todas as seções do app, para quando não cabem na barra de baixo.' },
  { name: 'NavigationRail', summary: 'Coluna de navegação à esquerda, para janelas largas como tablet e desktop.' },
  { name: 'Popover', summary: 'Painel flutuante com conteúdo interativo, preso a um elemento.', storybook: 'Popover' },
  { name: 'ProgressIndicator', summary: 'Barra ou círculo que mostra que algo está carregando, com o andamento quando se sabe.' },
  { name: 'Quantity', summary: 'Campo numérico com botões de mais e menos.', storybook: 'Quantity' },
  { name: 'Radio', summary: 'Escolhe exatamente uma opção dentro de um grupo.', storybook: 'Radio' },
  { name: 'Search', summary: 'Campo de busca com botão para limpar.', storybook: 'Search' },
  { name: 'Select', summary: 'Campo que abre uma lista de opções, com busca e grupos.', storybook: 'Select' },
  { name: 'Slider', summary: 'Trilha para escolher um valor ou uma faixa arrastando, num intervalo conhecido.' },
  { name: 'Switch', summary: 'Liga ou desliga uma opção, com efeito imediato.', storybook: 'Switch' },
  { name: 'TabBar', summary: 'Abas que dividem uma página em partes do mesmo assunto.' },
  { name: 'Table', summary: 'Tabela de dados com ordenação e seleção de linhas.', storybook: 'TableV2' },
  { name: 'TextArea', summary: 'Campo de texto com várias linhas, para textos longos.', storybook: 'TextArea' },
  { name: 'TextField', summary: 'Campo de texto de uma linha, com validação e ícones.', storybook: 'TextField' },
  { name: 'TimePicker', summary: 'Seletor de hora num diálogo, com relógio ou digitação.' },
  { name: 'Toast', summary: 'Mensagem curta e temporária sobre o resultado de uma ação.', storybook: 'Toast' },
  { name: 'ToggleButton', summary: 'Botão que alterna entre ligado e desligado, sozinho ou em grupo.', storybook: 'ToggleButton' },
  { name: 'Tooltip', summary: 'Texto de apoio que aparece ao passar o mouse ou focar um elemento.', storybook: 'Tooltip' },
  { name: 'VerificationCode', summary: 'Campo para códigos de uso único, com uma casa por caractere.', storybook: 'VerificationCode' },
  { name: 'VirtualKeyboard', summary: 'Teclado virtual para totens, terminais e caixas.', storybook: 'VirtualKeyboard' },
];

const flutter = flutterData.components as Record<string, CatalogEntry['flutter']>;

// Os dois lados têm os mesmos componentes: um nome a mais ou a menos quebra o build.
const missing = ENTRIES.filter((entry) => !flutter[entry.name]).map((entry) => entry.name);
const extra = Object.keys(flutter).filter((name) => !ENTRIES.some((entry) => entry.name === name));
if (missing.length || extra.length) {
  throw new Error(
    `packages/flutter/components.json fora do catálogo. Faltam: ${missing.join(', ') || 'nenhum'}. Sobram: ${extra.join(', ') || 'nenhum'}.`,
  );
}

// Só o componente só do Flutter fica sem Storybook.
const storybookMismatch = ENTRIES.filter((entry) => !entry.storybook !== Boolean(flutter[entry.name].flutterOnly));
if (storybookMismatch.length) {
  throw new Error(
    `Storybook e flutterOnly não batem em: ${storybookMismatch.map((entry) => entry.name).join(', ')}. Só o componente só do Flutter fica sem storybook.`,
  );
}

export const CATALOG: CatalogEntry[] = ENTRIES.map((entry) => ({ ...entry, flutter: flutter[entry.name] }));

/** Widgets do Material que só existem no Flutter e o Giro ainda vai integrar. */
export const FLUTTER_ONLY: string[] = flutterData.flutterOnly;
