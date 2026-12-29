// GERADO por scripts/generate-docs.mjs. Não edite: mude a fonte e rode `pnpm --filter widgetbook-flutter generate-docs`.
// Fontes: packages/flutter/components.json, o README de cada componente (seção "Uso"),
// apps/hub/src/data/components.json, packages/flutter/pubspec.yaml e packages/mcp/src/data/guidelines.ts.

/// Versão do flutter_giro.
const giroVersion = '0.5.0';

/// Endereço do Hub publicado. Só vale com o Widgetbook rodando fora do Hub (`flutter run`).
const giroHub = 'https://giro.zanthusonline.com.br';

/// O que a story "Uso" mostra de um componente.
class GiroDoc {
  const GiroDoc({required this.widget, required this.summary, required this.example});

  /// Widget que o app usa.
  final String widget;

  /// Para que serve, igual ao card do Hub.
  final String summary;

  /// Código da seção "Uso" do README.
  final String example;
}

/// Componentes do Giro no Flutter, pelo nome do catálogo.
const giroDocs = <String, GiroDoc>{
  'AppBar': GiroDoc(
    widget: 'AppBar',
    summary: 'Barra do topo com o título, o voltar e as ações da página.',
    example: r'''
Scaffold(
  appBar: AppBar(
    title: const Text('Pedidos'),
    actions: [
      GiroButton.bar(
        text: 'Buscar',
        icon: const Icon(FluentIcons.search_24_regular),
        onPressed: buscar,
      ),
    ],
  ),
  body: listaDePedidos,
)''',
  ),
  'Autocomplete': GiroDoc(
    widget: 'GiroAutocomplete',
    summary: 'Campo de texto que sugere opções enquanto se digita.',
    example: r'''
GiroAutocomplete<String>(
  label: 'Cidade',
  hintText: 'Digite para buscar',
  optionsBuilder: (value) {
    final busca = value.text.trim().toLowerCase();
    if (busca.isEmpty) return const [];
    return cidades.where((cidade) => cidade.toLowerCase().contains(busca));
  },
  onSelected: (cidade) => setState(() => escolhida = cidade),
)''',
  ),
  'Avatar': GiroDoc(
    widget: 'GiroAvatar',
    summary: 'Representa uma pessoa ou entidade com foto, ícone ou iniciais.',
    example: r'''
const GiroAvatar(text: 'AM')

GiroAvatar(image: NetworkImage(fotoUrl), text: 'AM', size: GiroSize.sm)

const GiroAvatar(icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil')''',
  ),
  'Badge': GiroDoc(
    widget: 'Badge',
    summary: 'Indicador sobre outro elemento para notificações, contagens ou estados.',
    example: r'''
// Contador sobre o ícone
Badge(
  label: const Text('5'),
  child: const Icon(FluentIcons.alert_24_regular),
)

// Ponto, sem número
const Badge(child: Icon(FluentIcons.mail_24_regular))

// Na cor da marca
Badge(
  label: const Text('2'),
  backgroundColor: GiroBadgeSpec.of(context).backgroundBrand,
  textColor: GiroBadgeSpec.of(context).colorBrand,
  child: const Icon(FluentIcons.filter_24_regular),
)''',
  ),
  'BottomSheet': GiroDoc(
    widget: 'GiroBottomSheet',
    summary: 'Folha que sobe da parte de baixo com uma lista, filtros ou um formulário curto.',
    example: r'''
final cancelar = await showGiroBottomSheet<bool>(
  context: context,
  builder: (context) => GiroBottomSheet(
    title: 'Cancelar pedido?',
    actions: [
      GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () => Navigator.pop(context, false)),
      GiroButton.filled(text: 'Cancelar', fullWidth: true, onPressed: () => Navigator.pop(context, true)),
    ],
    child: const Text('O cliente recebe um aviso por e-mail.'),
  ),
);''',
  ),
  'Button': GiroDoc(
    widget: 'GiroButton',
    summary: 'Aciona uma ação, uma navegação ou uma mudança de estado.',
    example: r'''
GiroButton.filled(
  text: 'Salvar',
  onPressed: salvar,
)

GiroButton.outlined(
  text: 'Adicionar item',
  icon: const Icon(FluentIcons.add_20_regular),
  onPressed: adicionar,
)''',
  ),
  'Callout': GiroDoc(
    widget: 'GiroCallout',
    summary: 'Bloco em destaque para dicas, avisos e informações importantes.',
    example: r'''
const GiroCallout(text: 'O pedido será enviado amanhã.')

GiroCallout(
  variant: GiroCalloutVariant.alert,
  icon: FluentIcons.warning_24_regular,
  title: 'Atenção',
  text: 'Confira os campos obrigatórios.',
  onDismiss: () => setState(() => _aviso = false),
)''',
  ),
  'Card': GiroDoc(
    widget: 'GiroCard',
    summary: 'Agrupa conteúdos relacionados numa superfície com borda.',
    example: r'''
GiroCard(
  child: Text('Pedido 1042'),
)

// Clicável
GiroCard(
  onTap: abrirPedido,
  child: Text('Pedido 1042'),
)''',
  ),
  'Checkbox': GiroDoc(
    widget: 'Checkbox',
    summary: 'Marca ou desmarca uma opção, sozinha ou em grupo.',
    example: r'''
bool _aceito = false;

Checkbox(
  value: _aceito,
  onChanged: (v) => setState(() => _aceito = v ?? false),
)

// Desabilitado
const Checkbox(value: true, onChanged: null)

// Indeterminado: tristate, com value null
Checkbox(
  tristate: true,
  value: _todos, // bool?
  onChanged: (v) => setState(() => _todos = v),
)''',
  ),
  'Chips': GiroDoc(
    widget: 'Chip',
    summary: 'Elementos compactos para atributos, categorias, status ou filtros.',
    example: r'''
const Chip(label: Text('Novo'))

InputChip(
  label: const Text('Filtro'),
  deleteIcon: const Icon(FluentIcons.dismiss_circle_16_regular),
  onDeleted: () {},
)''',
  ),
  'DatePicker': GiroDoc(
    widget: 'showDatePicker',
    summary: 'Campo de data que aceita digitação ou escolha no calendário.',
    example: r'''
final data = await showDatePicker(
  context: context,
  firstDate: DateTime(2020),
  lastDate: DateTime(2030),
);''',
  ),
  'Dialog': GiroDoc(
    widget: 'GiroDialog',
    summary: 'Janela que pede uma decisão ou confirmação antes de seguir.',
    example: r'''
showGiroDialog(
  context: context,
  title: 'Excluir item?',
  bodyContent: 'Esta ação não pode ser desfeita.',
  textPrimaryAction: 'Excluir',
  textSecondaryAction: 'Cancelar',
  onPrimaryAction: excluir,
);

// Com um campo no corpo
showGiroDialog<void>(
  context: context,
  title: 'Renomear lista',
  content: const GiroTextField(label: 'Nome'),
  textPrimaryAction: 'Salvar',
  textSecondaryAction: 'Cancelar',
  onPrimaryAction: salvar,
);''',
  ),
  'Divider': GiroDoc(
    widget: 'Divider',
    summary: 'Linha fina que separa grupos de conteúdo numa lista, num menu ou num painel.',
    example: r'''
Column(
  children: [
    const ListTile(title: Text('Pedidos')),
    const ListTile(title: Text('Produtos')),
    const Divider(),
    const ListTile(title: Text('Ajustes')),
  ],
)''',
  ),
  'Drawer': GiroDoc(
    widget: 'GiroDrawer',
    summary: 'Painel lateral para conteúdo secundário, formulários ou filtros.',
    example: r'''
Scaffold(
  endDrawer: GiroDrawer(
    title: 'Filtros',
    footer: Padding(
      padding: const EdgeInsets.all(GiroDrawerSpec.padding),
      child: GiroButton.filled(text: 'Aplicar', onPressed: aplicar, fullWidth: true),
    ),
    child: const Text('Escolha os filtros da lista.'),
  ),
  body: lista,
)

// Abrir, de dentro do Scaffold
Scaffold.of(context).openEndDrawer();''',
  ),
  'FileUpload': GiroDoc(
    widget: 'GiroFileUpload',
    summary: 'Área para enviar arquivos com clique ou arrastando.',
    example: r'''
GiroFileUpload(
  description: 'Toque para escolher as fotos',
  helperText: 'Até 5 fotos de 2 MB.',
  accept: const ['image/*'],
  multiple: true,
  maxFiles: 5,
  maxFileSize: 2 * 1024 * 1024,
  // Com o file_picker: withData traz os bytes para a miniatura.
  onPick: () async {
    final r = await FilePicker.platform.pickFiles(allowMultiple: true, withData: true);
    return [
      for (final f in r?.files ?? const <PlatformFile>[])
        GiroFile(name: f.name, size: f.size, bytes: f.bytes, path: f.path),
    ];
  },
  onChanged: (arquivos) => setState(() => _fotos = arquivos),
)''',
  ),
  'Filter': GiroDoc(
    widget: 'GiroFilter',
    summary: 'Botão que abre um painel de opções para filtrar listas e tabelas.',
    example: r'''
// Vários itens
GiroFilter(
  text: 'Categoria',
  items: const [
    GiroFilterItem(id: 'bebidas', text: 'Bebidas'),
    GiroFilterItem(id: 'mercearia', text: 'Mercearia'),
  ],
  selectedIds: _categorias,
  onApply: (ids) => setState(() => _categorias = ids),
)

// Um item
GiroFilter(
  text: 'Situação',
  type: GiroFilterType.single,
  items: situacoes,
  selectedIds: _situacao,
  onApply: (ids) => setState(() => _situacao = ids),
)

// Data
GiroFilter(
  text: 'Data',
  type: GiroFilterType.calendar,
  selectedDate: _data,
  onDateSelect: (d) => setState(() => _data = d),
  onClearDate: () => setState(() => _data = null),
)

// Vários filtros juntos
GiroFilter.combined(
  appliedCount: _total,
  onApply: aplicar,
  onClear: limpar,
  child: Column(children: [filtroDePreco, filtroDeEstoque]),
)''',
  ),
  'ListItem': GiroDoc(
    widget: 'ListTile',
    summary: 'Item de lista com texto, ícone ou checkbox.',
    example: r'''
ListTile(
  leading: const Icon(FluentIcons.box_24_regular),
  title: const Text('Pedido 1042'),
  subtitle: const Text('Entregue em 12/11'),
  onTap: abrirPedido,
)

// Desabilitado
const ListTile(title: Text('Pedido cancelado'), enabled: false)''',
  ),
  'Menu': GiroDoc(
    widget: 'GiroMenu',
    summary: 'Lista flutuante de ações ligada a um botão.',
    example: r'''
GiroMenu(
  title: 'Pedido 1234',
  items: [
    GiroMenuItem(label: 'Editar', icon: const Icon(FluentIcons.edit_16_regular), onPressed: editar),
    GiroMenuItem(label: 'Excluir', icon: const Icon(FluentIcons.delete_16_regular), onPressed: excluir),
  ],
  builder: (context, open) => GiroButton.outlined(text: 'Ações', onPressed: open),
)''',
  ),
  'NavigationBar': GiroDoc(
    widget: 'NavigationBar',
    summary: 'Barra de baixo com as seções principais do app, de três a cinco.',
    example: r'''
Scaffold(
  body: secoes[atual],
  bottomNavigationBar: NavigationBar(
    selectedIndex: atual,
    onDestinationSelected: (index) => setState(() => atual = index),
    destinations: const [
      NavigationDestination(
        icon: Icon(FluentIcons.home_24_regular),
        selectedIcon: Icon(FluentIcons.home_24_filled),
        label: 'Início',
      ),
      NavigationDestination(
        icon: Icon(FluentIcons.receipt_24_regular),
        selectedIcon: Icon(FluentIcons.receipt_24_filled),
        label: 'Pedidos',
      ),
      NavigationDestination(
        icon: Icon(FluentIcons.person_24_regular),
        selectedIcon: Icon(FluentIcons.person_24_filled),
        label: 'Conta',
      ),
    ],
  ),
)''',
  ),
  'NavigationDrawer': GiroDoc(
    widget: 'NavigationDrawer',
    summary: 'Gaveta lateral com todas as seções do app, para quando não cabem na barra de baixo.',
    example: r'''
Scaffold(
  appBar: AppBar(title: const Text('Pedidos')),
  drawer: NavigationDrawer(
    selectedIndex: atual,
    onDestinationSelected: (index) {
      setState(() => atual = index);
      Navigator.pop(context);
    },
    children: const [
      NavigationDrawerDestination(
        icon: Icon(FluentIcons.home_24_regular),
        selectedIcon: Icon(FluentIcons.home_24_filled),
        label: Text('Início'),
      ),
      NavigationDrawerDestination(
        icon: Icon(FluentIcons.receipt_24_regular),
        selectedIcon: Icon(FluentIcons.receipt_24_filled),
        label: Text('Pedidos'),
      ),
    ],
  ),
  body: secoes[atual],
)''',
  ),
  'NavigationRail': GiroDoc(
    widget: 'NavigationRail',
    summary: 'Coluna de navegação à esquerda, para janelas largas como tablet e desktop.',
    example: r'''
Scaffold(
  body: Row(
    children: [
      NavigationRail(
        selectedIndex: atual,
        onDestinationSelected: (index) => setState(() => atual = index),
        destinations: const [
          NavigationRailDestination(
            icon: Icon(FluentIcons.home_24_regular),
            selectedIcon: Icon(FluentIcons.home_24_filled),
            label: Text('Início'),
          ),
          NavigationRailDestination(
            icon: Icon(FluentIcons.receipt_24_regular),
            selectedIcon: Icon(FluentIcons.receipt_24_filled),
            label: Text('Pedidos'),
          ),
        ],
      ),
      const VerticalDivider(width: 1),
      Expanded(child: secoes[atual]),
    ],
  ),
)''',
  ),
  'Popover': GiroDoc(
    widget: 'GiroPopover',
    summary: 'Painel flutuante com conteúdo interativo, preso a um elemento.',
    example: r'''
GiroPopover(
  side: GiroPosition.bottom,
  content: const Padding(
    padding: EdgeInsets.all(GiroTokens.spaceInsetMd),
    child: Text('Entrega prevista para amanhã.'),
  ),
  builder: (context, popover) => GiroButton.outlined(
    text: 'Detalhes',
    onPressed: popover.toggle,
  ),
)

// Aberto pelo app, com o gatilho só como âncora
final popover = GiroPopoverController();

GiroPopover(
  controller: popover,
  asAnchor: true,
  content: dica,
  builder: (context, _) => campo,
)
// popover.open(); popover.close();''',
  ),
  'ProgressIndicator': GiroDoc(
    widget: 'LinearProgressIndicator',
    summary: 'Barra ou círculo que mostra que algo está carregando, com o andamento quando se sabe.',
    example: r'''
Column(
  children: [
    // Sem saber quanto falta: o indicador corre sem parar.
    const LinearProgressIndicator(semanticsLabel: 'Carregando pedidos'),
    // Com o andamento, de 0 a 1.
    LinearProgressIndicator(value: enviados / total, semanticsLabel: 'Enviando arquivos'),
    const CircularProgressIndicator(semanticsLabel: 'Carregando'),
  ],
)''',
  ),
  'Quantity': GiroDoc(
    widget: 'GiroQuantity',
    summary: 'Campo numérico com botões de mais e menos.',
    example: r'''
GiroQuantity(
  value: _quantidade,
  onChanged: (v) => setState(() => _quantidade = v),
)

// Peso, com casas decimais
GiroQuantity(
  value: _peso,
  decimal: true,
  step: 0.5,
  max: 50,
  onChanged: (v) => setState(() => _peso = v),
)''',
  ),
  'Radio': GiroDoc(
    widget: 'Radio',
    summary: 'Escolhe exatamente uma opção dentro de um grupo.',
    example: r'''
int? _escolhido = 0;

RadioGroup<int>(
  groupValue: _escolhido,
  onChanged: (v) => setState(() => _escolhido = v),
  child: const Column(
    children: [
      Radio<int>(value: 0),
      Radio<int>(value: 1),
      Radio<int>(value: 2),
    ],
  ),
)

// Desabilitado
const Radio<int>(value: 0, enabled: false)''',
  ),
  'Search': GiroDoc(
    widget: 'GiroSearch',
    summary: 'Campo de busca com botão para limpar.',
    example: r'''
GiroSearch(
  placeholder: 'Buscar pedido',
  onSearch: filtrar,
)

// Busca só no Enter
GiroSearch(
  placeholder: 'Buscar cliente',
  searchMode: GiroSearchMode.onEnter,
  onSearch: buscarCliente,
)''',
  ),
  'Select': GiroDoc(
    widget: 'GiroSelect',
    summary: 'Campo que abre uma lista de opções, com busca e grupos.',
    example: r'''
GiroSelect<String>(
  label: 'Estado',
  hintText: 'Escolha um estado',
  items: const [
    GiroSelectItem(value: 'sp', label: 'São Paulo'),
    GiroSelectItem(value: 'rj', label: 'Rio de Janeiro'),
    GiroSelectItem(value: 'mg', label: 'Minas Gerais'),
  ],
  onSelected: (valores) => setState(() => _estado = valores.firstOrNull),
)''',
  ),
  'Slider': GiroDoc(
    widget: 'Slider',
    summary: 'Trilha para escolher um valor ou uma faixa arrastando, num intervalo conhecido.',
    example: r'''
Column(
  children: [
    Slider(
      value: desconto,
      max: 50,
      divisions: 10,
      label: '${desconto.round()}%',
      semanticFormatterCallback: (value) => '${value.round()} por cento',
      onChanged: (value) => setState(() => desconto = value),
    ),
    RangeSlider(
      values: faixa,
      max: 500,
      divisions: 50,
      labels: RangeLabels('R\$ ${faixa.start.round()}', 'R\$ ${faixa.end.round()}'),
      onChanged: (value) => setState(() => faixa = value),
    ),
  ],
)''',
  ),
  'Switch': GiroDoc(
    widget: 'Switch',
    summary: 'Liga ou desliga uma opção, com efeito imediato.',
    example: r'''
bool _ligado = false;

Switch(
  value: _ligado,
  onChanged: (v) => setState(() => _ligado = v),
)

// Desabilitado
const Switch(value: true, onChanged: null)''',
  ),
  'TabBar': GiroDoc(
    widget: 'TabBar',
    summary: 'Abas que dividem uma página em partes do mesmo assunto.',
    example: r'''
DefaultTabController(
  length: 3,
  child: Scaffold(
    appBar: AppBar(
      title: const Text('Relatórios'),
      bottom: const TabBar(
        tabs: [Tab(text: 'Dia'), Tab(text: 'Semana'), Tab(text: 'Mês')],
      ),
    ),
    body: const TabBarView(children: [RelatorioDia(), RelatorioSemana(), RelatorioMes()]),
  ),
)''',
  ),
  'Table': GiroDoc(
    widget: 'DataTable',
    summary: 'Tabela de dados com ordenação e seleção de linhas.',
    example: r'''
ClipRRect(
  borderRadius: BorderRadius.circular(GiroTableSpec.radius),
  child: DataTable(
    columns: const [
      DataColumn(label: Text('Produto')),
      DataColumn(label: Text('Estoque'), numeric: true),
    ],
    rows: [
      for (final p in produtos)
        DataRow(cells: [DataCell(Text(p.nome)), DataCell(Text('${p.estoque}'))]),
    ],
  ),
)''',
  ),
  'TextArea': GiroDoc(
    widget: 'GiroTextArea',
    summary: 'Campo de texto com várias linhas, para textos longos.',
    example: r'''
GiroTextArea(
  label: 'Observações',
  hintText: 'Escreva aqui',
  helperText: 'Aparece no pedido.',
  maxLength: 200,
  showCounter: true,
  onChanged: (texto) => setState(() => _obs = texto),
)''',
  ),
  'TextField': GiroDoc(
    widget: 'GiroTextField',
    summary: 'Campo de texto de uma linha, com validação e ícones.',
    example: r'''
GiroTextField(
  label: 'E-mail',
  hintText: 'exemplo@giro.com',
  helperText: 'Usado para entrar.',
  required: true,
  onChanged: (value) => print(value),
)''',
  ),
  'TimePicker': GiroDoc(
    widget: 'showTimePicker',
    summary: 'Seletor de hora num diálogo, com relógio ou digitação.',
    example: r'''
final hora = await showTimePicker(
  context: context,
  helpText: 'Horário de entrega',
  initialTime: TimeOfDay.now(),
  switchToInputEntryModeIcon: const Icon(FluentIcons.keyboard_24_regular),
  switchToTimerEntryModeIcon: const Icon(FluentIcons.clock_24_regular),
);
if (hora != null) agendar(hora);''',
  ),
  'Toast': GiroDoc(
    widget: 'GiroToast',
    summary: 'Mensagem curta e temporária sobre o resultado de uma ação.',
    example: r'''
ScaffoldMessenger.of(context).showSnackBar(
  GiroToast(title: 'Pedido salvo', type: GiroToastType.success),
);

// Fica até a pessoa fechar
ScaffoldMessenger.of(context).showSnackBar(
  GiroToast(title: 'Sem conexão', type: GiroToastType.alert, automaticClose: false),
);''',
  ),
  'ToggleButton': GiroDoc(
    widget: 'SegmentedButton',
    summary: 'Botão que alterna entre ligado e desligado, sozinho ou em grupo.',
    example: r'''
SegmentedButton<String>(
  segments: const [
    ButtonSegment(value: 'lista', label: Text('Lista'), icon: Icon(FluentIcons.list_16_regular)),
    ButtonSegment(value: 'grade', label: Text('Grade'), icon: Icon(FluentIcons.grid_16_regular)),
  ],
  selected: {_modo},
  showSelectedIcon: false,
  onSelectionChanged: (s) => setState(() => _modo = s.first),
)

// Vários ligados ao mesmo tempo
SegmentedButton<String>(
  segments: const [
    ButtonSegment(value: 'pix', label: Text('Pix')),
    ButtonSegment(value: 'cartao', label: Text('Cartão')),
  ],
  selected: _formas,
  multiSelectionEnabled: true,
  emptySelectionAllowed: true,
  showSelectedIcon: false,
  onSelectionChanged: (s) => setState(() => _formas = s),
)''',
  ),
  'Tooltip': GiroDoc(
    widget: 'Tooltip',
    summary: 'Texto de apoio que aparece ao passar o mouse ou focar um elemento.',
    example: r'''
Tooltip(
  message: 'Excluir pedido',
  child: GiroButton(
    text: 'Excluir pedido',
    icon: const Icon(FluentIcons.delete_20_regular),
    iconOnly: true,
    variant: GiroButtonVariant.text,
    onPressed: excluir,
  ),
)''',
  ),
  'VerificationCode': GiroDoc(
    widget: 'GiroVerificationCode',
    summary: 'Campo para códigos de uso único, com uma casa por caractere.',
    example: r'''
GiroVerificationCode(
  onCompleted: (codigo) => verificar(codigo),
)

// Quatro letras e números, com erro
GiroVerificationCode(
  length: 4,
  validationType: GiroVerificationCodeType.alphanumeric,
  errorText: 'Código inválido',
  onChanged: (codigo) => setState(() => _codigo = codigo),
)''',
  ),
};
