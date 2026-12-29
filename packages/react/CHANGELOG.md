# @giro-ds/react

## [12.8.1] - 2026-11-10

### Correções

- **TableV2:** o foco de menus e botões dentro das células não é mais cortado.
- **TableV2:** `Checkbox` e `Quantity` voltam ao layout certo dentro das células.
- **Toast:** fica mais largo (de 329 a 532 px) e tem a mesma altura mínima em todas as telas.
- **TextField:** as mensagens de erro de `type="tel"` e `type="email"` passam a ser "Digite um telefone válido" e "Digite um e-mail válido".
- **Modal e Drawer:** o conteúdo não desalinha mais quando a barra de rolagem aparece depois de abrir.

## [12.8.0] - 2026-10-28

### Novidades

- **TextField:** `type="tel"` aplica a máscara e valida telefone brasileiro, com 10 ou 11 dígitos.
- **TextField:** `type="email"`, `"url"` e `"number"` validam o formato do que é digitado.

### Correções

- **TextField:** o texto digitado não some mais ao clicar fora do campo depois de um erro.
- **TextField:** o `helperText` usa a cor de desabilitado quando o campo está desabilitado.
- **DatePicker:** a digitação da data não é mais atrapalhada pela máscara de telefone do `TextField`.
- **Dialog, Drawer e Modal:** com mais de um aberto ao mesmo tempo, o último aberto fica por cima.
- **Modal:** o conteúdo do corpo rolável não desalinha mais com a barra de rolagem.

## [12.7.0] - 2026-10-22

### Novidades

- **DatePicker:** adiciona a prop `showCalendar`, que controla a abertura do calendário.
- **DatePicker:** mostra uma mensagem de erro quando a data fica fora de `minDate` e `maxDate`.
- **Quantity:** adiciona a prop `decimalSeparator` (`','` ou `'.'`).

### Correções

- **Quantity:** o separador decimal padrão passa a ser a vírgula; para manter o ponto, use `decimalSeparator="."`.

## [12.6.2] - 2026-10-13

### Correções

- **Toast:** o aviso não fica mais preso dentro de modais e gavetas abertos.
- **Drawer:** o conteúdo não desalinha mais com a barra de rolagem.
- **Drawer:** o rodapé não é mais espremido.

## [12.6.1] - 2026-09-29

### Correções

- **Modal:** a altura acompanha o conteúdo e não fica mais limitada a 85% da tela.

## [12.6.0] - 2026-09-28

### Novidades

- **Card:** adiciona a prop `borderRadius` (`4`, `8`, `12`, `16`, `24`, `'none'`, `'pill'` ou `'circular'`).

### Correções

- **DatePicker:** não mostra mais o rótulo "Data" quando a prop `label` não é informada.
- **VirtualKeyboard:** volta a aceitar digitação no campo ligado ao teclado.
- **VirtualKeyboard:** o tamanho do texto das teclas acompanha o tamanho da tela.
- **Filter:** o espaço entre a lista de opções e o rodapé do painel fica certo.
- **Dialog, Drawer e Modal:** o conteúdo das áreas roláveis não desalinha mais com a barra de rolagem.

## [12.5.1] - 2026-09-15

> A versão 12.5.0 foi publicada por engano, sem as mudanças abaixo, e está marcada como obsoleta no npm. Use a 12.5.1 ou mais nova.

### Novidades

- **ToggleButton:** adiciona a prop `expandOnSelect`, que mostra só o ícone nos itens não selecionados e o ícone com o texto no selecionado.
- **ToggleButton:** adiciona a prop `requireSelection`, que impede desmarcar o item ativo num grupo de seleção única.
- **Modal e Dialog:** fecham com uma animação de saída.
- **Select:** passar `onApiSearch` já liga a busca remota, sem precisar de `enableApiSearch`.
- **TableV2:** o seletor de visualização (`activeView`) sempre mantém uma visualização selecionada.

### Correções

- **Modal e VirtualKeyboard:** usar o teclado virtual dentro de um modal não fecha mais o modal nem trava os cliques no teclado.
- **Select, Menu e Filter:** a lista vazia mostra o mesmo texto, "Nenhum resultado encontrado", e o mesmo visual nos três.

### Descontinuados

- **Select:** a prop `enableApiSearch` fica obsoleta; passar `onApiSearch` já liga a busca remota. Sai na próxima major.
- **Menu:** as props de busca remota e de carregamento incremental ficam obsoletas. Continuam funcionando até existir um caminho de migração documentado.

## [12.4.0] - 2026-09-03

### Novidades

- **VirtualKeyboard:** adiciona a prop `nativeHeight`, que define a altura do teclado no modo `native` (`'320px'`, `'50dvh'`, `'40%'`…).

### Correções

- **VirtualKeyboard:** no modo `native`, a altura do teclado e das teclas acompanha a tela, com mínimo de 280 px.

## [12.3.0] - 2026-09-01

> Esta versão minor trouxe mudanças incompatíveis, que deveriam ter saído numa major. Elas estão abaixo, com o que fazer.

### Mudanças incompatíveis

- **ToggleButton:** no modo `simple`, o texto passa da prop `children` para a prop `label`, que aceita só texto.
- **ToggleButton:** remove a prop `orientation` do grupo e o tipo `ToggleButtonOrientation`.
- **TextField:** remove a prop `persistIcon`.

#### Como migrar

**ToggleButton:** passe o texto na prop `label`.

```tsx
// antes
<ToggleButton mode="simple">Lista</ToggleButton>
// depois
<ToggleButton mode="simple" label="Lista" />
```

**ToggleButton:** remova `orientation` e o import de `ToggleButtonOrientation`. O grupo é sempre horizontal.

**TextField:** remova `persistIcon`. O ícone de `icon` passa a aparecer sempre que o campo está vazio ou fora de foco.

### Novidades

- **Select:** adiciona rolagem infinita, com carregamento por páginas, e props para buscar na API.
- **Modal:** adiciona a prop `closingButton` (padrão `true`), que mostra ou esconde o botão de fechar.
- **Modal:** o cabeçalho só aparece quando há `title`, `headerContent` ou `closingButton`.
- **Modal:** anima a entrada no modo tela cheia.
- **Todos os componentes:** também são exportados com o prefixo `G_` (`G_Button`, `G_Select`).
- **VirtualKeyboard:** no layout `numpadWithEnter`, a tecla `_` dá lugar a uma tecla de espaço.

### Correções

- **Button:** a dica de `tooltipText` aparece em todos os botões, não só nos que têm só ícone.
- **Checkbox:** cada checkbox gera um `id` único.
- **Dialog:** o `bodyContent` fica com o layout certo.
- **Toast:** os avisos fechados não deixam mais temporizadores rodando.
- **TextField:** o ícone de `icon` volta ao lugar certo depois que o campo perde o foco.
- **TextField:** o ícone de `icon` não muda mais ao passar o mouse.
- **TextField:** o botão de limpar não fica mais por cima do ícone de `icon`.
- **Modal:** não mostra mais o aviso de acessibilidade do Radix no console.
- **VirtualKeyboard:** a tecla Shift não é mais trocada pela de apagar nos layouts que já têm a tecla de apagar.
- **VirtualKeyboard:** conta direito o tamanho de teclas com emoji e outros caracteres Unicode.
- **Button, FileUpload, Search, Select, TextArea e TextField:** aceitam `ref` no React 18 e no 19.

## [12.2.0] - 2026-08-27

### Novidades

- **VirtualKeyboard:** adiciona a prop `onEnterPress`.

### Correções

- **VirtualKeyboard:** o layout e os ícones das teclas acompanham a troca de `variant`.
- **VirtualKeyboard:** o layout `numpadWithEnter` funciona como esperado.
- **VirtualKeyboard:** o teclado numérico mantém a tecla Enter com `showEnterKey={false}`.

## [12.1.1] - 2026-08-18

### Correções

- **Button, FileUpload, Search, Select, SelectField, TextArea e TextField:** voltam a aceitar `ref` no React 18.
- **Chips:** mostra o cursor de clique quando tem `onClick` e não está desabilitado.
- **TextField, TextArea, Search e Select:** o foco aparece como uma borda de 2 px, no lugar do contorno.
- **TextField:** o estado de erro aparece também nas validações do próprio campo.

## [12.1.0] - 2026-08-05

### Novidades

- **ToggleButton:** novo componente, com os modos `simple` e `combined`, ícone, só ícone, tamanhos `lg` e `sm`, dica e seleção única ou múltipla.
- **TableV2:** adiciona `header.viewToggle`, que troca a visualização da tabela com um `ToggleButton`.
- **ListItem:** aceita estrutura em árvore, com `children`, `defaultExpanded`, `expanded` e `onExpandedChange`.
- **ListItem:** adiciona as props `id`, `width` e `scale`.

### Correções

- **Toast:** volta a animar ao entrar e ao sair.

## [12.0.0] - 2026-07-22

### Mudanças incompatíveis

- **Avatar:** renomeia a prop `initialLetters` para `text`.
- **Filter:** renomeia a prop `activeCount` para `appliedFilterCount` e o tipo `FilterType` para `FilterTypes`.
- **Select e TextArea:** removem a prop `tooltip` e renomeiam `side` e `align` para `tooltipSide` e `tooltipAlign`.
- **TextField:** remove a prop `tooltip`.
- **TextArea:** renomeia a prop `showCharCount` para `charCount`.
- **VirtualKeyboard:** renomeia a prop `textFieldPlaceholder` para `placeholder`.
- **Button:** `tooltipSide` e `tooltipAlign` só são aceitos junto com `tooltipText`.
- **Requisitos:** os componentes passam a receber `ref` como prop, o que só funciona no React 19. A 12.1.1 voltou a aceitar o React 18.

#### Como migrar

**Avatar:** troque `initialLetters` por `text`.

```tsx
// antes
<Avatar initialLetters="FJ" />
// depois
<Avatar text="FJ" />
```

**Filter:** troque `activeCount` por `appliedFilterCount` e o tipo `FilterType` por `FilterTypes`.

```tsx
// antes
import type { FilterType } from '@giro-ds/react';
<Filter activeCount={2} />
// depois
import type { FilterTypes } from '@giro-ds/react';
<Filter appliedFilterCount={2} />
```

**Select, TextArea e TextField:** remova `tooltip`. No Select e no TextArea, troque `side` e `align` por `tooltipSide` e `tooltipAlign`, que só valem com `tooltipText`.

```tsx
// antes
<Select tooltip tooltipText="Ajuda" side="top" />
// depois
<Select tooltipText="Ajuda" tooltipSide="top" />
```

**TextArea:** troque `showCharCount` por `charCount`.

**VirtualKeyboard:** troque `textFieldPlaceholder` por `placeholder`.

**Button:** se você passava `tooltipSide` ou `tooltipAlign` sem `tooltipText`, remova-os.

**Requisitos:** com React 18, vá direto para a 12.1.1 ou mais nova. Nada muda no seu código.

### Novidades

- **Calendar:** seleciona intervalos com `mode="range"`, usando `selectedRange`, `onRangeSelect` e `numberOfMonths`.
- **Calendar:** exporta o tipo `DateRange`.

### Correções

- **Button:** a variante `text` tem menos espaço nas laterais e não tem mais largura mínima.
- **Calendar:** `onClear` funciona no modo `single`.
- **VirtualKeyboard:** os cantos do modo numérico ficam certos, e as margens e os tamanhos no celular são ajustados.
- **TextField:** não tem mais altura fixa de 70 px.
- **Select:** não tem mais altura mínima fixa.
- **TextArea:** o rodapé, com o texto de ajuda e o contador, só aparece quando tem conteúdo.
- **Rótulo dos campos:** não tem mais espaço fixo entre os elementos.
- **TableV2:** as células têm altura padrão de 64 px.

## [11.2.0]

### Features

- **VerificationCode:** reescrito com `unstable_OneTimePasswordField` do Radix UI; novas props: `validationType`, `value`, `defaultValue`, `autoSubmit`, `onValueChange`, `onAutoSubmit`, `name`, `form`, `readOnly`
- **FileUpload:** novo componente com suporte a clique e drag & drop; suporta modo controlado e thumbnails para imagens
- **Modal:** adiciona prop `customHeight`
- **VirtualKeyboard:** adiciona props `onTypeChange` e `showTypeSwitchKey`; exporta tipo `VirtualKeyboardType`

### Breaking Changes

- **VerificationCode:** renomeia `inputType` → `validationType`; `onComplete` → `onValueChange` / `onAutoSubmit`; remove spread de props arbitrárias
- **VirtualKeyboard:** renomeia `onChange` → `onValueChange`

### Bug Fixes

- **Label:** ajustes de CSS para correção de layout
- **TableV2:** ajustes de CSS para correção de layout
- **TextField:** amplia clear button de `16px` para `30px`; `font-family` e `font-weight` herdados
- **TextArea:** `font-family` e `font-weight` herdados
- **Search:** `font-family` herdado; amplia clear button de `16px` para `30px`

### Deprecated

- **VerificationCode:** implementação anterior movida para `.deprecated/`

## [11.1.0]

### Features

- **VirtualKeyboard:** adiciona props `showEnterKey` e `textFieldScale`

### Bug Fixes

- **VirtualKeyboard:** corrige comportamento das teclas do numpad no modo `fixed`

## [11.0.0]

### Breaking Changes

- **Scale system:** remove classes CSS globais `.scale-1-0`, `.scale-1-5`, `.scale-2-0`; escala agora controlada via CSS custom property `--component-scale` injetada por prop `style`
- **Menu:** remove props `dropdownScale` e `buttonScale` em favor da prop unificada `scale`
- **DatePicker:** remove props `datePickerScale` e `calendarScale` em favor da prop unificada `scale`

## [10.0.0]

### Features

- **Card:** novo componente contêiner visual; aceita prop `interactiveCard` para efeito de hover
- **VirtualKeyboard:** adiciona responsividade mobile e scroll automático do campo alvo
- **TextField:** adiciona prop `disableAutoComplete`

### Breaking Changes

- **TextField, TextArea, Search, TableV2:** unifica API do teclado virtual; remove props `virtualKeyboard: boolean`, `virtualKeyboardType` e `virtualKeyboardMaxLength` em favor de `virtualKeyboard?: VirtualKeyboardType`
- **TextField:** renomeia `side` → `tooltipSide` e `align` → `tooltipAlign`; remove valor padrão da prop `maxLength`

### Bug Fixes

- **Checkbox:** amplia área de clique via pseudo-elemento `::after`
- **VirtualKeyboard:** corrige fechamento indevido no iOS; corrige exibição de `errorMessage`

## [9.1.0]

### Features

- **VirtualKeyboard:** novo componente para ambientes sem teclado físico; suporta modos `fixed` e `native`; 5 layouts nativos e mais de 40 via `simple-keyboard-layouts`
- **Button, Chips, Quantity, TextField:** adiciona prop `scale?: 1 | 1.5 | 2`
- **Menu:** adiciona props `scale` e `buttonScale`
- **TextField, TextArea, Search:** adiciona props `virtualKeyboard`, `virtualKeyboardLayout` e `virtualKeyboardMaxLength`
- **TableV2:** adiciona suporte a props de `VirtualKeyboard` no header

### Bug Fixes

- **TableV2:** corrige label "Filtros" duplicado quando `filterItems` contém apenas itens `combined`
- **TextField:** corrige `helperText` e `errorMessage` renderizados sem conteúdo

## [9.0.0]

### Breaking Changes

- **Filter:** renomeia `type="checkbox"` → `type="multiple"` e `type="text"` → `type="single"`; adiciona modo `combined` com prop `mode`

### Features

- **Drawer:** adiciona prop `footer` para conteúdo fixo no rodapé
- **Search:** adiciona prop `searchMode` (`'instant'` | `'on-enter'`) e callback `onSearch`
- **TableV2:** adiciona `header.searchValue`, `header.onSearchChange`, `footer.manualPagination`, `enableRowSelection` como função e suporte a `CombinedFilterItem`; remove prop `enableFilters`

### Bug Fixes

- **Label:** corrige altura do ícone de tooltip

## [8.0.0]

### Breaking Changes

- **TableV2:** renomeia `createColumnHelper` → `createTableColumnHelper` e `ColumnDef` → `TableColumnDefinition`

### Bug Fixes

- **Callout:** corrige prop `style` externa sendo ignorada pelo estilo interno

## [7.0.0]

### Breaking Changes

- **Badge:** remove prop `type`; modo discriminado pela presença de `children`; `badgeValue` unificado para `number | string | null`; `data-testid` unificado para `"badge"`
- **Callout:** remove prop `disabled`; renomeia `type` → `variant`, `foregroundColor` → `textColor`; `text` agora obrigatória; remove export `CalloutVariant`

### Features

- **Callout:** adiciona props `dismiss`, `onDismiss` e `backgroundColor`
- **TableV2:** novo componente com TanStack Table; paginação, seleção de linhas, ações em massa, busca e filtros no header

### Bug Fixes

- **Avatar:** remove `<div>` wrapper desnecessário
- **Modal:** corrige autofocus indesejado no botão de fechar
- **Componentes:** padroniza prop `className` e spread props em todos os componentes

## [6.0.2]

### Bug Fixes

- **Tipos:** adiciona JSDoc em tipos compartilhados; corrige extensões de arquivo de `.tsx` para `.ts`

## [6.0.1]

### Bug Fixes

- **Calendar:** corrige largura fixa do botão de dia
- **Menu:** corrige comportamento de foco ao fechar com clique

## [6.0.0]

### Breaking Changes

- **Chips:** remove prop `title` e variante `type="color"`; renomeia `type` → `variant`; `title` → `children`
- **Modal:** novo componente baseado em Radix UI (substitui implementação anterior)
- **Button:** tooltip em `iconOnly` agora exige `tooltipText` explícito; tipagem refatorada como union discriminada
- **Table:** refatoração de classes CSS de BEM para CSS Modules

### Features

- **Chips:** adiciona props `backgroundColor` e `foregroundColor`
- **Quantity:** adiciona props `minValue`, `maxValue`, props de acessibilidade e `inputSize`/`inputSizeControl`
- **Button:** adiciona `aria-busy` durante loading; bloqueia clique durante `loading`

### Bug Fixes

- **Search:** corrige sobreposição do texto com o ícone de limpar via padding dinâmico
- **Select:** corrige perda de foco ao digitar na busca
- **Switch:** correções visuais no CSS
- **Calendar:** ajustes de padding e border-radius no overlay
- **DatePicker:** corrige tratamento de props `error` e `errorMessage`
- **Filter:** ajustes de padding

## [5.0.1]

### Bug Fixes

- **DatePicker:** corrige lógica de validação e exibição de mensagens de erro
- **Build:** adiciona limpeza automática do diretório `dts-temp`

## [5.0.0]

### Breaking Changes

- **Calendar:** substituída por `react-day-picker` v9; renomeia `selectedDate` → `selected`; remove exports de tipos internos
- **Dropdown:** depreciado e removido das exportações públicas
- **Filter:** renomeia `position` → `side` + `align`; `DropdownItem[]` → `FilterItem[]`
- **DatePicker:** atualizado para nova API do Calendar

### Features

- **Drawer:** adiciona prop `headerContent`
- **TextArea:** novo componente com label, validação e contador de caracteres

### Bug Fixes

- **TextField:** adiciona prop `error` para controle externo de validação

## [4.0.0]

### Breaking Changes

- **Avatar:** tamanhos alterados de `'small'`/`'large'` para `'sm'`/`'lg'`
- **Dialog:** remove props `show` e `onClose`; renomeia `fnConfirm` → `onConfirm`, `fnCancel` → `onCancel`
- **Toast:** reescrita completa; requer `ToastProvider`/`ToastContainer`; API baseada em objetos

### Features

- **Button:** adiciona tooltip automático para modo `iconOnly` com props `tooltipText`, `tooltipSide`, `tooltipAlign`
- **Popover:** novo componente baseado em Radix UI

### Bug Fixes

- **Search:** corrige bug do `useId()` e melhora acessibilidade

## [3.0.7]

### Bug Fixes

- **Label:** corrige alinhamento com `margin-bottom`
- **Select, Menu:** remove coloração azul nos itens selecionados
- **Table:** corrige "selecionar todos" para respeitar checkboxes desabilitados

## [3.0.6]

### Bug Fixes

- **Componentes:** adiciona herança de interfaces e padrão de spread props em múltiplos componentes
- **Dialog:** corrige aplicação de CSS
- **Tooltip:** corrige bugs
- **Build:** exclui arquivos depreciados; atualiza Rollup para API moderna do Sass

## [3.0.5]

### Bug Fixes

- **TextField, Label:** correções e atualizações

## [3.0.4]

### Bug Fixes

- **Select:** corrige tipo da prop `onChange` → `onValueChange`

## [3.0.3]

### Bug Fixes

- **Select, TextField:** corrige busca em API, navegação por teclado, tratamento de valores e espaçamento

## [3.0.2]

### Bug Fixes

- **TextField:** normaliza tratamento de valores `string | number`; corrige erro `.trim()` em valores numéricos

## [3.0.1]

### Bug Fixes

- **DatePicker:** corrige digitação manual e seleção via calendário; sincroniza estado interno com prop `value`

## [3.0.0]

### Breaking Changes

- **DropdownMenu:** remove props `enableIcon` e `enableSubText`; ícones e subtextos renderizados automaticamente
- **Button:** remove `iconPosition="none"`; adiciona valor `'both'`
- **Select:** renomeia `onChange` → `onValueChange`

### Features

- **Table:** adiciona estado indeterminado ao "Selecionar Todos"; prop `disableSelectAll`; suporte a genéricos `<Table<T>>`

### Bug Fixes

- **Switch:** props `defaultChecked` e `disabled` agora são opcionais

## [2.0.0]

### Breaking Changes

- **Checkbox:** migrado para Radix UI; remove props `name`, `value`, `ariaDescribedby`; renomeia `onChange` → `onCheckedChange`
- **Radio:** redesign para `RadioGroup` com padrão de array `items`; renomeia `onChange` → `onValueChange`
- **Tooltip:** migrado para Radix UI; renomeia `position` → `side` + `align`

### Features

- **Switch:** novo componente

## [1.0.5]

### Bug Fixes

- **SelectRadix, TextField:** converte CSS para variáveis SCSS

## [1.0.4]

### Bug Fixes

- **TextField:** melhora acessibilidade do ícone

## [1.0.3]

### Bug Fixes

- **TextField:** aceita validação externa via `errorMessage`

## [1.0.2]

### Bug Fixes

- **TableHeader, Calendar:** corrige funcionalidade `onClear`

## [1.0.1]

### Bug Fixes

- **Documentação:** adiciona arquivos README aos pacotes

## [1.0.0]

### Features

- **Release Inicial:** lançamento do pacote `@giro-ds/react` com biblioteca completa de componentes React
