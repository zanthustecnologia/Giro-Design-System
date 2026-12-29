import 'package:fluentui_system_icons/fluentui_system_icons.dart';
import 'package:flutter_giro/flutter_giro.dart';

/// Components in the list, in order (the Playground's jump menu uses these names).
const sampleSections = <String>[
  'AppBar',
  'Autocomplete',
  'Avatar',
  'Badge',
  'BottomSheet',
  'Button',
  'Callout',
  'Card',
  'Checkbox',
  'Chips',
  'DatePicker',
  'Dialog',
  'Divider',
  'Drawer',
  'FileUpload',
  'Filter',
  'ListItem',
  'Menu',
  'NavigationBar',
  'NavigationDrawer',
  'NavigationRail',
  'Popover',
  'ProgressIndicator',
  'Quantity',
  'Radio',
  'Search',
  'Select',
  'Slider',
  'Switch',
  'TabBar',
  'Table',
  'TextArea',
  'TextField',
  'TimePicker',
  'Toast',
  'ToggleButton',
  'Tooltip',
  'VerificationCode',
];

/// The list. sectionKeys[name] goes on each section, so the page can scroll to it.
///
/// Uma coluna de seções, sem Scaffold, rolagem nem recuo: quem hospeda a lista dá a página (o
/// Scaffold também serve ao Toast, que sai pelo ScaffoldMessenger).
class GiroComponentList extends StatelessWidget {
  const GiroComponentList({required this.sectionKeys, super.key});

  final Map<String, GlobalKey> sectionKeys;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final name in sampleSections)
          _Section(key: sectionKeys[name], name: name, variants: _variants(context, name)),
      ],
    );
  }
}

/* ------------------------------------------------------------------ */
/* Estrutura da lista                                                  */
/* ------------------------------------------------------------------ */

/// Espaço entre as variações de um componente e entre o nome da variação e o corpo. Sem token:
/// são os valores da página do Hub.
const double _variantGap = 20;
const double _variantLabelGap = 10;
const double _variantLabelSize = 13;

/// Largura dos campos lado a lado e das listas.
const double _fieldWidth = 280;
const double _listWidth = 260;

void _noop() {}

class _Section extends StatelessWidget {
  const _Section({required this.name, required this.variants, super.key});

  final String name;
  final List<Widget> variants;

  @override
  Widget build(BuildContext context) {
    final colors = GiroColorScheme.of(context);
    final text = Theme.of(context).textTheme;
    return DecoratedBox(
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: colors.borderSubtle, width: GiroTokens.borderWidthDefault)),
      ),
      child: Padding(
        padding: const EdgeInsets.only(top: GiroTokens.spaceStackLg, bottom: GiroTokens.spaceStackXl),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Semantics(
              header: true,
              child: Text(
                name,
                style: text.titleLarge?.copyWith(
                  fontSize: GiroTokens.fontSizeTitleLg,
                  fontWeight: GiroTokens.fontWeightTitleStrong,
                  color: colors.textPrimary,
                ),
              ),
            ),
            const SizedBox(height: GiroTokens.spaceStackMd),
            Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              spacing: _variantGap,
              children: variants,
            ),
          ],
        ),
      ),
    );
  }
}

class _Variant extends StatelessWidget {
  const _Variant(this.name, this.children, {this.column = false});

  final String name;
  final List<Widget> children;

  /// Um embaixo do outro, na largura toda.
  final bool column;

  @override
  Widget build(BuildContext context) {
    final colors = GiroColorScheme.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Semantics(
          header: true,
          child: Text(
            name.toUpperCase(),
            style: Theme.of(context).textTheme.labelMedium?.copyWith(
                  fontSize: _variantLabelSize,
                  fontWeight: GiroTokens.fontWeightLabel,
                  letterSpacing: _variantLabelSize * 0.04,
                  color: colors.textSecondary,
                ),
          ),
        ),
        const SizedBox(height: _variantLabelGap),
        if (column)
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, spacing: GiroTokens.spaceGapMd, children: children)
        else
          _Row(children),
      ],
    );
  }
}

/// Lado a lado, quebrando a linha, alinhado ao início.
class _Row extends StatelessWidget {
  const _Row(this.children);

  final List<Widget> children;

  @override
  Widget build(BuildContext context) => Wrap(
        spacing: GiroTokens.spaceGapMd,
        runSpacing: GiroTokens.spaceGapMd,
        children: children,
      );
}

Widget _field(Widget child) => SizedBox(width: _fieldWidth, child: child);

/// O resultado de um seletor, embaixo do botão que o abre.
class _Result extends StatelessWidget {
  const _Result(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Text(
        text,
        style: Theme.of(context).textTheme.bodySmall?.copyWith(color: GiroColorScheme.of(context).textSecondary),
      );
}

/* ------------------------------------------------------------------ */
/* Dados de exemplo                                                    */
/* ------------------------------------------------------------------ */

const _projects = [
  ('aurora', 'Projeto Aurora'),
  ('brisa', 'Projeto Brisa'),
  ('cais', 'Projeto Cais'),
];

List<GiroSelectItem<String>> _projectItems() => [
      for (final (value, label) in _projects) GiroSelectItem(value: value, label: label),
    ];

List<GiroSelectItem<String>> _actionItems() => const [
      GiroSelectItem(value: 'fav', label: 'Favoritos', icon: Icon(FluentIcons.star_16_regular)),
      GiroSelectItem(value: 'edit', label: 'Editar', icon: Icon(FluentIcons.edit_16_regular)),
      GiroSelectItem(value: 'del', label: 'Excluir', icon: Icon(FluentIcons.delete_16_regular)),
    ];

const _statusFilterItems = [
  GiroFilterItem(id: 'rascunho', text: 'Rascunho'),
  GiroFilterItem(id: 'revisao', text: 'Em revisão'),
  GiroFilterItem(id: 'aprovado', text: 'Aprovado'),
  GiroFilterItem(id: 'arquivado', text: 'Arquivado', disabled: true),
];

const _statusIds = {
  'Rascunho': 'rascunho',
  'Em revisão': 'revisao',
  'Aprovado': 'aprovado',
  'Descartado': 'descartado',
};

const _artifacts = [
  (criacao: '18/11/2026 12:59', projeto: 'Projeto Aurora', etapa: 'Wireframe', situacao: 'Rascunho'),
  (criacao: '18/11/2026 12:55', projeto: 'Projeto Brisa', etapa: 'Protótipo', situacao: 'Aprovado'),
  (criacao: '17/11/2026 15:06', projeto: 'Projeto Cais', etapa: 'Wireframe', situacao: 'Descartado'),
  (criacao: '16/11/2026 12:09', projeto: 'Projeto Aurora', etapa: 'Interface', situacao: 'Em revisão'),
];

const _screens = [
  'Busca',
  'Cadastro',
  'Configurações',
  'Detalhes do artefato',
  'Login',
  'Notificações',
  'Onboarding',
  'Painel inicial',
  'Perfil',
];

/// Destinos da navegação: rótulo, ícone e ícone escolhido.
const _destinations = <(String, IconData, IconData)>[
  ('Início', FluentIcons.home_24_regular, FluentIcons.home_24_filled),
  ('Projetos', FluentIcons.folder_24_regular, FluentIcons.folder_24_filled),
  ('Artefatos', FluentIcons.document_24_regular, FluentIcons.document_24_filled),
  ('Comentários', FluentIcons.comment_24_regular, FluentIcons.comment_24_filled),
  ('Conta', FluentIcons.person_24_regular, FluentIcons.person_24_filled),
];

const _tabs = <(String, IconData)>[
  ('Telas', FluentIcons.document_24_regular),
  ('Componentes', FluentIcons.grid_24_regular),
  ('Comentários', FluentIcons.comment_24_regular),
  ('Histórico', FluentIcons.history_24_regular),
  ('Arquivos', FluentIcons.folder_24_regular),
  ('Ajustes', FluentIcons.settings_24_regular),
];

/// O Widgetbook não tem seletor de arquivos: cada toque "escolhe" um destes, em ordem.
const _sampleFiles = [
  GiroFile(name: 'icones-navegacao.svg', size: 48000),
  GiroFile(name: 'tela-inicial.svg', size: 120000),
  GiroFile(name: 'logo-aurora.svg', size: 9000),
];
var _nextFile = 0;
Future<List<GiroFile>> _pickSample() async => [_sampleFiles[_nextFile++ % _sampleFiles.length]];

String _date(DateTime date) =>
    '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';

final _firstDate = DateTime(2026);
final _lastDate = DateTime(2027, 12, 31);

/* ------------------------------------------------------------------ */
/* As variações de cada componente                                     */
/* ------------------------------------------------------------------ */

List<Widget> _variants(BuildContext context, String name) => switch (name) {
      'AppBar' => _appBar(),
      'Autocomplete' => const [
          _Variant('Padrão', [_AutocompleteDemo()]),
          _Variant('Desabilitado', [_AutocompleteDemo(enabled: false)]),
        ],
      'Avatar' => const [
          _Variant('Ícone', [
            GiroAvatar(size: GiroSize.sm, icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil'),
            GiroAvatar(icon: FluentIcons.person_24_regular, semanticLabel: 'Perfil'),
          ]),
          _Variant('Texto', [
            GiroAvatar(size: GiroSize.sm, text: 'FJ'),
            GiroAvatar(text: 'FJ'),
          ]),
        ],
      'Badge' => _badge(context),
      'BottomSheet' => _bottomSheet(),
      'Button' => _button(),
      'Callout' => [
          for (final variant in GiroCalloutVariant.values)
            _Variant(variant.name, column: true, [
              GiroCallout(
                variant: variant,
                title: 'Título do aviso',
                text: 'Texto de apoio do callout.',
                icon: FluentIcons.info_24_regular,
              ),
              GiroCallout(variant: variant, text: 'Sem título, com botão de fechar.', onDismiss: _noop),
            ]),
        ],
      'Card' => const [
          _Variant('Padrão', [GiroCard(child: Text('Card padrão'))]),
          _Variant('Clicável', [GiroCard(onTap: _noop, child: Text('Passe o mouse'))]),
          _Variant('Filled', [GiroCard(variant: GiroCardVariant.filled, child: Text('Fundo rebaixado'))]),
          _Variant('Raios', [
            GiroCard(radius: GiroTokens.radiusXs, child: Text('raio 4')),
            GiroCard(radius: GiroTokens.radiusSm, child: Text('raio 8')),
            GiroCard(radius: GiroTokens.radiusLg, child: Text('raio 16')),
            GiroCard(radius: GiroTokens.radiusXl, child: Text('raio 24')),
          ]),
        ],
      'Checkbox' => const [
          _Variant('Estados', [
            _LabeledCheckbox('Desmarcado'),
            _LabeledCheckbox('Marcado', value: true),
            _LabeledCheckbox('Indeterminado', value: null),
            _LabeledCheckbox('Desabilitado', enabled: false),
            _LabeledCheckbox('Marcado desabilitado', value: true, enabled: false),
          ]),
        ],
      'Chips' => _chips(context),
      'DatePicker' => [
          _Variant('Calendário / Digitação / Período', [
            _PickerButton(
              text: 'Escolher data',
              icon: FluentIcons.calendar_20_regular,
              pick: (context) => _pickDate(context, DatePickerEntryMode.calendar),
            ),
            _PickerButton(
              text: 'Digitar data',
              icon: FluentIcons.calendar_20_regular,
              pick: (context) => _pickDate(context, DatePickerEntryMode.input),
            ),
            const _PickerButton(text: 'Escolher período', icon: FluentIcons.calendar_20_regular, pick: _pickRange),
          ]),
        ],
      'Dialog' => [
          _Variant('Padrão', [
            Builder(
              builder: (context) => GiroButton.filled(
                text: 'Abrir dialog',
                onPressed: () => showGiroDialog<void>(
                  context: context,
                  title: 'Descartar artefato?',
                  bodyContent: 'Essa ação não pode ser desfeita.',
                  textPrimaryAction: 'Descartar artefato',
                  textSecondaryAction: 'Voltar',
                ),
              ),
            ),
          ]),
        ],
      'Divider' => const [
          _Variant('Horizontal: inteira e recuada', [
            _DividedList(),
            _DividedList(indent: GiroTokens.spaceInsetMd),
          ]),
          _Variant('Vertical', [
            SizedBox(
              height: GiroTokens.sizeComponent2xl,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  GiroButton.text(text: 'Editar', onPressed: _noop),
                  VerticalDivider(),
                  GiroButton.text(text: 'Excluir', onPressed: _noop),
                ],
              ),
            ),
          ]),
        ],
      'Drawer' => [
          _Variant('Com rodapé', [
            Builder(
              builder: (context) => GiroButton.filled(text: 'Abrir drawer', onPressed: () => _openDrawer(context)),
            ),
          ]),
        ],
      'FileUpload' => const [
          _Variant('Padrão', column: true, [
            GiroFileUpload(
              description: 'Arraste o arquivo ou clique para selecionar',
              helperText: 'SVG até 5 MB',
              accept: ['.svg'],
              maxFileSize: 5 * 1024 * 1024,
              onPick: _pickSample,
            ),
          ]),
          _Variant('Erro', column: true, [
            GiroFileUpload(
              description: 'Arraste o arquivo ou clique para selecionar',
              errorText: 'Arquivo inválido',
              onPick: _pickSample,
            ),
          ]),
          _Variant('Desabilitado', column: true, [
            GiroFileUpload(
              description: 'Arraste o arquivo ou clique para selecionar',
              enabled: false,
              onPick: _pickSample,
            ),
          ]),
        ],
      'Filter' => const [
          _Variant('single / multiple / calendar', [
            _FilterDemo(text: 'Situação', type: GiroFilterType.single),
            _FilterDemo(text: 'Situações', enableSearch: true),
            _FilterDemo(text: 'Data de criação', type: GiroFilterType.calendar),
          ]),
          _Variant('Variantes de botão', [
            _FilterDemo(text: 'filled', variant: GiroButtonVariant.filled),
            _FilterDemo(text: 'text', variant: GiroButtonVariant.text),
            _FilterDemo(text: 'Desabilitado', enabled: false),
          ]),
          _Variant('combined', [_CombinedFilterDemo()]),
        ],
      'ListItem' => const [
          _Variant('text / checkbox / icon', [
            _TextListDemo(),
            _CheckboxListDemo(),
            SizedBox(
              width: _listWidth,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  ListTile(
                    leading: Icon(FluentIcons.usb_plug_20_regular),
                    title: Text('Com ícone'),
                    subtitle: Text('Subtexto'),
                    onTap: _noop,
                  ),
                  GiroExpansionTile(
                    leading: Icon(FluentIcons.usb_plug_20_regular),
                    title: Text('Expansível'),
                    initiallyExpanded: true,
                    children: [
                      ListTile(title: Text('Filho A'), onTap: _noop),
                      ListTile(title: Text('Filho B'), onTap: _noop),
                    ],
                  ),
                ],
              ),
            ),
          ]),
        ],
      'Menu' => _menu(),
      'NavigationBar' => const [
          _Variant('Três destinos', column: true, [_NavigationBarDemo(count: 3)]),
          _Variant('Cinco destinos, com contador', column: true, [_NavigationBarDemo(count: 5, badge: true)]),
          _Variant('Com um destino desabilitado', column: true, [_NavigationBarDemo(count: 4, disabledLast: true)]),
        ],
      'NavigationDrawer' => const [
          _Variant('Com grupos', [_NavigationDrawerDemo()]),
          _Variant('Sem grupos, com um destino desabilitado', [
            _NavigationDrawerDemo(groups: false, disabledLast: true),
          ]),
        ],
      'NavigationRail' => const [
          _Variant('Três destinos', column: true, [SizedBox(height: 300, child: _NavigationRailDemo(count: 3))]),
          _Variant('Com a ação principal no topo', column: true, [
            SizedBox(height: 380, child: _NavigationRailDemo(count: 4, leading: true)),
          ]),
        ],
      'Popover' => [
          _Variant('Lados', [
            for (final (side, label) in const [
              (GiroPosition.top, 'Acima'),
              (GiroPosition.bottom, 'Abaixo'),
              (GiroPosition.left, 'À esquerda'),
              (GiroPosition.right, 'À direita'),
            ])
              GiroPopover(
                side: side,
                content: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 240),
                  child: const Padding(
                    padding: EdgeInsets.symmetric(
                      vertical: GiroTokens.spaceInsetSm,
                      horizontal: GiroTokens.spaceInsetMd,
                    ),
                    child: Text('Conteúdo do popover.'),
                  ),
                ),
                builder: (context, popover) => GiroButton.outlined(text: label, onPressed: popover.toggle),
              ),
          ]),
        ],
      'ProgressIndicator' => const [
          _Variant('Barra', column: true, [
            LinearProgressIndicator(semanticsLabel: 'Carregando artefatos'),
            LinearProgressIndicator(value: 0.6, semanticsLabel: 'Enviando arquivos'),
          ]),
          _Variant('Círculo', [
            CircularProgressIndicator(semanticsLabel: 'Carregando'),
            CircularProgressIndicator(value: 0.7, semanticsLabel: 'Importando'),
          ]),
        ],
      'Quantity' => const [
          _Variant('Tamanhos', [_QuantityDemo(initial: 2, sizes: [GiroSize.sm, GiroSize.lg])]),
          _Variant('Decimal / Desabilitado', [
            _QuantityDemo(initial: 1.5, decimal: true),
            _QuantityDemo(initial: 1, enabled: false),
          ]),
        ],
      'Radio' => const [
          _Variant('Vertical', [_RadioDemo(initial: 'a')]),
          _Variant('Horizontal / Grupo desabilitado', [
            _RadioDemo(initial: 'b', horizontal: true),
            _RadioDemo(initial: 'a', enabled: false),
          ]),
        ],
      'Search' => [
          _Variant('Estados', [
            _field(const GiroSearch(placeholder: 'Buscar artefatos')),
            _field(const GiroSearch(placeholder: 'Desabilitado', enabled: false)),
          ]),
        ],
      'Select' => [
          _Variant('text / icon / checkbox', [
            GiroSelect<String>(
              label: 'Projeto',
              hintText: 'Selecionar projeto',
              required: true,
              items: _projectItems(),
              width: _fieldWidth,
            ),
            GiroSelect<String>(
              variant: GiroSelectVariant.icon,
              label: 'Ação',
              hintText: 'Selecionar ação',
              items: _actionItems(),
              width: _fieldWidth,
            ),
            GiroSelect<String>(
              variant: GiroSelectVariant.checkbox,
              label: 'Projetos',
              hintText: 'Selecionar projetos',
              items: _projectItems(),
              width: _fieldWidth,
            ),
          ]),
          _Variant('Ajuda / Erro / Desabilitado', [
            GiroSelect<String>(
              label: 'Com ajuda',
              helperText: 'Texto de ajuda',
              hintText: 'Selecione',
              items: _projectItems(),
              width: _fieldWidth,
            ),
            GiroSelect<String>(
              label: 'Com erro',
              errorText: 'Campo obrigatório',
              hintText: 'Selecione',
              items: _projectItems(),
              width: _fieldWidth,
            ),
            GiroSelect<String>(
              label: 'Desabilitado',
              enabled: false,
              hintText: 'Selecione',
              items: _projectItems(),
              width: _fieldWidth,
            ),
          ]),
        ],
      'Slider' => const [
          _Variant('Contínuo', column: true, [_SliderDemo()]),
          _Variant('Em passos, com marcas e balão', column: true, [_SliderDemo(divisions: 10)]),
          _Variant('Desabilitado', column: true, [_SliderDemo(enabled: false)]),
          _Variant('Faixa (RangeSlider)', column: true, [_RangeSliderDemo()]),
        ],
      'Switch' => const [
          _Variant('Estados', [
            _SwitchDemo(value: false),
            _SwitchDemo(value: true),
            _SwitchDemo(value: false, enabled: false),
            _SwitchDemo(value: true, enabled: false),
          ]),
        ],
      'TabBar' => const [
          _Variant('Três abas', column: true, [_TabsDemo(count: 3)]),
          _Variant('Muitas abas, com rolagem', column: true, [_TabsDemo(count: 6, scrollable: true)]),
          _Variant('Com ícone', column: true, [_TabsDemo(count: 3, icons: true, height: 150)]),
        ],
      'Table' => const [
          _Variant('Com busca, filtros, seleção e paginação', column: true, [_ArtifactTableDemo()]),
          _Variant('Carregando', column: true, [_LoadingTable()]),
          _Variant('Vazia', column: true, [_EmptyTable()]),
        ],
      'TextArea' => [
          _Variant('Estados', [
            _field(
              const GiroTextArea(
                label: 'Observação',
                hintText: 'Digite aqui',
                helperText: 'Texto de ajuda',
                maxLength: 200,
                showCounter: true,
              ),
            ),
            _field(const GiroTextArea(label: 'Com erro', errorText: 'Campo obrigatório')),
            _field(
              _Controlled(
                text: 'Somente leitura',
                builder: (controller) => GiroTextArea(label: 'Desabilitado', controller: controller, enabled: false),
              ),
            ),
          ]),
        ],
      'TextField' => [
          _Variant('Estados', [
            _field(const GiroTextField(label: 'Nome da tela', hintText: 'Ex.: Cadastro', required: true)),
            _field(
              const GiroTextField(label: 'Com ajuda', hintText: 'Documentos', helperText: 'Separe por vírgula'),
            ),
            _field(
              _Controlled(
                text: 'abc',
                builder: (controller) => GiroTextField(
                  label: 'Com erro',
                  controller: controller,
                  errorText: 'Valor inválido',
                ),
              ),
            ),
            _field(
              _Controlled(
                text: 'Bloqueado',
                builder: (controller) => GiroTextField(label: 'Desabilitado', controller: controller, enabled: false),
              ),
            ),
          ]),
          _Variant('Com ícone / Senha', [
            _field(
              const GiroTextField(
                label: 'Com ícone',
                hintText: 'Buscar',
                suffixIcon: Icon(FluentIcons.star_16_regular),
              ),
            ),
            _field(
              _Controlled(
                text: 'segredo',
                builder: (controller) => GiroTextField(label: 'Senha', controller: controller, obscureText: true),
              ),
            ),
          ]),
        ],
      'TimePicker' => const [
          _Variant('Relógio / Digitação', [
            _PickerButton(text: 'Escolher hora', icon: FluentIcons.clock_20_regular, pick: _pickTimeDial),
            _PickerButton(text: 'Digitar hora', icon: FluentIcons.clock_20_regular, pick: _pickTimeInput),
          ]),
        ],
      'Toast' => [
          _Variant('Info / Sucesso / Alerta', [
            for (final (label, title, type) in const [
              ('Info', 'Mensagem informativa.', GiroToastType.info),
              ('Sucesso', 'Arquivo exportado com sucesso.', GiroToastType.success),
              ('Alerta', 'Não foi possível salvar.', GiroToastType.alert),
            ])
              Builder(
                builder: (context) => GiroButton.outlined(
                  text: label,
                  onPressed: () => ScaffoldMessenger.of(context)
                    ..hideCurrentSnackBar()
                    ..showSnackBar(GiroToast(title: title, type: type, automaticClose: false)),
                ),
              ),
          ]),
        ],
      'ToggleButton' => const [
          _Variant('simple', [
            _ToggleDemo(segments: [('on', 'Desmarcado', null, true)], initial: {}),
            _ToggleDemo(segments: [('on', 'Marcado', null, true)], initial: {'on'}),
            _ToggleDemo(segments: [('on', 'Com ícone', FluentIcons.star_16_regular, true)], initial: {}),
            _ToggleDemo(segments: [('on', 'Desabilitado', null, false)], initial: {}),
          ]),
          _Variant('combined', [
            _ToggleDemo(
              segments: [
                ('lista', 'Lista', FluentIcons.text_bullet_list_ltr_16_regular, true),
                ('grade', 'Grade', FluentIcons.grid_16_regular, true),
                ('off', 'Desabilitado', null, false),
              ],
              initial: {'lista'},
              emptyAllowed: false,
            ),
            _ToggleDemo(
              segments: [('a', 'A', null, true), ('b', 'B', null, true), ('c', 'C', null, true)],
              initial: {'a'},
              multiple: true,
            ),
          ]),
        ],
      'Tooltip' => const [
          _Variant('Lados', [
            Tooltip(
              message: 'Tooltip top',
              preferBelow: false,
              child: GiroButton.outlined(text: 'top', onPressed: _noop),
            ),
            Tooltip(
              message: 'Tooltip bottom',
              child: GiroButton.outlined(text: 'bottom', onPressed: _noop),
            ),
          ]),
        ],
      'VerificationCode' => [
          _Variant('Padrão / Erro / Desabilitado', column: true, [
            for (final (value, error, enabled) in const [
              ('123', null, true),
              ('123456', 'Código inválido', true),
              ('', null, false),
            ])
              Align(
                alignment: AlignmentDirectional.centerStart,
                child: _Controlled(
                  text: value,
                  builder: (controller) => GiroVerificationCode(
                    controller: controller,
                    errorText: error,
                    enabled: enabled,
                  ),
                ),
              ),
          ]),
        ],
      _ => const [],
    };

/* ------------------------------------------------------------------ */
/* Seções mais longas                                                  */
/* ------------------------------------------------------------------ */

List<Widget> _appBar() {
  const actions = <(String, IconData)>[
    ('Buscar', FluentIcons.search_24_regular),
    ('Filtrar', FluentIcons.filter_24_regular),
    ('Mais ações', FluentIcons.more_vertical_24_regular),
  ];
  List<Widget> buttons(int count) => [
        for (final (text, icon) in actions.take(count)) GiroButton.bar(text: text, icon: Icon(icon), onPressed: _noop),
      ];

  return [
    _Variant('Só o título', column: true, [
      _AppBarBox(AppBar(automaticallyImplyLeading: false, title: const Text('Artefatos'))),
    ]),
    _Variant('Voltar e uma ação', column: true, [
      _AppBarBox(
        AppBar(leading: const BackButton(onPressed: _noop), title: const Text('Projeto Aurora'), actions: buttons(1)),
      ),
    ]),
    _Variant('Menu e três ações', column: true, [
      _AppBarBox(
        AppBar(leading: const DrawerButton(onPressed: _noop), title: const Text('Projetos'), actions: buttons(3)),
      ),
    ]),
    _Variant('Com abas embaixo', column: true, [
      DefaultTabController(
        length: 3,
        child: _AppBarBox(
          AppBar(
            leading: const BackButton(onPressed: _noop),
            title: const Text('Projeto Aurora'),
            bottom: TabBar(tabs: [for (final (label, _) in _tabs.take(3)) Tab(text: label)]),
          ),
        ),
      ),
    ]),
  ];
}

/// O AppBar fora do Scaffold, na própria altura e sem o recuo do topo da tela.
class _AppBarBox extends StatelessWidget {
  const _AppBarBox(this.appBar);

  final AppBar appBar;

  @override
  Widget build(BuildContext context) => MediaQuery.removePadding(
        context: context,
        removeTop: true,
        child: SizedBox(height: appBar.preferredSize.height, child: appBar),
      );
}

List<Widget> _badge(BuildContext context) {
  final spec = GiroBadgeSpec.of(context);
  Widget bell() => const GiroButton.outlined(
        text: 'Notificações',
        iconOnly: true,
        icon: Icon(FluentIcons.alert_20_regular),
        onPressed: _noop,
      );
  return [
    _Variant('Sobreposto', [
      Badge.count(count: 3, child: bell()),
      Badge.count(count: 120, maxCount: 99, child: bell()),
      Badge(child: bell()),
    ]),
    _Variant('Inline', [
      Badge.count(count: 3),
      const Badge(label: Text('+5')),
      const Badge(),
      Badge.count(count: 3, backgroundColor: spec.backgroundBrand, textColor: spec.colorBrand),
    ]),
  ];
}

List<Widget> _bottomSheet() {
  Widget opener(WidgetBuilder builder) => Builder(
        builder: (context) => GiroButton.filled(
          text: 'Abrir bottom sheet',
          icon: const Icon(FluentIcons.panel_bottom_20_regular),
          onPressed: () => showGiroBottomSheet<void>(context: context, builder: builder),
        ),
      );

  return [
    _Variant('Com título e ações', [
      opener(
        (context) => GiroBottomSheet(
          title: 'Descartar artefato?',
          actions: [
            GiroButton.outlined(text: 'Voltar', fullWidth: true, onPressed: () => Navigator.pop(context)),
            GiroButton.filled(text: 'Descartar', fullWidth: true, onPressed: () => Navigator.pop(context)),
          ],
          child: const Text('Essa ação não pode ser desfeita.'),
        ),
      ),
    ]),
    _Variant('Com ação no cabeçalho', [
      opener(
        (context) => GiroBottomSheet(
          title: 'Filtros',
          headerContent: const GiroButton.text(text: 'Limpar', size: GiroSize.sm, onPressed: _noop),
          actions: [GiroButton.filled(text: 'Aplicar', fullWidth: true, onPressed: () => Navigator.pop(context))],
          child: const Text('Escolha os filtros da lista.'),
        ),
      ),
    ]),
    _Variant('Sem título, com lista', [
      opener(
        (context) => GiroBottomSheet(
          scrollable: false,
          child: ListView(
            shrinkWrap: true,
            padding: const EdgeInsets.only(bottom: GiroBottomSheetSpec.padding),
            children: [
              for (final (_, label) in _projects) ListTile(title: Text(label), onTap: () => Navigator.pop(context)),
            ],
          ),
        ),
      ),
    ]),
  ];
}

List<Widget> _button() {
  const add = Icon(FluentIcons.add_20_regular);
  return [
    for (final variant in GiroButtonVariant.values)
      _Variant(variant.name, [
        GiroButton(text: 'Grande', variant: variant, onPressed: _noop),
        GiroButton(text: 'Pequeno', variant: variant, size: GiroSize.sm, onPressed: _noop),
        GiroButton(text: 'Com ícone', variant: variant, icon: add, onPressed: _noop),
        GiroButton(
          text: 'Ícone à direita',
          variant: variant,
          icon: add,
          iconPosition: GiroPosition.right,
          onPressed: _noop,
        ),
        GiroButton(text: 'Adicionar', variant: variant, icon: add, iconOnly: true, onPressed: _noop),
        GiroButton(text: 'Carregando', variant: variant, loading: true, onPressed: _noop),
        GiroButton(text: 'Desabilitado', variant: variant, enabled: false, onPressed: _noop),
      ]),
    const _Variant('Com tooltip', [
      Tooltip(
        message: 'Cria um artefato',
        child: GiroButton(text: 'Novo artefato', icon: add, onPressed: _noop),
      ),
    ]),
  ];
}

List<Widget> _chips(BuildContext context) {
  final spec = GiroChipsSpec.of(context);
  return [
    for (final (name, background) in [
      ('neutral', spec.backgroundDefault),
      ('brand', spec.backgroundBrand),
      ('success', spec.backgroundSuccess),
      ('alert', spec.backgroundAlert),
    ])
      _Variant(name, [
        Chip(label: const Text('Rascunho'), backgroundColor: background),
        Chip(
          avatar: const Icon(FluentIcons.star_16_regular),
          label: const Text('Com ícone'),
          backgroundColor: background,
        ),
        InputChip(label: const Text('Desabilitado'), isEnabled: false, backgroundColor: background),
      ]),
  ];
}

List<Widget> _menu() {
  final items = [
    const GiroMenuItem(label: 'Ver detalhes', onPressed: _noop),
    const GiroMenuItem(label: 'Editar', onPressed: _noop),
    const GiroMenuItem(label: 'Desativado'),
  ];
  final iconItems = [
    const GiroMenuItem(label: 'Exportar', icon: Icon(FluentIcons.arrow_download_16_regular), onPressed: _noop),
    const GiroMenuItem(label: 'Editar', icon: Icon(FluentIcons.edit_16_regular), onPressed: _noop),
    const GiroMenuItem(label: 'Excluir', icon: Icon(FluentIcons.delete_16_regular), onPressed: _noop),
  ];
  const more = Icon(FluentIcons.more_horizontal_20_regular);
  return [
    _Variant('Preso ao botão', [
      GiroMenu(
        anchored: true,
        items: items,
        builder: (context, open) => GiroButton.text(text: 'Ações', iconOnly: true, icon: more, onPressed: open),
      ),
      GiroMenu(
        anchored: true,
        items: iconItems,
        builder: (context, open) => GiroButton.outlined(text: 'Com ícones', icon: more, onPressed: open),
      ),
    ]),
    _Variant('Na folha de baixo', [
      GiroMenu(
        title: 'Projeto Aurora',
        items: iconItems,
        builder: (context, open) => GiroButton.outlined(text: 'Ações do projeto', icon: more, onPressed: open),
      ),
    ]),
  ];
}

/* ------------------------------------------------------------------ */
/* Abrir os seletores e o drawer                                       */
/* ------------------------------------------------------------------ */

Future<String?> _pickDate(BuildContext context, DatePickerEntryMode mode) async {
  final date = await showDatePicker(
    context: context,
    helpText: 'Data inicial',
    initialDate: DateTime(2026, 11, 18),
    firstDate: _firstDate,
    lastDate: _lastDate,
    initialEntryMode: mode,
    switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
    switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
  );
  return date == null ? null : _date(date);
}

Future<String?> _pickRange(BuildContext context) async {
  final range = await showDateRangePicker(
    context: context,
    initialDateRange: DateTimeRange(start: DateTime(2026, 11, 10), end: DateTime(2026, 11, 14)),
    firstDate: _firstDate,
    lastDate: _lastDate,
    switchToInputEntryModeIcon: const Icon(FluentIcons.edit_24_regular),
    switchToCalendarEntryModeIcon: const Icon(FluentIcons.calendar_24_regular),
  );
  return range == null ? null : '${_date(range.start)} a ${_date(range.end)}';
}

Future<String?> _pickTime(BuildContext context, TimePickerEntryMode mode) async {
  final time = await showTimePicker(
    context: context,
    helpText: 'Horário da revisão',
    initialTime: const TimeOfDay(hour: 14, minute: 30),
    initialEntryMode: mode,
    switchToInputEntryModeIcon: const Icon(FluentIcons.keyboard_24_regular),
    switchToTimerEntryModeIcon: const Icon(FluentIcons.clock_24_regular),
    builder: (context, child) => MediaQuery(
      data: MediaQuery.of(context).copyWith(alwaysUse24HourFormat: true),
      child: child!,
    ),
  );
  if (time == null) return null;
  return '${time.hour.toString().padLeft(2, '0')}:${time.minute.toString().padLeft(2, '0')}';
}

Future<String?> _pickTimeDial(BuildContext context) => _pickTime(context, TimePickerEntryMode.dial);
Future<String?> _pickTimeInput(BuildContext context) => _pickTime(context, TimePickerEntryMode.input);

/// Um botão que abre um seletor e mostra o que foi escolhido embaixo.
class _PickerButton extends StatefulWidget {
  const _PickerButton({required this.text, required this.icon, required this.pick});

  final String text;
  final IconData icon;
  final Future<String?> Function(BuildContext context) pick;

  @override
  State<_PickerButton> createState() => _PickerButtonState();
}

class _PickerButtonState extends State<_PickerButton> {
  String? _result;

  Future<void> _open() async {
    final result = await widget.pick(context);
    if (result != null && mounted) setState(() => _result = result);
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: GiroTokens.spaceStackXs,
      children: [
        GiroButton.outlined(text: widget.text, icon: Icon(widget.icon), onPressed: _open),
        _Result(_result ?? 'Nada escolhido'),
      ],
    );
  }
}

/// O drawer abre pela direita, sobre a página, como o `endDrawer` do Scaffold: a lista não tem
/// Scaffold próprio.
void _openDrawer(BuildContext context) {
  final themes = InheritedTheme.capture(from: context, to: Navigator.of(context).context);
  final colors = GiroColorScheme.of(context);
  showGeneralDialog<void>(
    context: context,
    barrierDismissible: true,
    barrierLabel: MaterialLocalizations.of(context).modalBarrierDismissLabel,
    barrierColor: Theme.of(context).drawerTheme.scrimColor ??
        colors.scrim.withValues(alpha: GiroTokens.opacityScrim),
    transitionDuration: const Duration(milliseconds: 250),
    pageBuilder: (dialogContext, animation, secondaryAnimation) => themes.wrap(
      Align(
        alignment: AlignmentDirectional.centerEnd,
        child: _DrawerSample(onClose: () => Navigator.of(dialogContext).pop()),
      ),
    ),
    transitionBuilder: (context, animation, secondaryAnimation, child) => SlideTransition(
      position: Tween(begin: const Offset(1, 0), end: Offset.zero)
          .animate(CurvedAnimation(parent: animation, curve: Curves.easeOutCubic)),
      child: child,
    ),
  );
}

class _DrawerSample extends StatefulWidget {
  const _DrawerSample({required this.onClose});

  final VoidCallback onClose;

  @override
  State<_DrawerSample> createState() => _DrawerSampleState();
}

class _DrawerSampleState extends State<_DrawerSample> {
  final _project = TextEditingController(text: 'Projeto Aurora');

  @override
  void dispose() {
    _project.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return GiroDrawer(
      title: 'Detalhes do artefato',
      onClose: widget.onClose,
      footer: Padding(
        padding: const EdgeInsets.all(GiroDrawerSpec.padding),
        child: GiroButton.filled(text: 'Fechar', fullWidth: true, onPressed: widget.onClose),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: GiroTokens.spaceGapMd,
        children: [
          GiroTextField(label: 'Projeto', controller: _project),
          GiroSelect<String>(label: 'Situação', hintText: 'Selecione', items: _projectItems()),
          const GiroCallout(
            variant: GiroCalloutVariant.brand,
            text: 'As telas serão exportadas em segundo plano.',
          ),
        ],
      ),
    );
  }
}

/* ------------------------------------------------------------------ */
/* Componentes com estado                                              */
/* ------------------------------------------------------------------ */

/// Um controller com o texto de partida, para os campos que já vêm preenchidos.
class _Controlled extends StatefulWidget {
  const _Controlled({required this.text, required this.builder});

  final String text;
  final Widget Function(TextEditingController controller) builder;

  @override
  State<_Controlled> createState() => _ControlledState();
}

class _ControlledState extends State<_Controlled> {
  late final _controller = TextEditingController(text: widget.text);

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => widget.builder(_controller);
}

class _AutocompleteDemo extends StatefulWidget {
  const _AutocompleteDemo({this.enabled = true});

  final bool enabled;

  @override
  State<_AutocompleteDemo> createState() => _AutocompleteDemoState();
}

class _AutocompleteDemoState extends State<_AutocompleteDemo> {
  String? _chosen;

  @override
  Widget build(BuildContext context) {
    return _field(
      Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: GiroTokens.spaceStackXs,
        children: [
          GiroAutocomplete<String>(
            label: 'Tela',
            hintText: 'Digite para buscar',
            enabled: widget.enabled,
            suffixIcon: const Icon(FluentIcons.search_16_regular),
            optionsBuilder: (value) {
              final query = value.text.trim().toLowerCase();
              if (query.isEmpty) return const [];
              return _screens.where((screen) => screen.toLowerCase().contains(query));
            },
            onSelected: (screen) => setState(() => _chosen = screen),
          ),
          if (widget.enabled) _Result(_chosen == null ? 'Nada escolhido' : 'Escolhida: $_chosen'),
        ],
      ),
    );
  }
}

class _LabeledCheckbox extends StatefulWidget {
  const _LabeledCheckbox(this.label, {this.value = false, this.enabled = true});

  final String label;

  /// null: indeterminado.
  final bool? value;
  final bool enabled;

  @override
  State<_LabeledCheckbox> createState() => _LabeledCheckboxState();
}

class _LabeledCheckboxState extends State<_LabeledCheckbox> {
  late bool? _value = widget.value;

  @override
  Widget build(BuildContext context) {
    final tristate = widget.value == null;
    final onChanged = widget.enabled ? (bool? value) => setState(() => _value = value) : null;
    return MergeSemantics(
      child: GestureDetector(
        onTap: onChanged == null
            ? null
            : () => onChanged(
                  switch (_value) {
                    false => true,
                    true => tristate ? null : false,
                    null => false,
                  },
                ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Checkbox(tristate: tristate, value: _value, onChanged: onChanged),
            Text(
              widget.label,
              style: widget.enabled ? null : TextStyle(color: GiroColorScheme.of(context).textDisabled),
            ),
          ],
        ),
      ),
    );
  }
}

/// Uma lista com dois grupos, separados pela linha.
class _DividedList extends StatelessWidget {
  const _DividedList({this.indent = 0});

  final double indent;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: _listWidth,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          const ListTile(leading: Icon(FluentIcons.folder_24_regular), title: Text('Projetos')),
          const ListTile(leading: Icon(FluentIcons.document_24_regular), title: Text('Artefatos')),
          Divider(indent: indent, endIndent: indent),
          const ListTile(leading: Icon(FluentIcons.settings_24_regular), title: Text('Ajustes')),
        ],
      ),
    );
  }
}

/// Os filtros guardam o que foi aplicado, para o botão mostrar a escolha.
class _FilterDemo extends StatefulWidget {
  const _FilterDemo({
    required this.text,
    this.type = GiroFilterType.multiple,
    this.variant = GiroButtonVariant.outlined,
    this.enableSearch = false,
    this.enabled = true,
  });

  final String text;
  final GiroFilterType type;
  final GiroButtonVariant variant;
  final bool enableSearch;
  final bool enabled;

  @override
  State<_FilterDemo> createState() => _FilterDemoState();
}

class _FilterDemoState extends State<_FilterDemo> {
  List<String> _ids = const [];
  DateTime? _date;

  @override
  Widget build(BuildContext context) {
    return GiroFilter(
      text: widget.text,
      type: widget.type,
      variant: widget.variant,
      enableSearch: widget.enableSearch,
      enabled: widget.enabled,
      items: _statusFilterItems,
      selectedIds: _ids,
      onApply: (ids) => setState(() => _ids = ids),
      selectedDate: _date,
      onDateSelect: (date) => setState(() => _date = date),
      onClearDate: () => setState(() => _date = null),
    );
  }
}

class _CombinedFilterDemo extends StatefulWidget {
  const _CombinedFilterDemo();

  @override
  State<_CombinedFilterDemo> createState() => _CombinedFilterDemoState();
}

class _CombinedFilterDemoState extends State<_CombinedFilterDemo> {
  bool _onlyOpen = true;
  List<String> _project = const ['aurora'];
  int _applied = 2;

  @override
  Widget build(BuildContext context) {
    return GiroFilter.combined(
      text: 'Filtros',
      title: 'Filtros',
      icon: FluentIcons.filter_20_regular,
      appliedCount: _applied,
      onApply: () => setState(() => _applied = (_onlyOpen ? 1 : 0) + (_project.isEmpty ? 0 : 1)),
      onClear: () => setState(() {
        _onlyOpen = false;
        _project = const [];
        _applied = 0;
      }),
      child: StatefulBuilder(
        builder: (context, setSheet) => Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          spacing: GiroTokens.spaceGapMd,
          children: [
            CheckboxListTile(
              title: const Text('Somente abertos'),
              value: _onlyOpen,
              controlAffinity: ListTileControlAffinity.leading,
              onChanged: (value) => setSheet(() => _onlyOpen = value ?? false),
            ),
            GiroSelect<String>(
              label: 'Projeto',
              hintText: 'Selecione',
              items: _projectItems(),
              selections: _project,
              onSelected: (values) => setSheet(() => _project = values),
            ),
          ],
        ),
      ),
    );
  }
}

class _TextListDemo extends StatefulWidget {
  const _TextListDemo();

  @override
  State<_TextListDemo> createState() => _TextListDemoState();
}

class _TextListDemoState extends State<_TextListDemo> {
  int _selected = 1;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: _listWidth,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          ListTile(
            title: const Text('Texto'),
            subtitle: const Text('Subtexto'),
            selected: _selected == 0,
            onTap: () => setState(() => _selected = 0),
          ),
          ListTile(
            title: const Text('Selecionado'),
            selected: _selected == 1,
            onTap: () => setState(() => _selected = 1),
          ),
          const ListTile(title: Text('Desabilitado'), enabled: false),
        ],
      ),
    );
  }
}

class _CheckboxListDemo extends StatefulWidget {
  const _CheckboxListDemo();

  @override
  State<_CheckboxListDemo> createState() => _CheckboxListDemoState();
}

class _CheckboxListDemoState extends State<_CheckboxListDemo> {
  final _checked = [true, false];

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: _listWidth,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (final (index, label) in const ['Marcado', 'Desmarcado'].indexed)
            CheckboxListTile(
              title: Text(label),
              value: _checked[index],
              controlAffinity: ListTileControlAffinity.leading,
              onChanged: (value) => setState(() => _checked[index] = value ?? false),
            ),
          const CheckboxListTile(
            title: Text('Desabilitado'),
            value: false,
            enabled: false,
            controlAffinity: ListTileControlAffinity.leading,
            onChanged: null,
          ),
        ],
      ),
    );
  }
}

class _NavigationBarDemo extends StatefulWidget {
  const _NavigationBarDemo({required this.count, this.badge = false, this.disabledLast = false});

  final int count;
  final bool badge;
  final bool disabledLast;

  @override
  State<_NavigationBarDemo> createState() => _NavigationBarDemoState();
}

class _NavigationBarDemoState extends State<_NavigationBarDemo> {
  var _selected = 0;

  @override
  Widget build(BuildContext context) {
    final destinations = _destinations.take(widget.count).toList();
    Widget icon(int index, IconData data) =>
        widget.badge && index == 1 ? Badge.count(count: 3, child: Icon(data)) : Icon(data);
    return MediaQuery.removePadding(
      context: context,
      removeBottom: true,
      child: NavigationBar(
        selectedIndex: _selected,
        onDestinationSelected: (index) => setState(() => _selected = index),
        destinations: [
          for (final (index, (label, regular, filled)) in destinations.indexed)
            NavigationDestination(
              icon: icon(index, regular),
              selectedIcon: icon(index, filled),
              label: label,
              enabled: !(widget.disabledLast && index == destinations.length - 1),
            ),
        ],
      ),
    );
  }
}

/// A gaveta aberta, como fica ao lado do conteúdo.
class _NavigationDrawerDemo extends StatefulWidget {
  const _NavigationDrawerDemo({this.groups = true, this.disabledLast = false});

  final bool groups;
  final bool disabledLast;

  @override
  State<_NavigationDrawerDemo> createState() => _NavigationDrawerDemoState();
}

class _NavigationDrawerDemoState extends State<_NavigationDrawerDemo> {
  var _selected = 0;

  static const _more = <(String, IconData, IconData)>[
    ('Arquivados', FluentIcons.archive_24_regular, FluentIcons.archive_24_filled),
    ('Ajustes', FluentIcons.settings_24_regular, FluentIcons.settings_24_filled),
  ];

  @override
  Widget build(BuildContext context) {
    final title = Theme.of(context).textTheme.titleSmall;
    NavigationDrawerDestination destination((String, IconData, IconData) item, {bool enabled = true}) =>
        NavigationDrawerDestination(
          icon: Icon(item.$2),
          selectedIcon: Icon(item.$3),
          label: Text(item.$1),
          enabled: enabled,
        );
    Widget heading(String text, {double top = GiroTokens.spaceStackMd}) => Padding(
          padding: EdgeInsets.fromLTRB(GiroTokens.spaceInsetLg, top, GiroTokens.spaceInsetLg, GiroTokens.spaceStackXs),
          child: Text(text, style: title),
        );

    return SizedBox(
      height: 460,
      child: MediaQuery.removePadding(
        context: context,
        removeTop: true,
        removeBottom: true,
        child: NavigationDrawer(
          selectedIndex: _selected,
          onDestinationSelected: (index) => setState(() => _selected = index),
          children: [
            heading('Projeto Aurora'),
            for (final item in _destinations.take(4)) destination(item),
            if (widget.groups) ...[
              const Divider(indent: GiroTokens.spaceInsetLg, endIndent: GiroTokens.spaceInsetLg),
              heading('Mais', top: GiroTokens.spaceStackXs),
            ],
            for (final (index, item) in _more.indexed)
              destination(item, enabled: !(widget.disabledLast && index == _more.length - 1)),
          ],
        ),
      ),
    );
  }
}

class _NavigationRailDemo extends StatefulWidget {
  const _NavigationRailDemo({required this.count, this.leading = false});

  final int count;
  final bool leading;

  @override
  State<_NavigationRailDemo> createState() => _NavigationRailDemoState();
}

class _NavigationRailDemoState extends State<_NavigationRailDemo> {
  var _selected = 0;

  @override
  Widget build(BuildContext context) {
    final destinations = _destinations.take(widget.count).toList();
    return Row(
      children: [
        NavigationRail(
          selectedIndex: _selected,
          onDestinationSelected: (index) => setState(() => _selected = index),
          leading: widget.leading
              ? const GiroButton.filled(
                  text: 'Novo artefato',
                  icon: Icon(FluentIcons.add_24_regular),
                  iconOnly: true,
                  onPressed: _noop,
                )
              : null,
          destinations: [
            for (final (label, regular, filled) in destinations)
              NavigationRailDestination(icon: Icon(regular), selectedIcon: Icon(filled), label: Text(label)),
          ],
        ),
        const VerticalDivider(width: 1),
        Expanded(child: Center(child: Text(destinations[_selected].$1))),
      ],
    );
  }
}

class _QuantityDemo extends StatefulWidget {
  const _QuantityDemo({
    required this.initial,
    this.sizes = const [GiroSize.lg],
    this.decimal = false,
    this.enabled = true,
  });

  final double initial;

  /// Um campo por tamanho, todos com o mesmo valor.
  final List<GiroSize> sizes;
  final bool decimal;
  final bool enabled;

  @override
  State<_QuantityDemo> createState() => _QuantityDemoState();
}

class _QuantityDemoState extends State<_QuantityDemo> {
  late double _value = widget.initial;

  @override
  Widget build(BuildContext context) {
    final fields = [
      for (final size in widget.sizes)
        GiroQuantity(
          value: _value,
          onChanged: widget.enabled ? (value) => setState(() => _value = value) : null,
          size: size,
          decimal: widget.decimal,
          enabled: widget.enabled,
        ),
    ];
    return fields.length == 1 ? fields.single : _Row(fields);
  }
}

class _RadioDemo extends StatefulWidget {
  const _RadioDemo({required this.initial, this.horizontal = false, this.enabled = true});

  final String initial;
  final bool horizontal;

  /// Com false, o grupo todo fica desabilitado.
  final bool enabled;

  @override
  State<_RadioDemo> createState() => _RadioDemoState();
}

class _RadioDemoState extends State<_RadioDemo> {
  static const _options = [('a', 'Opção A', true), ('b', 'Opção B', true), ('c', 'Desabilitada', false)];

  late String? _value = widget.initial;

  @override
  Widget build(BuildContext context) {
    final disabled = GiroColorScheme.of(context).textDisabled;
    return RadioGroup<String>(
      groupValue: _value,
      onChanged: (value) => setState(() => _value = value),
      child: Flex(
        direction: widget.horizontal ? Axis.horizontal : Axis.vertical,
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: widget.horizontal ? GiroTokens.spaceGapMd : 0,
        children: [
          for (final (value, label, optionEnabled) in _options)
            MergeSemantics(
              child: GestureDetector(
                onTap: widget.enabled && optionEnabled ? () => setState(() => _value = value) : null,
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Radio<String>(value: value, enabled: widget.enabled && optionEnabled),
                    Text(label, style: widget.enabled && optionEnabled ? null : TextStyle(color: disabled)),
                  ],
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// O slider numa largura de campo, com o valor escrito ao lado.
class _SliderDemo extends StatefulWidget {
  const _SliderDemo({this.divisions, this.enabled = true});

  final int? divisions;
  final bool enabled;

  @override
  State<_SliderDemo> createState() => _SliderDemoState();
}

class _SliderDemoState extends State<_SliderDemo> {
  var _value = 40.0;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: AlignmentDirectional.centerStart,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 400),
        child: Row(
          children: [
            Expanded(
              child: Slider(
                value: _value,
                max: 100,
                divisions: widget.divisions,
                label: '${_value.round()}%',
                semanticFormatterCallback: (value) => '${value.round()} por cento',
                onChanged: widget.enabled ? (value) => setState(() => _value = value) : null,
              ),
            ),
            SizedBox(width: GiroTokens.sizeComponent2xl, child: Text('${_value.round()}%')),
          ],
        ),
      ),
    );
  }
}

class _RangeSliderDemo extends StatefulWidget {
  const _RangeSliderDemo();

  @override
  State<_RangeSliderDemo> createState() => _RangeSliderDemoState();
}

class _RangeSliderDemoState extends State<_RangeSliderDemo> {
  var _values = const RangeValues(20, 80);

  @override
  Widget build(BuildContext context) {
    String percent(double value) => '${value.round()}%';
    return Align(
      alignment: AlignmentDirectional.centerStart,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 400),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            RangeSlider(
              values: _values,
              max: 100,
              divisions: 10,
              labels: RangeLabels(percent(_values.start), percent(_values.end)),
              onChanged: (values) => setState(() => _values = values),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: GiroTokens.spaceInsetLg),
              child: Text('De ${percent(_values.start)} a ${percent(_values.end)}'),
            ),
          ],
        ),
      ),
    );
  }
}

class _SwitchDemo extends StatefulWidget {
  const _SwitchDemo({required this.value, this.enabled = true});

  final bool value;
  final bool enabled;

  @override
  State<_SwitchDemo> createState() => _SwitchDemoState();
}

class _SwitchDemoState extends State<_SwitchDemo> {
  late bool _value = widget.value;

  @override
  Widget build(BuildContext context) => Switch(
        value: _value,
        onChanged: widget.enabled ? (value) => setState(() => _value = value) : null,
      );
}

/// As abas com o conteúdo de cada uma embaixo.
class _TabsDemo extends StatelessWidget {
  const _TabsDemo({required this.count, this.scrollable = false, this.icons = false, this.height = 120});

  final int count;
  final bool scrollable;
  final bool icons;
  final double height;

  @override
  Widget build(BuildContext context) {
    final tabs = _tabs.take(count).toList();
    return SizedBox(
      height: height,
      child: DefaultTabController(
        length: count,
        child: Column(
          children: [
            TabBar(
              isScrollable: scrollable,
              tabAlignment: scrollable ? TabAlignment.start : null,
              tabs: [for (final (label, icon) in tabs) Tab(text: label, icon: icons ? Icon(icon) : null)],
            ),
            Expanded(
              child: TabBarView(
                children: [for (final (label, _) in tabs) Center(child: Text('Conteúdo: $label'))],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Um ToggleButton: o SegmentedButton com o tema do Giro. Segmentos: valor, texto, ícone e se
/// está habilitado. Com um segmento só, liga e desliga.
class _ToggleDemo extends StatefulWidget {
  const _ToggleDemo({
    required this.segments,
    required this.initial,
    this.multiple = false,
    this.emptyAllowed = true,
  });

  final List<(String, String, IconData?, bool)> segments;
  final Set<String> initial;
  final bool multiple;
  final bool emptyAllowed;

  @override
  State<_ToggleDemo> createState() => _ToggleDemoState();
}

class _ToggleDemoState extends State<_ToggleDemo> {
  late Set<String> _selected = widget.initial;

  @override
  Widget build(BuildContext context) {
    return SegmentedButton<String>(
      segments: [
        for (final (value, label, icon, enabled) in widget.segments)
          ButtonSegment(value: value, label: Text(label), icon: icon == null ? null : Icon(icon), enabled: enabled),
      ],
      selected: _selected,
      multiSelectionEnabled: widget.multiple,
      emptySelectionAllowed: widget.emptyAllowed,
      showSelectedIcon: false,
      onSelectionChanged: (selected) => setState(() => _selected = selected),
    );
  }
}

/* ------------------------------------------------------------------ */
/* Table                                                               */
/* ------------------------------------------------------------------ */

/// Largura mínima das tabelas: abaixo dela, a tabela rola de lado.
const double _tableMinWidth = 720;

/// A tabela na largura toda; numa área estreita, na largura mínima, rolando de lado.
class _TableWidth extends StatelessWidget {
  const _TableWidth({required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
        builder: (context, constraints) => constraints.maxWidth >= _tableMinWidth
            ? child
            : SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: SizedBox(width: _tableMinWidth, child: child),
              ),
      );
}

const _tableColumns = ['Criação', 'Projeto', 'Etapa', 'Situação'];

class _StatusChip extends StatelessWidget {
  const _StatusChip(this.status);

  final String status;

  @override
  Widget build(BuildContext context) {
    final spec = GiroChipsSpec.of(context);
    return Chip(
      label: Text(status),
      backgroundColor: switch (status) {
        'Aprovado' => spec.backgroundSuccess,
        'Descartado' => spec.backgroundAlert,
        'Em revisão' => spec.backgroundBrand,
        _ => spec.backgroundDefault,
      },
    );
  }
}

/// A tabela com busca e filtros em cima, seleção, ordem pelo projeto e paginação embaixo.
class _ArtifactTableDemo extends StatefulWidget {
  const _ArtifactTableDemo();

  @override
  State<_ArtifactTableDemo> createState() => _ArtifactTableDemoState();
}

class _ArtifactTableDemoState extends State<_ArtifactTableDemo> {
  String _search = '';
  List<String> _status = const [];
  DateTime? _date;
  final _selected = <int>{};
  bool _ascending = true;
  int _page = 1;
  int _pageSize = 10;

  @override
  Widget build(BuildContext context) {
    final query = _search.trim().toLowerCase();
    final rows = [
      for (final (id, artifact) in _artifacts.indexed)
        if (artifact.projeto.toLowerCase().contains(query) &&
            (_status.isEmpty || _status.contains(_statusIds[artifact.situacao])))
          (id, artifact),
    ]..sort((a, b) => _ascending ? a.$2.projeto.compareTo(b.$2.projeto) : b.$2.projeto.compareTo(a.$2.projeto));
    final pages = (rows.length / _pageSize).ceil();
    final page = pages == 0 ? 1 : _page.clamp(1, pages);

    final table = DataTable(
      sortColumnIndex: 1,
      sortAscending: _ascending,
      columns: [
        for (final (index, label) in _tableColumns.indexed)
          DataColumn(
            label: Text(label),
            onSort: index == 1 ? (_, ascending) => setState(() => _ascending = ascending) : null,
          ),
      ],
      rows: [
        for (final (id, artifact) in rows.skip((page - 1) * _pageSize).take(_pageSize))
          DataRow(
            selected: _selected.contains(id),
            onSelectChanged: (on) => setState(() => on == true ? _selected.add(id) : _selected.remove(id)),
            cells: [
              DataCell(Text(artifact.criacao)),
              DataCell(Text(artifact.projeto)),
              DataCell(Text(artifact.etapa)),
              DataCell(_StatusChip(artifact.situacao)),
            ],
          ),
      ],
    );

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: GiroTableSpec.headerGap,
      children: [
        Wrap(
          spacing: GiroTableSpec.headerGap,
          runSpacing: GiroTableSpec.headerGap,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            _field(
              GiroSearch(
                placeholder: 'Buscar artefatos',
                onSearch: (value) => setState(() {
                  _search = value;
                  _page = 1;
                }),
              ),
            ),
            GiroFilter(
              text: 'Situação',
              type: GiroFilterType.multiple,
              items: _statusFilterItems,
              selectedIds: _status,
              onApply: (ids) => setState(() {
                _status = ids;
                _page = 1;
              }),
            ),
            GiroFilter(
              text: 'Data de criação',
              type: GiroFilterType.calendar,
              selectedDate: _date,
              onDateSelect: (date) => setState(() => _date = date),
              onClearDate: () => setState(() => _date = null),
            ),
          ],
        ),
        _TableWidth(
          child: GiroTablePagination(
            table: table,
            totalItems: rows.length,
            page: page,
            pageSize: _pageSize,
            pageSizeOptions: const [10, 25],
            onPageChange: (value) => setState(() => _page = value),
            onPageSizeChange: (value) => setState(() {
              _pageSize = value;
              _page = 1;
            }),
          ),
        ),
      ],
    );
  }
}

/// Carregando: as linhas com blocos no lugar do texto, nas cores do esqueleto da tabela.
class _LoadingTable extends StatelessWidget {
  const _LoadingTable();

  @override
  Widget build(BuildContext context) {
    final spec = GiroTableSpec.of(context);
    final bone = DecoratedBox(
      decoration: BoxDecoration(
        color: spec.skeletonBase,
        borderRadius: BorderRadius.circular(GiroTokens.radiusXs),
      ),
      child: const SizedBox(width: 96, height: GiroTokens.sizeIconXs),
    );
    return Semantics(
      label: 'Carregando',
      child: _TableWidth(
        child: ClipRRect(
          borderRadius: BorderRadius.circular(GiroTableSpec.radius),
          child: DataTable(
            columns: [for (final label in _tableColumns) DataColumn(label: Text(label))],
            rows: [
              for (var i = 0; i < 3; i++) DataRow(cells: [for (final _ in _tableColumns) DataCell(bone)]),
            ],
          ),
        ),
      ),
    );
  }
}

/// Vazia: o cabeçalho da tabela e, embaixo, o aviso com o ícone, nos valores `empty*`.
class _EmptyTable extends StatelessWidget {
  const _EmptyTable();

  @override
  Widget build(BuildContext context) {
    final spec = GiroTableSpec.of(context);
    final theme = Theme.of(context);
    final colors = GiroColorScheme.of(context);
    const radius = Radius.circular(GiroTableSpec.radius);
    final side = BorderSide(color: spec.border, width: GiroTableSpec.borderWidth);

    return _TableWidth(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ClipRRect(
            borderRadius: const BorderRadius.vertical(top: radius),
            child: Theme(
              data: theme.copyWith(
                dataTableTheme: theme.dataTableTheme.copyWith(
                  decoration: BoxDecoration(
                    color: spec.background,
                    borderRadius: const BorderRadius.vertical(top: radius),
                    border: Border.fromBorderSide(side),
                  ),
                ),
              ),
              child: DataTable(
                columns: [for (final label in _tableColumns) DataColumn(label: Text(label))],
                rows: const [],
              ),
            ),
          ),
          DecoratedBox(
            decoration: BoxDecoration(
              color: spec.background,
              borderRadius: const BorderRadius.vertical(bottom: radius),
              border: Border(left: side, right: side, bottom: side),
            ),
            child: Padding(
              padding: const EdgeInsets.all(GiroTableSpec.emptyPadding),
              child: Column(
                spacing: GiroTableSpec.emptyGap,
                children: [
                  DecoratedBox(
                    decoration: BoxDecoration(
                      color: spec.emptyIconBackground,
                      borderRadius: BorderRadius.circular(GiroTableSpec.emptyIconRadius),
                    ),
                    child: Padding(
                      padding: const EdgeInsets.all(GiroTokens.spaceInsetSm),
                      child: Icon(FluentIcons.document_24_regular, color: spec.emptyIconColor),
                    ),
                  ),
                  Text(
                    'Nenhum artefato',
                    textAlign: TextAlign.center,
                    style: theme.textTheme.titleLarge?.copyWith(
                      fontSize: GiroTableSpec.emptyTitleFontSize,
                      fontWeight: GiroTableSpec.emptyTitleFontWeight,
                      color: spec.color,
                    ),
                  ),
                  Text(
                    'Crie um artefato para começar.',
                    textAlign: TextAlign.center,
                    style: theme.textTheme.bodyLarge?.copyWith(
                      fontSize: GiroTableSpec.emptyCaptionFontSize,
                      fontWeight: GiroTableSpec.emptyCaptionFontWeight,
                      color: colors.textSecondary,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
