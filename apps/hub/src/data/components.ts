/**
 * Catálogo de componentes (fonte única da página /componentes e do llms.txt).
 *
 * O nome é o oficial: igual no Figma e no React. No Flutter, o componente do Giro leva o
 * prefixo `Giro` (`GiroButton`).
 *
 * Situação no Flutter: `giro` (componente próprio) e `theme` (Material com o tema do Giro)
 * contam como disponível; `material` (Material sem o visual do Giro) e `missing` não.
 */
export type FlutterStatus = 'giro' | 'theme' | 'material' | 'missing';

export interface CatalogEntry {
  /** Nome oficial (Figma e React). */
  name: string;
  /** Uma frase sobre para que serve, para o card. */
  summary: string;
  /** Título da story no Storybook, sem `Components/`. */
  storybook: string;
  flutter: {
    status: FlutterStatus;
    /** Widget que o produto usa hoje. */
    widget?: string;
    /** Caminho do caso de uso no Widgetbook. */
    widgetbook?: string;
  };
}

const WB = 'material-3-components';

export const CATALOG: CatalogEntry[] = [
  { name: 'Avatar', summary: 'Representa uma pessoa ou entidade com foto, ícone ou iniciais.', storybook: 'Avatar', flutter: { status: 'material', widget: 'CircleAvatar', widgetbook: `${WB}/data-display/avatars/with-initials` } },
  { name: 'Badge', summary: 'Indicador sobre outro elemento para notificações, contagens ou estados.', storybook: 'Badge', flutter: { status: 'material', widget: 'Badge', widgetbook: `${WB}/data-display/badges/with-label` } },
  { name: 'Button', summary: 'Aciona uma ação, uma navegação ou uma mudança de estado.', storybook: 'Button', flutter: { status: 'giro', widget: 'GiroButton', widgetbook: `${WB}/actions/buttons/button` } },
  { name: 'Calendar', summary: 'Mostra os dias do mês para escolher uma data ou um intervalo.', storybook: 'Calendar', flutter: { status: 'missing' } },
  { name: 'Callout', summary: 'Bloco em destaque para dicas, avisos e informações importantes.', storybook: 'Callout', flutter: { status: 'missing' } },
  { name: 'Card', summary: 'Agrupa conteúdos relacionados numa superfície com borda.', storybook: 'Card', flutter: { status: 'material', widget: 'Card', widgetbook: `${WB}/containment/cards/card` } },
  { name: 'Checkbox', summary: 'Marca ou desmarca uma opção, sozinha ou em grupo.', storybook: 'Checkbox', flutter: { status: 'theme', widget: 'Checkbox', widgetbook: `${WB}/selection/checkbox/default` } },
  { name: 'Chips', summary: 'Elementos compactos para atributos, categorias, status ou filtros.', storybook: 'Chips', flutter: { status: 'theme', widget: 'Chip', widgetbook: `${WB}/selection/chips/default` } },
  { name: 'Container', summary: 'Envolve o conteúdo principal da página, com margens responsivas.', storybook: 'Container', flutter: { status: 'missing' } },
  { name: 'DatePicker', summary: 'Campo de data que aceita digitação ou escolha no calendário.', storybook: 'Date Picker', flutter: { status: 'material', widget: 'showDatePicker', widgetbook: `${WB}/selection/date-picker/date-picker` } },
  { name: 'Dialog', summary: 'Janela que pede uma decisão ou confirmação antes de seguir.', storybook: 'Dialog', flutter: { status: 'giro', widget: 'GiroDialog', widgetbook: `${WB}/communication/dialogs/default` } },
  { name: 'Drawer', summary: 'Painel lateral para conteúdo secundário, formulários ou filtros.', storybook: 'Drawer', flutter: { status: 'material', widget: 'Drawer', widgetbook: `${WB}/containment/drawer/drawer` } },
  { name: 'FileUpload', summary: 'Área para enviar arquivos com clique ou arrastando.', storybook: 'FileUpload', flutter: { status: 'missing' } },
  { name: 'Filter', summary: 'Botão que abre um painel de opções para filtrar listas e tabelas.', storybook: 'Filter', flutter: { status: 'missing' } },
  { name: 'ListItem', summary: 'Item de lista com texto, ícone ou checkbox.', storybook: 'ListItem', flutter: { status: 'material', widget: 'ListTile', widgetbook: `${WB}/data-display/listtile/basic` } },
  { name: 'Menu', summary: 'Lista flutuante de ações ligada a um botão.', storybook: 'Menu', flutter: { status: 'material', widget: 'MenuAnchor', widgetbook: `${WB}/selection/menu/menuanchor` } },
  { name: 'Modal', summary: 'Janela sobre a página para conteúdo livre, como formulários.', storybook: 'Modal', flutter: { status: 'missing' } },
  { name: 'Popover', summary: 'Painel flutuante com conteúdo interativo, preso a um elemento.', storybook: 'Popover', flutter: { status: 'missing' } },
  { name: 'Quantity', summary: 'Campo numérico com botões de mais e menos.', storybook: 'Quantity', flutter: { status: 'missing' } },
  { name: 'Radio', summary: 'Escolhe exatamente uma opção dentro de um grupo.', storybook: 'Radio', flutter: { status: 'theme', widget: 'Radio', widgetbook: `${WB}/selection/radio/default` } },
  { name: 'Search', summary: 'Campo de busca com botão para limpar.', storybook: 'Search', flutter: { status: 'material', widget: 'SearchBar' } },
  { name: 'Select', summary: 'Campo que abre uma lista de opções, com busca e grupos.', storybook: 'Select', flutter: { status: 'giro', widget: 'GiroSelect', widgetbook: `${WB}/input/select/default` } },
  { name: 'Switch', summary: 'Liga ou desliga uma opção, com efeito imediato.', storybook: 'Switch', flutter: { status: 'theme', widget: 'Switch', widgetbook: `${WB}/selection/switch/default` } },
  { name: 'Table', summary: 'Tabela de dados com ordenação e seleção de linhas.', storybook: 'TableV2', flutter: { status: 'material', widget: 'DataTable' } },
  { name: 'TextArea', summary: 'Campo de texto com várias linhas, para textos longos.', storybook: 'TextArea', flutter: { status: 'missing' } },
  { name: 'TextField', summary: 'Campo de texto de uma linha, com validação e ícones.', storybook: 'TextField', flutter: { status: 'giro', widget: 'GiroTextField', widgetbook: `${WB}/input/textfield/default` } },
  { name: 'Toast', summary: 'Mensagem curta e temporária sobre o resultado de uma ação.', storybook: 'Toast', flutter: { status: 'material', widget: 'SnackBar', widgetbook: `${WB}/communication/snackbar/basic` } },
  { name: 'ToggleButton', summary: 'Botão que alterna entre ligado e desligado, sozinho ou em grupo.', storybook: 'ToggleButton', flutter: { status: 'material', widget: 'SegmentedButton' } },
  { name: 'Tooltip', summary: 'Texto de apoio que aparece ao passar o mouse ou focar um elemento.', storybook: 'Tooltip', flutter: { status: 'material', widget: 'Tooltip', widgetbook: `${WB}/data-display/tooltips/basic` } },
  { name: 'VerificationCode', summary: 'Campo para códigos de uso único, com uma casa por caractere.', storybook: 'VerificationCode', flutter: { status: 'missing' } },
  { name: 'VirtualKeyboard', summary: 'Teclado na tela para totens, terminais e caixas.', storybook: 'VirtualKeyboard', flutter: { status: 'missing' } },
];

/** Widgets do Material que só existem no Flutter e ainda não têm versão do Giro. */
export const FLUTTER_ONLY = [
  'AppBar',
  'BottomSheet',
  'FloatingActionButton',
  'NavigationBar',
  'NavigationRail',
  'Tabs',
  'Slider',
  'ProgressIndicator',
  'Stepper',
  'TimePicker',
];
