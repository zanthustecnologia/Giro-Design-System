import {
  Add16Regular,
  Alert20Regular,
  ArrowDownload16Regular,
  Delete16Regular,
  Edit16Regular,
  Filter16Regular,
  Grid16Regular,
  Info16Regular,
  MoreHorizontal16Regular,
  Person20Regular,
  Star16Regular,
  TextBulletListLtr16Regular,
  UsbPlug20Regular,
} from '@fluentui/react-icons';
import {
  Avatar,
  Badge,
  Button,
  Calendar,
  Callout,
  Card,
  Checkbox,
  Chips,
  Container,
  DatePicker,
  Dialog,
  Drawer,
  FileUpload,
  Filter,
  ListItem,
  Menu,
  Modal,
  Popover,
  Quantity,
  Radio,
  Search,
  Select,
  Switch,
  TableV2,
  TextArea,
  TextField,
  ToastContainer,
  ToastProvider,
  ToggleButton,
  Tooltip,
  VerificationCode,
  VirtualKeyboard,
  createTableColumnHelper,
  useToast,
} from '@giro-ds/react';
import React, { useEffect, useMemo, useRef, useState } from 'react';

import { applyBrand, isValidBrand, readBrand } from '../../lib/brand';
import BrandPanel from './BrandPanel';
import BrandSample from './BrandSample';
import FlutterList, { FLUTTER_SECTIONS } from './FlutterList';

/* ------------------------------------------------------------------ */
/* Estrutura da página                                                 */
/* ------------------------------------------------------------------ */

class SectionBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <pre className="pg-sectionError">
          Erro ao renderizar:{' '}
          {String(this.state.error.message || this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}

function Section({ name, children }) {
  return (
    <section className="pg-component" id={name}>
      <h2 className="pg-componentName">{name}</h2>
      <SectionBoundary>{children}</SectionBoundary>
    </section>
  );
}

function Variant({ name, children, column = false }) {
  return (
    <div className="pg-variant">
      <h3 className="pg-variantName">{name}</h3>
      <div className={column ? 'pg-variantBody pg-isColumn' : 'pg-variantBody'}>
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dados de exemplo                                                    */
/* ------------------------------------------------------------------ */

const selectItems = [
  { text: 'Projeto Aurora', value: 'aurora' },
  { text: 'Projeto Brisa', value: 'brisa' },
  { text: 'Projeto Cais', value: 'cais' },
];

const selectIconItems = [
  { text: 'Favoritos', value: 'fav', icon: <Star16Regular /> },
  { text: 'Editar', value: 'edit', icon: <Edit16Regular /> },
  { text: 'Excluir', value: 'del', icon: <Delete16Regular /> },
];

const filterItems = [
  { id: 'rascunho', text: 'Rascunho' },
  { id: 'revisao', text: 'Em revisão', subText: 'Aguardando comentários' },
  { id: 'aprovado', text: 'Aprovado' },
  { id: 'arquivado', text: 'Arquivado', disabled: true },
];

const menuItems = [
  { id: '1', text: 'Ver detalhes', value: '1' },
  { id: '2', text: 'Editar', subText: 'Altera os dados', value: '2' },
  { id: '3', text: 'Desativado', value: '3', disabled: true },
];

const menuIconItems = [
  { id: '1', text: 'Exportar', icon: <ArrowDownload16Regular />, value: '1' },
  { id: '2', text: 'Editar', icon: <Edit16Regular />, value: '2' },
  { id: '3', text: 'Excluir', icon: <Delete16Regular />, value: '3' },
];

const radioItems = [
  { value: 'a', label: 'Opção A' },
  { value: 'b', label: 'Opção B' },
  { value: 'c', label: 'Desabilitada', disabled: true },
];

const statusVariant = {
  Rascunho: 'neutral',
  Aprovado: 'success',
  Descartado: 'alert',
  'Em revisão': 'brand',
};

const tableData = [
  {
    id: 1,
    criacao: '18/11/2026 12:59',
    projeto: 'Projeto Aurora',
    etapa: 'Wireframe',
    situacao: 'Rascunho',
  },
  {
    id: 2,
    criacao: '18/11/2026 12:55',
    projeto: 'Projeto Brisa',
    etapa: 'Protótipo',
    situacao: 'Aprovado',
  },
  {
    id: 3,
    criacao: '17/11/2026 15:06',
    projeto: 'Projeto Cais',
    etapa: 'Wireframe',
    situacao: 'Descartado',
  },
  {
    id: 4,
    criacao: '16/11/2026 12:09',
    projeto: 'Projeto Aurora',
    etapa: 'Interface',
    situacao: 'Em revisão',
  },
];

const col = createTableColumnHelper();
const tableColumns = [
  col.accessor('criacao', {
    header: 'Criação',
    cell: (info) => info.getValue(),
  }),
  col.accessor('projeto', { header: 'Projeto', cell: (info) => info.getValue() }),
  col.accessor('etapa', {
    header: 'Etapa',
    cell: (info) => info.getValue(),
  }),
  col.accessor('situacao', {
    header: 'Situação',
    cell: (info) => (
      <Chips variant={statusVariant[info.getValue()]}>{info.getValue()}</Chips>
    ),
  }),
];

/* ------------------------------------------------------------------ */
/* Componentes com estado                                              */
/* ------------------------------------------------------------------ */

function ToastButtons() {
  const { showToast } = useToast();
  return (
    <>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Mensagem informativa.',
            iconType: 'Info',
            automaticClose: false,
          })
        }
      >
        Info
      </Button>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Arquivo exportado com sucesso.',
            iconType: 'Success',
            automaticClose: false,
          })
        }
      >
        Sucesso
      </Button>
      <Button
        variant="outlined"
        onClick={() =>
          showToast({
            title: 'Não foi possível salvar.',
            iconType: 'Alert',
            automaticClose: false,
          })
        }
      >
        Alerta
      </Button>
    </>
  );
}

function Overlays() {
  const [dialog, setDialog] = useState(false);
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);

  return (
    <>
      <Section name="Dialog">
        <Variant name="Padrão">
          <Button onClick={() => setDialog(true)}>Abrir dialog</Button>
          <Dialog
            show={dialog}
            title="Descartar artefato?"
            bodyContent="Essa ação não pode ser desfeita."
            textPrimaryAction="Descartar artefato"
            textSecondaryAction="Voltar"
            onPrimaryAction={() => setDialog(false)}
            onSecondaryAction={() => setDialog(false)}
          />
        </Variant>
      </Section>

      <Section name="Modal">
        <Variant name="Com rodapé">
          <Button onClick={() => setModal(true)}>Abrir modal</Button>
          <Modal
            isOpen={modal}
            onClose={() => setModal(false)}
            title="Importar ícones"
            footer={
              <>
                <Button variant="outlined" onClick={() => setModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setModal(false)}>Importar</Button>
              </>
            }
          >
            <div className="pg-stack">
              <TextField label="Nome do conjunto" placeholder="Ícones de navegação" />
              <FileUpload
                description="Arraste o arquivo ou clique para selecionar"
                accept=".svg"
              />
            </div>
          </Modal>
        </Variant>
      </Section>

      <Section name="Drawer">
        <Variant name="Com rodapé">
          <Button onClick={() => setDrawer(true)}>Abrir drawer</Button>
          <Drawer
            isOpen={drawer}
            onClose={() => setDrawer(false)}
            title="Detalhes do artefato"
            footer={<Button onClick={() => setDrawer(false)}>Fechar</Button>}
          >
            <div className="pg-stack">
              <TextField label="Projeto" value="Projeto Aurora" readOnly />
              <Select
                variant="text"
                label="Situação"
                items={selectItems}
                placeholder="Selecione"
              />
              <Callout
                variant="brand"
                text="As telas serão exportadas em segundo plano."
              />
            </div>
          </Drawer>
        </Variant>
      </Section>
    </>
  );
}

function Table() {
  const [search, setSearch] = useState('');
  const data = useMemo(
    () =>
      tableData.filter((row) =>
        row.projeto.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <Section name="TableV2">
      <Variant name="Com busca, filtros, seleção e paginação" column>
        <TableV2
          columns={tableColumns}
          data={data}
          enableSorting
          rowSelection={{}}
          header={{
            searchPlaceholder: 'Buscar artefatos',
            onSearchChange: setSearch,
            filterItems: [
              {
                id: 'situacao',
                buttonText: 'Situação',
                type: 'multiple',
                items: filterItems,
              },
              {
                id: 'data',
                buttonText: 'Data de criação',
                type: 'calendar',
                locale: 'pt-br',
              },
            ],
          }}
          footer={{
            totalItems: data.length,
            defaultPageSize: 10,
            pageSizeOptions: [10, 25],
          }}
        />
      </Variant>
      <Variant name="Carregando" column>
        <TableV2 columns={tableColumns} data={[]} loading />
      </Variant>
      <Variant name="Vazia" column>
        <TableV2
          columns={tableColumns}
          data={[]}
          emptyTitle="Nenhum artefato"
          emptyText="Crie um artefato para começar."
        />
      </Variant>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

const SECTIONS = [
  'Avatar',
  'Badge',
  'Button',
  'Calendar',
  'Callout',
  'Card',
  'Checkbox',
  'Chips',
  'Container',
  'DatePicker',
  'Dialog',
  'Drawer',
  'FileUpload',
  'Filter',
  'ListItem',
  'Menu',
  'Modal',
  'Popover',
  'Quantity',
  'Radio',
  'Search',
  'Select',
  'Switch',
  'TableV2',
  'TextArea',
  'TextField',
  'Toast',
  'ToggleButton',
  'Tooltip',
  'VerificationCode',
  'VirtualKeyboard',
];

/**
 * Página /temas do Hub: a marca do produto num painel ao lado (cada mudança já vale no Hub
 * inteiro e fica salva no navegador), uma amostra nos temas claro e escuro lado a lado e
 * todos os componentes do Giro no tema do Hub.
 */
/** children: a trilha de navegação do Hub (Breadcrumb.astro), no topo da introdução. */
export default function Playground({ children }) {
  const [brand, setBrand] = useState(readBrand);
  const [fontError, setFontError] = useState(false);
  const [quantity, setQuantity] = useState(2);

  // Salva sozinho: cada mudança válida já é aplicada (a inválida espera a correção).
  useEffect(() => {
    if (!isValidBrand(brand)) return;
    setFontError(false);
    applyBrand(brand, () => setFontError(true));
  }, [brand]);

  const [range, setRange] = useState({
    from: new Date(2026, 10, 10),
    to: new Date(2026, 10, 14),
  });
  const [single, setSingle] = useState(new Date(2026, 10, 18));

  // A lista mostra os componentes React (o padrão) ou os do Flutter, num quadro do Widgetbook.
  const [platform, setPlatform] = useState('react');
  const flutterRef = useRef(null);

  const goTo = (name) => {
    if (platform === 'flutter') {
      flutterRef.current?.jump(name);
      return;
    }
    document.getElementById(name)?.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${name}`);
  };

  return (
    <ToastProvider maxToasts={5}>
      <main className="pg">
        <header className="pg-intro">
          {children}
          <h1 className="pg-title">Playground de temas e marca</h1>
          <p className="pg-text">
            Monte a marca do seu produto no painel: escolha as cores e a fonte, e o Giro gera os tons, confere o
            contraste e entrega o brand.css. A marca fica salva neste navegador e vale no Hub inteiro. As regras estão
            em{' '}
            <a className="pg-link" href="/fundamentos/temas">
              Fundamentos: Temas e marca
            </a>
            .
          </p>
        </header>

        <div className="pg-layout">
          <BrandPanel brand={brand} fontError={fontError} onChange={setBrand} />

          <div className="pg-content">
            <BrandSample brand={brand} />

            <div className="pg-jump">
              <div className="pg-jumpHead">
                <h2 className="pg-jumpTitle">Componentes</h2>
                <ToggleButton
                  mode="combined"
                  selectionType="single"
                  requireSelection
                  size="sm"
                  aria-label="Plataforma"
                  value={platform}
                  onValueChange={setPlatform}
                  items={[
                    { value: 'react', label: 'React' },
                    { value: 'flutter', label: 'Flutter' },
                  ]}
                />
              </div>
              <div className="pg-jumpField">
                <Select
                  key={platform}
                  variant="text"
                  search
                  aria-label="Ir para o componente"
                  placeholder="Ir para o componente"
                  items={(platform === 'flutter' ? FLUTTER_SECTIONS : SECTIONS).map((name) => ({ text: name, value: name }))}
                  onValueChange={goTo}
                />
              </div>
            </div>

              {platform === 'flutter' ? (
                <FlutterList ref={flutterRef} />
              ) : (
                <>
              <Section name="Avatar">
                <Variant name="Ícone">
                  <Avatar size="sm" icon={<Person20Regular />} />
                  <Avatar size="lg" icon={<Person20Regular />} />
                </Variant>
                <Variant name="Texto">
                  <Avatar size="sm" text="FJ" />
                  <Avatar size="lg" text="FJ" />
                </Variant>
              </Section>

              <Section name="Badge">
                <Variant name="Sobreposto">
                  <Badge badgeValue={3}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      ariaLabel="Notificações"
                    />
                  </Badge>
                  <Badge badgeValue={120}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      ariaLabel="Notificações"
                    />
                  </Badge>
                  <Badge badgeValue={null}>
                    <Button
                      variant="outlined"
                      iconOnly
                      icon={<Alert20Regular />}
                      ariaLabel="Notificações"
                    />
                  </Badge>
                </Variant>
                <Variant name="Inline">
                  <Badge badgeValue={3} />
                  <Badge badgeValue="+5" />
                  <Badge badgeValue={null} />
                  <Badge badgeValue={3} filterVariant />
                </Variant>
              </Section>

              <Section name="Button">
                {['filled', 'outlined', 'text'].map((variant) => (
                  <Variant key={variant} name={variant}>
                    <Button variant={variant} size="lg">
                      Grande
                    </Button>
                    <Button variant={variant} size="sm">
                      Pequeno
                    </Button>
                    <Button variant={variant} icon={<Add16Regular />}>
                      Com ícone
                    </Button>
                    <Button
                      variant={variant}
                      icon={<Add16Regular />}
                      iconPosition="right"
                    >
                      Ícone à direita
                    </Button>
                    <Button
                      variant={variant}
                      iconOnly
                      icon={<Add16Regular />}
                      ariaLabel="Adicionar"
                    />
                    <Button variant={variant} loading>
                      Carregando
                    </Button>
                    <Button variant={variant} disabled>
                      Desabilitado
                    </Button>
                  </Variant>
                ))}
                <Variant name="Com tooltip">
                  <Button
                    tooltipText="Cria um artefato"
                    icon={<Add16Regular />}
                  >
                    Novo artefato
                  </Button>
                </Variant>
              </Section>

              <Section name="Calendar">
                <Variant name="single">
                  <Calendar
                    mode="single"
                    selected={single}
                    onDaySelect={setSingle}
                    defaultMonth={new Date(2026, 10, 1)}
                    locale="pt-br"
                  />
                </Variant>
                <Variant name="range">
                  <Calendar
                    mode="range"
                    selectedRange={range}
                    onRangeSelect={setRange}
                    defaultMonth={new Date(2026, 10, 1)}
                    locale="pt-br"
                  />
                </Variant>
              </Section>

              <Section name="Callout">
                {['neutral', 'brand', 'success', 'alert'].map((variant) => (
                  <Variant key={variant} name={variant} column>
                    <Callout
                      variant={variant}
                      title="Título do aviso"
                      text="Texto de apoio do callout."
                      icon={<Info16Regular />}
                    />
                    <Callout
                      variant={variant}
                      text="Sem título, com botão de fechar."
                      dismiss
                      onDismiss={() => {}}
                    />
                  </Variant>
                ))}
              </Section>

              <Section name="Card">
                <Variant name="Padrão">
                  <Card>
                    <div className="pg-cardBody">Card padrão</div>
                  </Card>
                </Variant>
                <Variant name="Hoverable">
                  <Card hoverable>
                    <div className="pg-cardBody">Passe o mouse</div>
                  </Card>
                </Variant>
                <Variant name="Raios">
                  {[4, 8, 16, 24].map((radius) => (
                    <Card key={radius} borderRadius={radius}>
                      <div className="pg-cardBody">raio {radius}</div>
                    </Card>
                  ))}
                </Variant>
              </Section>

              <Section name="Checkbox">
                <Variant name="Estados">
                  <Checkbox label="Desmarcado" />
                  <Checkbox label="Marcado" defaultChecked />
                  <Checkbox label="Indeterminado" indeterminate />
                  <Checkbox label="Desabilitado" disabled />
                  <Checkbox
                    label="Marcado desabilitado"
                    defaultChecked
                    disabled
                  />
                </Variant>
              </Section>

              <Section name="Chips">
                {['neutral', 'brand', 'success', 'alert'].map((variant) => (
                  <Variant key={variant} name={variant}>
                    <Chips variant={variant}>Rascunho</Chips>
                    <Chips variant={variant} leftIcon={<Star16Regular />}>
                      Com ícone
                    </Chips>
                    <Chips variant={variant} disabled>
                      Desabilitado
                    </Chips>
                  </Variant>
                ))}
              </Section>

              <Section name="Container">
                <Variant name="Padrão" column>
                  <Container>
                    <div className="pg-containerDemo">
                      Conteúdo dentro do Container (padding lateral responsivo)
                    </div>
                  </Container>
                </Variant>
              </Section>

              <Section name="DatePicker">
                <Variant name="Estados">
                  <DatePicker label="Data inicial" required locale="pt-br" />
                  <DatePicker
                    label="Com ajuda"
                    helperText="Formato DD/MM/AAAA"
                    locale="pt-br"
                  />
                  <DatePicker
                    label="Com erro"
                    error="Data inválida"
                    locale="pt-br"
                  />
                  <DatePicker label="Desabilitado" disabled locale="pt-br" />
                </Variant>
              </Section>

              <Overlays />

              <Section name="FileUpload">
                <Variant name="Padrão" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    helperText="SVG até 5 MB"
                    accept=".svg"
                  />
                </Variant>
                <Variant name="Erro" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    error
                    errorMessage="Arquivo inválido"
                  />
                </Variant>
                <Variant name="Desabilitado" column>
                  <FileUpload
                    description="Arraste o arquivo ou clique para selecionar"
                    disabled
                  />
                </Variant>
              </Section>

              <Section name="Filter">
                <Variant name="single / multiple / calendar">
                  <Filter
                    type="single"
                    items={filterItems}
                    buttonText="Situação"
                    variant="outlined"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="Situações"
                    variant="outlined"
                    enableSearch
                  />
                  <Filter
                    type="calendar"
                    buttonText="Data de criação"
                    variant="outlined"
                    locale="pt-br"
                  />
                </Variant>
                <Variant name="Variantes de botão">
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="filled"
                    variant="filled"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="text"
                    variant="text"
                  />
                  <Filter
                    type="multiple"
                    items={filterItems}
                    buttonText="Desabilitado"
                    disabled
                  />
                </Variant>
                <Variant name="combined (drawer)">
                  <Filter
                    mode="combined"
                    title="Filtros"
                    buttonText="Filtros"
                    icon={<Filter16Regular />}
                    appliedFilterCount={2}
                  >
                    <div className="pg-stack">
                      <Checkbox label="Somente abertos" defaultChecked />
                      <Select
                        variant="text"
                        label="Projeto"
                        items={selectItems}
                        placeholder="Selecione"
                      />
                    </div>
                  </Filter>
                </Variant>
              </Section>

              <Section name="ListItem">
                <Variant name="text / checkbox / icon">
                  <ul className="pg-list">
                    <ListItem variant="text" text="Texto" subText="Subtexto" />
                    <ListItem variant="text" text="Selecionado" selected />
                    <ListItem variant="text" text="Desabilitado" disabled />
                  </ul>
                  <ul className="pg-list">
                    <ListItem variant="checkbox" text="Marcado" checked />
                    <ListItem variant="checkbox" text="Desmarcado" />
                    <ListItem variant="checkbox" text="Desabilitado" disabled />
                  </ul>
                  <ul className="pg-list">
                    <ListItem
                      variant="icon"
                      icon={<UsbPlug20Regular />}
                      text="Com ícone"
                      subText="Subtexto"
                    />
                    <ListItem
                      variant="icon"
                      icon={<UsbPlug20Regular />}
                      text="Expansível"
                      defaultExpanded
                    >
                      <ListItem variant="text" text="Filho A" />
                      <ListItem variant="text" text="Filho B" />
                    </ListItem>
                  </ul>
                </Variant>
              </Section>

              <Section name="Menu">
                <Variant name="text / icon / com busca">
                  <Menu items={menuItems}>
                    <Button
                      variant="text"
                      iconOnly
                      icon={<MoreHorizontal16Regular />}
                      ariaLabel="Ações"
                    />
                  </Menu>
                  <Menu items={menuIconItems} type="icon">
                    <Button
                      variant="outlined"
                      icon={<MoreHorizontal16Regular />}
                    >
                      Com ícones
                    </Button>
                  </Menu>
                  <Menu items={menuItems} search>
                    <Button variant="outlined">Com busca</Button>
                  </Menu>
                </Variant>
              </Section>

              <Section name="Popover">
                <Variant name="Com e sem seta">
                  <Popover
                    trigger={
                      <Button variant="outlined" icon={<Info16Regular />}>
                        Com seta
                      </Button>
                    }
                    content={
                      <div className="pg-popoverBody">Conteúdo do popover.</div>
                    }
                    showArrow
                  />
                  <Popover
                    trigger={<Button variant="outlined">Sem seta</Button>}
                    content={
                      <div className="pg-popoverBody">Conteúdo do popover.</div>
                    }
                  />
                </Variant>
              </Section>

              <Section name="Quantity">
                <Variant name="Tamanhos">
                  <Quantity size="sm" value={quantity} onChange={setQuantity} />
                  <Quantity size="lg" value={quantity} onChange={setQuantity} />
                </Variant>
                <Variant name="Decimal / Desabilitado">
                  <Quantity decimal decimalPlaces={2} value={1.5} />
                  <Quantity disabled value={1} />
                </Variant>
              </Section>

              <Section name="Radio">
                <Variant name="Vertical">
                  <Radio items={radioItems} defaultValue="a" />
                </Variant>
                <Variant name="Horizontal / Grupo desabilitado">
                  <Radio
                    items={radioItems}
                    defaultValue="b"
                    orientation="horizontal"
                  />
                  <Radio items={radioItems} defaultValue="a" disabled />
                </Variant>
              </Section>

              <Section name="Search">
                <Variant name="Estados">
                  <Search placeholder="Buscar artefatos" />
                  <Search placeholder="Desabilitado" disabled />
                </Variant>
              </Section>

              <Section name="Select">
                <Variant name="text / icon / checkbox">
                  <Select
                    variant="text"
                    label="Projeto"
                    items={selectItems}
                    placeholder="Selecionar projeto"
                    required
                  />
                  <Select
                    variant="icon"
                    label="Ação"
                    items={selectIconItems}
                    placeholder="Selecionar ação"
                  />
                  <Select
                    variant="checkbox"
                    multiple
                    search
                    label="Projetos"
                    items={selectItems}
                    placeholder="Selecionar projetos"
                  />
                </Variant>
                <Variant name="Ajuda / Erro / Desabilitado">
                  <Select
                    variant="text"
                    label="Com ajuda"
                    helperText="Texto de ajuda"
                    items={selectItems}
                    placeholder="Selecione"
                  />
                  <Select
                    variant="text"
                    label="Com erro"
                    error
                    errorMessage="Campo obrigatório"
                    items={selectItems}
                    placeholder="Selecione"
                  />
                  <Select
                    variant="text"
                    label="Desabilitado"
                    disabled
                    items={selectItems}
                    placeholder="Selecione"
                  />
                </Variant>
              </Section>

              <Section name="Switch">
                <Variant name="Estados">
                  <Switch />
                  <Switch defaultChecked />
                  <Switch disabled />
                  <Switch defaultChecked disabled />
                </Variant>
              </Section>

              <Table />

              <Section name="TextArea">
                <Variant name="Estados">
                  <TextArea
                    label="Observação"
                    placeholder="Digite aqui"
                    helperText="Texto de ajuda"
                    charCount
                    maxLength={200}
                  />
                  <TextArea
                    label="Com erro"
                    error
                    errorMessage="Campo obrigatório"
                  />
                  <TextArea
                    label="Desabilitado"
                    disabled
                    value="Somente leitura"
                  />
                </Variant>
              </Section>

              <Section name="TextField">
                <Variant name="Estados">
                  <TextField label="Nome da tela" placeholder="Ex.: Cadastro" required />
                  <TextField
                    label="Com ajuda"
                    placeholder="Documentos"
                    helperText="Separe por vírgula"
                  />
                  <TextField
                    label="Com erro"
                    value="abc"
                    error
                    errorMessage="Valor inválido"
                  />
                  <TextField label="Desabilitado" value="Bloqueado" disabled />
                </Variant>
                <Variant name="Com ícone / Senha / Tooltip">
                  <TextField
                    label="Com ícone"
                    placeholder="Buscar"
                    icon={<Star16Regular />}
                  />
                  <TextField label="Senha" type="password" value="segredo" />
                  <TextField
                    label="Com tooltip"
                    tooltipText="Explicação do campo"
                    placeholder="Passe o mouse no ícone"
                  />
                </Variant>
              </Section>

              <Section name="Toast">
                <Variant name="Info / Sucesso / Alerta">
                  <ToastButtons />
                </Variant>
              </Section>

              <Section name="ToggleButton">
                <Variant name="simple">
                  <ToggleButton mode="simple" label="Desmarcado" />
                  <ToggleButton mode="simple" label="Marcado" defaultPressed />
                  <ToggleButton
                    mode="simple"
                    label="Com ícone"
                    icon={<Star16Regular />}
                  />
                  <ToggleButton mode="simple" label="Desabilitado" disabled />
                </Variant>
                <Variant name="combined">
                  <ToggleButton
                    mode="combined"
                    defaultValue="lista"
                    items={[
                      {
                        value: 'lista',
                        label: 'Lista',
                        icon: <TextBulletListLtr16Regular />,
                      },
                      {
                        value: 'grade',
                        label: 'Grade',
                        icon: <Grid16Regular />,
                      },
                      { value: 'off', label: 'Desabilitado', disabled: true },
                    ]}
                  />
                  <ToggleButton
                    mode="combined"
                    selectionType="multiple"
                    defaultValue={['a']}
                    items={[
                      { value: 'a', label: 'A' },
                      { value: 'b', label: 'B' },
                      { value: 'c', label: 'C' },
                    ]}
                  />
                </Variant>
              </Section>

              <Section name="Tooltip">
                <Variant name="Lados">
                  {['top', 'right', 'bottom', 'left'].map((side) => (
                    <Tooltip key={side} text={`Tooltip ${side}`} side={side}>
                      <Button variant="outlined">{side}</Button>
                    </Tooltip>
                  ))}
                </Variant>
              </Section>

              <Section name="VerificationCode">
                <Variant name="Padrão / Erro / Desabilitado" column>
                  <VerificationCode length={6} defaultValue="123" />
                  <VerificationCode
                    length={6}
                    defaultValue="123456"
                    hasError
                    errorMessage="Código inválido"
                  />
                  <VerificationCode length={6} disabled />
                </Variant>
              </Section>

              <Section name="VirtualKeyboard">
                <Variant name="fixed · default" column>
                  <VirtualKeyboard
                    variant="fixed"
                    type="default"
                    placeholder="Digite"
                  />
                </Variant>
                <Variant name="fixed · numeric" column>
                  <VirtualKeyboard
                    variant="fixed"
                    type="numeric"
                    placeholder="Quantidade"
                  />
                </Variant>
              </Section>
                </>
              )}
            </div>
        </div>
      </main>

      <ToastContainer />
    </ToastProvider>
  );
}
