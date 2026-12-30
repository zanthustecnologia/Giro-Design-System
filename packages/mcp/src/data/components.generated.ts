// AUTO-GENERATED — do not edit manually
// Run: pnpm --filter @giro-ds/mcp generate
import type { ComponentMetadata } from '../types.js';

export const COMPONENTS: ComponentMetadata[] = [
  {
    "name": "Avatar",
    "description": "Props do componente Avatar",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone ou conteúdo a ser exibido no fallback quando não há imagem ou ela falha ao carregar"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "required": false,
        "defaultValue": "'lg'",
        "description": "Tamanho do avatar: 'sm' (32px) ou 'lg' (44px)."
      },
      {
        "name": "src",
        "type": "string",
        "required": false,
        "description": "URL da imagem do avatar. Quando fornecido, exibe a imagem; caso contrário, mostra o ícone"
      },
      {
        "name": "text",
        "type": "string",
        "required": false,
        "description": "Texto alternativo exibido no fallback (ex.: iniciais). Limitado a no máximo 2 caracteres"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "// Avatar com ícone\n<Avatar icon={<UserIcon />} size=\"lg\" />\n\n// Avatar com imagem\n<Avatar src=\"https://example.com/avatar.jpg\" icon={<UserIcon />} size=\"sm\" />"
    ],
    "keywords": [
      "avatar",
      "props",
      "componente"
    ]
  },
  {
    "name": "Badge",
    "description": "Props do componente Badge",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo a ser envolvido pelo badge. Quando presente, o badge é posicionado sobre o children (modo overlay)."
      },
      {
        "name": "badgeValue",
        "type": "number | string | null",
        "required": false,
        "description": "Valor exibido no badge — aceita número ou string formatada (ex: \"+3\")"
      },
      {
        "name": "'aria-label'",
        "type": "string",
        "required": false,
        "description": "Label acessível para leitores de tela"
      },
      {
        "name": "filterVariant",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, aplica a variante de cor do Filter (fundo azul em vez do padrão vermelho)"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "// Modo overlay: badge flutua sobre o children\n<Badge badgeValue={5}>\n  <IconButton icon={<BellIcon />} />\n</Badge>",
      "// Modo inline: badge standalone ao lado de outros elementos\n<Badge badgeValue=\"+3\" aria-label=\"3 novos itens\" />"
    ],
    "keywords": [
      "badge",
      "props",
      "componente"
    ]
  },
  {
    "name": "Button",
    "description": "Props do componente Button",
    "category": "Components",
    "props": [
      {
        "name": "as",
        "type": "React.ElementType",
        "required": false,
        "description": "Elemento customizado a ser renderizado (ex: 'a', Link do React Router)"
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": false,
        "description": "Conteúdo do botão"
      },
      {
        "name": "variant",
        "type": "'filled' | 'outlined' | 'text'",
        "required": false,
        "description": "Variante visual do botão"
      },
      {
        "name": "iconPosition",
        "type": "'right' | 'left' | 'both'",
        "required": false,
        "description": "Posição do ícone em relação ao texto"
      },
      {
        "name": "href",
        "type": "string",
        "required": false,
        "description": "URL de destino quando usado como link (renderiza <a>)"
      },
      {
        "name": "to",
        "type": "string",
        "required": false,
        "description": "Rota de destino para roteadores (ex: React Router)"
      },
      {
        "name": "external",
        "type": "boolean",
        "required": false,
        "description": "Define se o link abre em nova aba"
      },
      {
        "name": "target",
        "type": "string",
        "required": false,
        "description": "Atributo target do HTML para links"
      },
      {
        "name": "rel",
        "type": "string",
        "required": false,
        "description": "Atributo rel do HTML para links"
      },
      {
        "name": "type",
        "type": "'button' | 'submit' | 'reset'",
        "required": false,
        "description": "Tipo HTML do botão"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "required": false,
        "description": "Tamanho do botão"
      },
      {
        "name": "fullWidth",
        "type": "boolean",
        "required": false,
        "description": "Define se o botão ocupa 100% da largura do container"
      },
      {
        "name": "ariaLabel",
        "type": "string",
        "required": false,
        "description": "Label acessível para leitores de tela"
      },
      {
        "name": "loading",
        "type": "boolean",
        "required": false,
        "description": "Estado de carregamento (exibe spinner)"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS adicional para customização. Use com moderação e prefira as variantes e estilos pré-definidos do design system."
      },
      {
        "name": "onClick",
        "type": "React.MouseEventHandler<HTMLElement>",
        "required": false,
        "description": "Handler de clique; tipado em HTMLElement para ser compatível com todos os modos"
      },
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "tooltipSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Lado em que o tooltip será exibido",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipAlign",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "description": "Alinhamento do tooltip",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipText",
        "type": "string",
        "required": false,
        "description": "Texto do tooltip exibido no hover"
      },
      {
        "name": "iconOnly",
        "type": "true | false",
        "required": false,
        "defaultValue": "false",
        "description": "Exibe apenas o ícone, sem texto. Requer obrigatoriamente a prop `icon`.",
        "requires": [
          {
            "prop": "icon",
            "when": "true"
          }
        ]
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone exibido no botão — obrigatório quando `iconOnly` é true"
      }
    ],
    "extends": [
      "Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>",
      "Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps>",
      "Omit<React.HTMLAttributes<HTMLElement>, keyof ButtonOwnProps>"
    ],
    "types": [],
    "examples": [
      "<Button variant=\"filled\" size=\"lg\" onClick={handleClick}>\n  Continuar\n</Button>",
      "<Button\n  variant=\"outlined\"\n  icon={<Icon />}\n  iconPosition=\"left\"\n  loading={isLoading}\n>\n  Salvar\n</Button>"
    ],
    "keywords": [
      "button",
      "props",
      "componente"
    ]
  },
  {
    "name": "Calendar",
    "description": "",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "mode",
        "type": "'single' | 'range'",
        "required": false,
        "defaultValue": "'single'",
        "description": "Modo de seleção de datas."
      },
      {
        "name": "selected",
        "type": "Date | null",
        "required": false,
        "description": "Data selecionada atualmente (modo `single`)."
      },
      {
        "name": "selectedRange",
        "type": "DateRange | null",
        "required": false,
        "description": "Intervalo de datas selecionado (modo `range`)."
      },
      {
        "name": "currentDate",
        "type": "Date | null",
        "required": false,
        "description": "Mês exibido no calendário. Use junto com `onDateChange` para\ncontrolar a navegação externamente."
      },
      {
        "name": "defaultMonth",
        "type": "Date",
        "required": false,
        "defaultValue": "currentDate",
        "description": "Mês inicial padrão exibido quando não controlado."
      },
      {
        "name": "startMonth",
        "type": "Date",
        "required": false,
        "description": "Primeiro mês navegável."
      },
      {
        "name": "endMonth",
        "type": "Date",
        "required": false,
        "description": "Último mês navegável."
      },
      {
        "name": "numberOfMonths",
        "type": "number",
        "required": false,
        "defaultValue": "1",
        "description": "Quantidade de meses exibidos simultaneamente."
      },
      {
        "name": "onDaySelect",
        "type": "(date: Date) => void",
        "required": false,
        "description": "Chamado quando o usuário seleciona um dia (modo `single`)."
      },
      {
        "name": "onRangeSelect",
        "type": "(range: DateRange | undefined) => void",
        "required": false,
        "description": "Chamado quando o usuário seleciona um intervalo (modo `range`)."
      },
      {
        "name": "onDateChange",
        "type": "(date: Date) => void",
        "required": false,
        "description": "Chamado quando o usuário navega entre meses."
      },
      {
        "name": "onClear",
        "type": "() => void",
        "required": false,
        "description": "Chamado quando o usuário limpa a seleção."
      },
      {
        "name": "minDate",
        "type": "Date",
        "required": false,
        "description": "Data mínima selecionável."
      },
      {
        "name": "maxDate",
        "type": "Date",
        "required": false,
        "description": "Data máxima selecionável."
      },
      {
        "name": "disabled",
        "type": "Matcher | Matcher[]",
        "required": false,
        "description": "Dias desabilitados — aceita qualquer `Matcher` do react-day-picker\n(Date, DateRange, DateBefore, DateAfter, DayOfWeek, função…)."
      },
      {
        "name": "format",
        "type": "'dd/mm/yyyy' | 'mm/dd/yyyy' | (string & {})",
        "required": false,
        "description": "Formato de exibição da data."
      },
      {
        "name": "locale",
        "type": "'pt-br' | 'en-us'",
        "required": false,
        "defaultValue": "'pt-br'",
        "description": "Idioma da interface — aceita os códigos internos do design system."
      },
      {
        "name": "'aria-label'",
        "type": "string",
        "required": false,
        "description": "Atributo `aria-label` para o elemento raiz."
      },
      {
        "name": "autoFocus",
        "type": "boolean",
        "required": false,
        "description": "Foca automaticamente o primeiro dia selecionado ou hoje."
      },
      {
        "name": "classNames",
        "type": "Partial<Record<string, string>>",
        "required": false,
        "description": "Substitui os `classNames` padrão do react-day-picker."
      }
    ],
    "extends": [],
    "types": [],
    "examples": [],
    "keywords": [
      "calendar"
    ]
  },
  {
    "name": "Callout",
    "description": "Props do componente Callout",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "variant",
        "type": "'neutral' | 'brand' | 'success' | 'alert'",
        "required": false,
        "description": "Variante semântica do callout"
      },
      {
        "name": "title",
        "type": "React.ReactNode",
        "required": false,
        "description": "Título principal do callout"
      },
      {
        "name": "text",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo descritivo do callout"
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone a ser exibido no callout"
      },
      {
        "name": "onDismiss",
        "type": "() => void",
        "required": false,
        "description": "Callback chamado ao clicar no botão de fechar."
      },
      {
        "name": "dismiss",
        "type": "boolean",
        "required": false,
        "description": "Exibe o botão de fechar. Requer onDismiss."
      },
      {
        "name": "backgroundColor",
        "type": "string",
        "required": false,
        "description": "Nome do token de cor de fundo (sem `--`). Sobrescreve a cor da variante."
      },
      {
        "name": "textColor",
        "type": "string",
        "required": false,
        "description": "Nome do token de cor do texto e ícone (sem `--`). Sobrescreve a cor padrão."
      }
    ],
    "extends": [
      "Omit<React.HTMLAttributes<HTMLDivElement>, 'title'>"
    ],
    "types": [],
    "examples": [
      "<Callout\n  variant=\"success\"\n  title=\"Sucesso\"\n  text=\"Operação realizada com sucesso\"\n  icon={<CheckIcon />}\n/>",
      "<Callout\n  variant=\"alert\"\n  title=\"Atenção\"\n  text=\"Verifique os campos obrigatórios\"\n  dismiss\n  onDismiss={() => setVisible(false)}\n/>"
    ],
    "keywords": [
      "callout",
      "props",
      "componente"
    ]
  },
  {
    "name": "Card",
    "description": "Props do componente Card",
    "category": "Components",
    "props": [
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo a ser renderizado dentro do card"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS customizada aplicada ao elemento raiz do card"
      },
      {
        "name": "hoverable",
        "type": "boolean",
        "required": false,
        "description": "Define se o card é interativo, aplicando estilos de hover e cursor pointer"
      },
      {
        "name": "borderRadius",
        "type": "4 | 8 | 12 | 16 | 24 | 'none' | 'pill' | 'circular'",
        "required": false,
        "description": "Raio das bordas do card, baseado nos tokens de border-radius do design system. O padrão é 8 (8px)"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Card>\n  <h1>Conteúdo da página</h1>\n  <p>Texto dentro do card</p>\n</Card>"
    ],
    "keywords": [
      "card",
      "props",
      "componente"
    ]
  },
  {
    "name": "Checkbox",
    "description": "Props do componente Checkbox",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "label",
        "type": "React.ReactNode",
        "required": false,
        "description": "Label ou conteúdo a ser exibido ao lado do checkbox"
      },
      {
        "name": "onCheckedChange",
        "type": "(checked: boolean) => void",
        "required": false,
        "description": "Callback executado quando o estado muda: (checked) => void"
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "required": false,
        "description": "Estado inicial (modo não controlado)"
      },
      {
        "name": "checked",
        "type": "boolean",
        "required": false,
        "description": "Estado atual (modo controlado)"
      },
      {
        "name": "indeterminate",
        "type": "boolean",
        "required": false,
        "description": "Estado indeterminado (usado em selecionar todos com seleção parcial)"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Checkbox \n  label=\"Aceito os termos\"\n  checked={accepted}\n  onCheckedChange={setAccepted}\n/>",
      "<Checkbox \n  label=\"Selecionar todos\"\n  indeterminate={someSelected}\n  onCheckedChange={handleSelectAll}\n  disabled={isLoading}\n/>"
    ],
    "keywords": [
      "checkbox",
      "props",
      "componente"
    ]
  },
  {
    "name": "Chips",
    "description": "Props do componente Chips",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "variant",
        "type": "'neutral' | 'brand' | 'success' | 'alert'",
        "required": false,
        "description": "Variante semântica do chip. Define o preset de cor de fundo."
      },
      {
        "name": "backgroundColor",
        "type": "string",
        "required": false,
        "description": "Token CSS para a cor de fundo. Ex: 'color-brand-secondary-medium'. Sobrescreve o variant."
      },
      {
        "name": "textColor",
        "type": "string",
        "required": false,
        "description": "Token CSS para a cor do texto e ícones. Ex: 'color-brand-secondary-dark'. Sobrescreve o variant."
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo exibido dentro do chip"
      },
      {
        "name": "leftIcon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone posicionado à esquerda do texto"
      },
      {
        "name": "rightIcon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone posicionado à direita do texto"
      }
    ],
    "extends": [
      "Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>"
    ],
    "types": [],
    "examples": [
      "<Chips variant=\"success\" leftIcon={<CheckIcon />}>\n  Ativo\n</Chips>",
      "<Chips\n  backgroundColor=\"color-brand-secondary-medium\"\n  textColor=\"color-brand-secondary-dark\"\n>\n  Alerta\n</Chips>"
    ],
    "keywords": [
      "chips",
      "props",
      "componente"
    ]
  },
  {
    "name": "Container",
    "description": "Props do componente Container",
    "category": "Components",
    "props": [
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo a ser renderizado dentro do container"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS customizada aplicada ao elemento raiz do container"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Container>\n  <h1>Conteúdo da página</h1>\n  <p>Texto dentro do container</p>\n</Container>"
    ],
    "keywords": [
      "container",
      "props",
      "componente"
    ]
  },
  {
    "name": "DatePicker",
    "description": "Props do componente DatePicker",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "ID do campo de data (o `<input>`). Use com um `<label htmlFor>` externo ou para focar o campo.\nQuando omitido, é gerado automaticamente."
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "locale",
        "type": "'pt-br' | 'en-us'",
        "required": false,
        "description": "Idioma para formatação da data"
      },
      {
        "name": "calendarSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Posição do calendário em relação ao campo"
      },
      {
        "name": "calendarAlign",
        "type": "'start' | 'end'",
        "required": false,
        "description": "Alinhamento do calendário em relação ao campo"
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto de ajuda exibido abaixo do campo"
      },
      {
        "name": "required",
        "type": "boolean",
        "required": false,
        "description": "Define se o campo é obrigatório"
      },
      {
        "name": "label",
        "type": "string",
        "required": false,
        "description": "Label do campo de data"
      },
      {
        "name": "value",
        "type": "Date | null",
        "required": false,
        "description": "Valor controlado da data"
      },
      {
        "name": "defaultValue",
        "type": "Date | null",
        "required": false,
        "description": "Valor inicial para modo não controlado"
      },
      {
        "name": "onChange",
        "type": "(date: Date | null) => void",
        "required": false,
        "description": "Callback executado quando a data muda: (date) => void"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.)"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem exibida no lugar do `helperText` quando `error` é `true`.\nTem prioridade sobre os erros internos de validação (\"Data inválida\", \"Data fora do intervalo\npermitido\"), como no `TextField`: prioridade erro externo > validação interna > `helperText`."
      },
      {
        "name": "minDate",
        "type": "Date",
        "required": false,
        "description": "Data mínima selecionável"
      },
      {
        "name": "maxDate",
        "type": "Date",
        "required": false,
        "description": "Data máxima selecionável"
      },
      {
        "name": "showCalendar",
        "type": "boolean",
        "required": false,
        "description": "Define se o calendário pode ser aberto ao clicar/focar no campo"
      },
      {
        "name": "'data-testid'",
        "type": "string",
        "required": false,
        "description": "ID para testes automatizados"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<DatePicker \n  label=\"Data de nascimento\"\n  value={birthDate}\n  onChange={setBirthDate}\n  locale=\"pt-br\"\n/>",
      "<DatePicker \n  label=\"Data de início\"\n  required\n  helperText=\"Selecione a data de início do projeto\"\n  minDate={new Date()}\n  calendarSide=\"right\"\n  error={!!errors.startDate}\n  errorMessage={errors.startDate?.message}\n/>"
    ],
    "keywords": [
      "datepicker",
      "props",
      "componente"
    ]
  },
  {
    "name": "Dialog",
    "description": "Props do componente Dialog",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "show",
        "type": "boolean",
        "required": false,
        "description": "Controla a visibilidade do Dialog"
      },
      {
        "name": "title",
        "type": "string",
        "required": false,
        "description": "Título exibido no cabeçalho do Dialog"
      },
      {
        "name": "bodyContent",
        "type": "ReactNode",
        "required": false,
        "description": "Texto ou conteúdo do corpo do Dialog"
      },
      {
        "name": "textPrimaryAction",
        "type": "string",
        "required": false,
        "description": "Texto do botão de ação primária"
      },
      {
        "name": "textSecondaryAction",
        "type": "string",
        "required": false,
        "description": "Texto do botão de ação secundária"
      },
      {
        "name": "onPrimaryAction",
        "type": "() => void",
        "required": false,
        "description": "Função chamada ao executar a ação primária"
      },
      {
        "name": "onSecondaryAction",
        "type": "() => void",
        "required": false,
        "description": "Função chamada ao executar a ação secundária"
      }
    ],
    "extends": [
      "React.HTMLAttributes<HTMLDivElement>"
    ],
    "types": [],
    "examples": [
      "<Dialog\n  title=\"Confirmar ação\"\n  bodyContent=\"Tem certeza que deseja continuar?\"\n  textPrimaryAction=\"Confirmar\"\n  textSecondaryAction=\"Cancelar\"\n/>"
    ],
    "keywords": [
      "dialog",
      "props",
      "componente"
    ]
  },
  {
    "name": "Drawer",
    "description": "Props do componente Drawer",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo a ser exibido dentro do drawer"
      },
      {
        "name": "headerContent",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo customizado do cabeçalho"
      },
      {
        "name": "customWidth",
        "type": "string",
        "required": false,
        "description": "Largura customizada do drawer (ex: '400px', '50%'). Sem ela, vale o token `--drawer-width` (400px)."
      },
      {
        "name": "onClose",
        "type": "() => void",
        "required": true,
        "description": "Callback executado ao fechar o drawer: () => void"
      },
      {
        "name": "title",
        "type": "string",
        "required": false,
        "description": "Título exibido no cabeçalho do drawer"
      },
      {
        "name": "isOpen",
        "type": "boolean",
        "required": true,
        "description": "Define se o drawer está aberto"
      },
      {
        "name": "onOpen",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao abrir o drawer: () => void"
      },
      {
        "name": "onOverlayClick",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao clicar no overlay: () => void"
      },
      {
        "name": "closeOnOverlayClick",
        "type": "boolean",
        "required": false,
        "description": "Define se o drawer fecha ao clicar no overlay"
      },
      {
        "name": "closeOnEscape",
        "type": "boolean",
        "required": false,
        "description": "Define se o drawer fecha ao pressionar ESC"
      },
      {
        "name": "footer",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo fixo exibido abaixo da área rolável, sem acompanhar o scroll"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Drawer \n  isOpen={isDrawerOpen}\n  onClose={handleClose}\n  title=\"Menu\"\n>\n  <nav>\n    <a href=\"/home\">Home</a>\n    <a href=\"/about\">Sobre</a>\n  </nav>\n</Drawer>",
      "<Drawer \n  isOpen={showDrawer}\n  onClose={() => setShowDrawer(false)}\n  title=\"Configurações\"\n  customWidth=\"400px\"\n  closeOnOverlayClick={true}\n  closeOnEscape={true}\n>\n  <Settings />\n</Drawer>"
    ],
    "keywords": [
      "drawer",
      "props",
      "componente"
    ]
  },
  {
    "name": "FileUpload",
    "description": "",
    "category": "Components",
    "props": [
      {
        "name": "accept",
        "type": "string",
        "required": false,
        "description": "Tipos de arquivo aceitos pelo seletor nativo (ex: \"image/*\", \".pdf,.docx\")"
      },
      {
        "name": "multiple",
        "type": "boolean",
        "required": false,
        "description": "Permite selecionar múltiplos arquivos"
      },
      {
        "name": "value",
        "type": "File[]",
        "required": false,
        "description": "Lista controlada de arquivos"
      },
      {
        "name": "onChange",
        "type": "(files: File[]) => void",
        "required": false,
        "description": "Callback disparado quando a lista de arquivos muda"
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto auxiliar exibido abaixo da zona de drop"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Sinaliza estado de erro"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro exibida no helperText quando em estado de erro.\nErros internos de tipo (accept), tamanho (maxFileSize) e quantidade (maxFilesQuantity)\ntambém preenchem o helperText com mensagens padrão."
      },
      {
        "name": "descriptionErrorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro exibida abaixo do icone de erro, caso não tenha a mensagem não ira aparecer nada"
      },
      {
        "name": "maxFileSize",
        "type": "number",
        "required": false,
        "description": "Tamanho máximo em bytes por arquivo"
      },
      {
        "name": "maxFilesQuantity",
        "type": "number",
        "required": false,
        "description": "Número máximo de arquivos permitidos (exige multiple=true para mais de 1)"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando true, o componente está desabilitado"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais"
      },
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único"
      },
      {
        "name": "description",
        "type": "string",
        "required": false,
        "description": "Texto de instrução exibido na zona vazia"
      }
    ],
    "extends": [
      "Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'accept' | 'multiple'>"
    ],
    "types": [],
    "examples": [],
    "keywords": [
      "fileupload"
    ]
  },
  {
    "name": "Filter",
    "description": "Props do componente Filter",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "BaseProps['className']",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "items",
        "type": "FilterItem[]",
        "required": false,
        "description": "Array de itens para filtros do tipo dropdown"
      },
      {
        "name": "type",
        "type": "'single' | 'multiple' | 'calendar'",
        "required": false,
        "description": "Tipo do filtro (dropdown ou calendário)"
      },
      {
        "name": "selectedIds",
        "type": "string[]",
        "required": false,
        "description": "IDs dos itens selecionados"
      },
      {
        "name": "onApplyFilter",
        "type": "(selectedIds: string[]) => void",
        "required": false,
        "description": "Callback executado ao aplicar filtro: (selectedIds) => void"
      },
      {
        "name": "placeholder",
        "type": "string",
        "required": false,
        "description": "Placeholder do campo de busca"
      },
      {
        "name": "enableSearch",
        "type": "boolean",
        "required": false,
        "description": "Habilita campo de busca no dropdown"
      },
      {
        "name": "buttonText",
        "type": "string | ReactNode",
        "required": false,
        "description": "Texto ou conteúdo do botão de filtro"
      },
      {
        "name": "icon",
        "type": "ReactElement",
        "required": false,
        "description": "Ícone do botão de filtro"
      },
      {
        "name": "variant",
        "type": "'filled' | 'outlined' | 'text'",
        "required": false,
        "description": "Variante visual do botão"
      },
      {
        "name": "onOpen",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao abrir o filtro: () => void"
      },
      {
        "name": "onClose",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao fechar o filtro: () => void"
      },
      {
        "name": "side",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Posição do popover em relação ao botão"
      },
      {
        "name": "align",
        "type": "'start' | 'end'",
        "required": false,
        "description": "Alinhamento do popover em relação ao botão"
      },
      {
        "name": "selectedDate",
        "type": "Date | null",
        "required": false,
        "description": "Data selecionada (para tipo calendar)"
      },
      {
        "name": "onDateSelect",
        "type": "(date: Date) => void",
        "required": false,
        "description": "Callback executado ao selecionar data: (date) => void"
      },
      {
        "name": "onClearDate",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao limpar data: () => void"
      },
      {
        "name": "minDate",
        "type": "Date",
        "required": false,
        "description": "Data mínima selecionável (para tipo calendar)"
      },
      {
        "name": "maxDate",
        "type": "Date",
        "required": false,
        "description": "Data máxima selecionável (para tipo calendar)"
      },
      {
        "name": "locale",
        "type": "'pt-br' | 'en-us'",
        "required": false,
        "description": "Idioma do calendário"
      },
      {
        "name": "mode",
        "type": "'simple' | 'combined'",
        "required": false,
        "description": "Modo de exibição do filtro\n- `'simple'`: filtro simples com popover (padrão)\n- `'combined'`: filtro combinado com painel lateral onde o conteúdo é composto via children"
      },
      {
        "name": "drawerWidth",
        "type": "string",
        "required": false,
        "description": "Largura do painel lateral no modo combined (ex: '400px', '50vw'). Quando omitido, usa o tamanho padrão do Drawer"
      },
      {
        "name": "title",
        "type": "string",
        "required": false,
        "description": "Título do painel lateral (padrão: 'Filtrar')"
      },
      {
        "name": "appliedFilterCount",
        "type": "number",
        "required": false,
        "description": "Número de filtros aplicados exibido como badge no botão"
      },
      {
        "name": "drawerHeaderContent",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo customizado no cabeçalho do Drawer"
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo do painel lateral no modo combined"
      },
      {
        "name": "onApply",
        "type": "() => void",
        "required": false,
        "description": "Callback ao aplicar no modo combined: () => void"
      },
      {
        "name": "onClear",
        "type": "() => void",
        "required": false,
        "description": "Callback ao limpar no modo combined: () => void"
      }
    ],
    "extends": [],
    "types": [
      {
        "name": "BaseProps",
        "description": "Props base compartilhadas por todos os componentes do design system",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "description": "Identificador único do elemento HTML"
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "description": "Classes CSS adicionais a serem aplicadas ao componente"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Quando `true`, desabilita interações com o componente"
          }
        ]
      },
      {
        "name": "FilterItem",
        "description": "",
        "props": [
          {
            "name": "id",
            "type": "BaseProps['id']",
            "required": false,
            "description": "Identificador único do item (usado em `selectedIds` e `onApplyFilter`)"
          },
          {
            "name": "text",
            "type": "string",
            "required": true,
            "description": "Texto principal exibido no item"
          },
          {
            "name": "subText",
            "type": "string",
            "required": false,
            "description": "Texto secundário exibido abaixo do texto principal"
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "description": "Ícone exibido à esquerda do texto"
          },
          {
            "name": "disabled",
            "type": "BaseProps['disabled']",
            "required": false,
            "description": "Desabilita o item, impedindo sua seleção"
          }
        ]
      }
    ],
    "examples": [
      "<Filter \n  items={filterItems}\n  type=\"multiple\"\n  placeholder=\"Filtrar por categoria\"\n  onApplyFilter={(ids) => handleFilter(ids)}\n  buttonText=\"Filtros\"\n/>",
      "<Filter \n  type=\"calendar\"\n  selectedDate={selectedDate}\n  onDateSelect={handleDateSelect}\n  minDate={new Date('2024-01-01')}\n  locale=\"pt-br\"\n  icon={<CalendarIcon />}\n/>"
    ],
    "keywords": [
      "filter",
      "props",
      "componente"
    ]
  },
  {
    "name": "ListItem",
    "description": "Props do componente ListItem",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "variant",
        "type": "'text' | 'checkbox' | 'icon'",
        "required": false,
        "description": "Variante do item da lista"
      },
      {
        "name": "text",
        "type": "string",
        "required": false,
        "description": "Texto principal do item"
      },
      {
        "name": "subText",
        "type": "string",
        "required": false,
        "description": "Texto secundário/descrição do item"
      },
      {
        "name": "checked",
        "type": "boolean",
        "required": false,
        "description": "Estado de checked (para variante checkbox)"
      },
      {
        "name": "selected",
        "type": "boolean",
        "required": false,
        "description": "Estado de selecionado (para variantes text/icon)"
      },
      {
        "name": "onClick",
        "type": "(event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => void",
        "required": false,
        "description": "Callback executado ao clicar no item: (event) => void"
      },
      {
        "name": "onChange",
        "type": "(checked: boolean) => void",
        "required": false,
        "description": "Callback executado quando o estado muda: (checked) => void"
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone do item (para variante icon)"
      },
      {
        "name": "customWidth",
        "type": "React.CSSProperties['width']",
        "required": false,
        "description": "Largura do item. Quando não informada, ocupa 100% do container"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente (1, 1.5 ou 2)"
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": false,
        "description": "Itens filhos para criar estrutura de árvore (outros ListItems)"
      },
      {
        "name": "defaultExpanded",
        "type": "boolean",
        "required": false,
        "description": "Estado inicial de expansão — modo não controlado (default: false)"
      },
      {
        "name": "expanded",
        "type": "boolean",
        "required": false,
        "description": "Estado de expansão controlado"
      },
      {
        "name": "onExpandedChange",
        "type": "(expanded: boolean) => void",
        "required": false,
        "description": "Callback executado quando o estado de expansão muda"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<ListItem \n  variant=\"text\"\n  text=\"Item da lista\"\n  subText=\"Descrição do item\"\n  onClick={handleClick}\n/>",
      "<ListItem \n  variant=\"checkbox\"\n  text=\"Aceitar termos\"\n  checked={isChecked}\n  onChange={setIsChecked}\n  disabled={false}\n/>"
    ],
    "keywords": [
      "listitem",
      "props",
      "componente"
    ]
  },
  {
    "name": "Menu",
    "description": "Props do componente Menu",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "items",
        "type": "MenuItemProps[]",
        "required": true,
        "description": "Array de itens do menu"
      },
      {
        "name": "children",
        "type": "ReactElement",
        "required": false,
        "description": "Elemento trigger customizado para abrir o menu"
      },
      {
        "name": "onItemSelect",
        "type": "(item: MenuItemProps) => void",
        "required": false,
        "description": "Callback executado quando um item é selecionado: (item) => void"
      },
      {
        "name": "selectedItems",
        "type": "MenuItemProps[]",
        "required": false,
        "description": "Itens selecionados (modo controlado). Todos os itens informados são marcados; cada clique seleciona um único item.\nQuando informado, a seleção vem desta prop; quando omitido, o Menu guarda o último item clicado."
      },
      {
        "name": "search",
        "type": "boolean",
        "required": false,
        "description": "Habilita campo de busca"
      },
      {
        "name": "align",
        "type": "'start' | 'end' | 'center'",
        "required": false,
        "description": "Alinhamento do menu"
      },
      {
        "name": "maxHeight",
        "type": "number | string",
        "required": false,
        "description": "Altura máxima do menu"
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "required": false,
        "description": "Callback executado quando o menu abre/fecha: (open) => void"
      }
    ],
    "extends": [],
    "types": [
      {
        "name": "MenuItemProps",
        "description": "Representa um item do menu (suporta subitens aninhados)",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "description": "ID único do item"
          },
          {
            "name": "text",
            "type": "string",
            "required": false,
            "description": "Texto principal do item"
          },
          {
            "name": "subText",
            "type": "string",
            "required": false,
            "description": "Texto secundário/descrição do item"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Estado desabilitado do item"
          },
          {
            "name": "icon",
            "type": "React.ReactNode",
            "required": false,
            "description": "Ícone do item"
          },
          {
            "name": "children",
            "type": "MenuItemProps[]",
            "required": false,
            "description": "Subitens do menu (para menus aninhados)"
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "description": "Valor do item"
          }
        ]
      }
    ],
    "examples": [
      "<Menu \n  items={[\n    { id: '1', text: 'Perfil', icon: <UserIcon /> },\n    { id: '2', text: 'Configurações', icon: <SettingsIcon /> }\n  ]}\n  onItemSelect={(item) => handleSelect(item)}\n>\n  <Button>Abrir menu</Button>\n</Menu>",
      "<Menu \n  items={menuItems}\n  search={true}\n  maxHeight=\"400px\"\n  align=\"end\"\n/>"
    ],
    "keywords": [
      "menu",
      "props",
      "componente"
    ]
  },
  {
    "name": "Modal",
    "description": "Props do componente Modal",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "isOpen",
        "type": "boolean",
        "required": true,
        "description": "Define se o modal está aberto"
      },
      {
        "name": "onClose",
        "type": "() => void",
        "required": true,
        "description": "Callback executado ao fechar o modal"
      },
      {
        "name": "title",
        "type": "string",
        "required": false,
        "description": "Título exibido no cabeçalho do modal"
      },
      {
        "name": "children",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo a ser exibido dentro do modal"
      },
      {
        "name": "headerContent",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo customizado no cabeçalho, exibido ao lado do título"
      },
      {
        "name": "closingButton",
        "type": "boolean",
        "required": false,
        "description": "Define se o botão de fechar é exibido (padrão: true)"
      },
      {
        "name": "closeOnOverlayClick",
        "type": "boolean",
        "required": false,
        "description": "Define se o modal fecha ao clicar no overlay (padrão: true)"
      },
      {
        "name": "footer",
        "type": "ReactNode",
        "required": false,
        "description": "Conteúdo do rodapé do modal"
      },
      {
        "name": "customWidth",
        "type": "string",
        "required": false,
        "description": "Largura customizada do modal (ex: '500px', '80%')"
      },
      {
        "name": "customHeight",
        "type": "string",
        "required": false,
        "description": "Altura customizada do modal (ex: '500px', '80%')"
      },
      {
        "name": "fullscreen",
        "type": "boolean",
        "required": false,
        "description": "Define se o modal ocupa toda a tela. Tem prioridade sobre customWidth"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Modal\n  isOpen={isModalOpen}\n  onClose={() => setIsModalOpen(false)}\n  title=\"Título do Modal\"\n>\n  <p>Conteúdo do modal</p>\n</Modal>",
      "<Modal\n  isOpen={showModal}\n  onClose={handleClose}\n  title=\"Confirmar ação\"\n  closeOnOverlayClick={false}\n>\n  <MyForm />\n</Modal>"
    ],
    "keywords": [
      "modal",
      "props",
      "componente"
    ]
  },
  {
    "name": "Popover",
    "description": "",
    "category": "Components",
    "props": [
      {
        "name": "trigger",
        "type": "React.ReactNode",
        "required": true,
        "description": "Elemento que aciona a abertura do popover (geralmente um botão ou ícone)"
      },
      {
        "name": "content",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo exibido dentro do popover ao abrir"
      },
      {
        "name": "align",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "defaultValue": "'center'",
        "description": "Alinhamento do popover em relação ao trigger no eixo perpendicular ao `side`."
      },
      {
        "name": "side",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "defaultValue": "'bottom'",
        "description": "Lado em que o popover aparece em relação ao trigger."
      },
      {
        "name": "sideOffset",
        "type": "number",
        "required": false,
        "description": "Distância em pixels entre o conteúdo e o trigger"
      },
      {
        "name": "open",
        "type": "boolean",
        "required": false,
        "description": "Controla o estado de abertura em modo controlado"
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "required": false,
        "description": "Callback chamado quando o estado de abertura muda"
      },
      {
        "name": "asAnchor",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, o trigger atua como âncora de posicionamento e o popover\né aberto/fechado exclusivamente via `open`/`onOpenChange` (modo DatePicker).\nQuando `false` (padrão), o trigger continua abrindo/fechando o popover\nnormalmente, mas o estado pode ser sincronizado via `open`/`onOpenChange`\n(modo Filter)."
      },
      {
        "name": "onOpenAutoFocus",
        "type": "(event: Event) => void",
        "required": false,
        "description": "Callback chamado quando o foco automático é ativado ao abrir o popover"
      },
      {
        "name": "onCloseAutoFocus",
        "type": "(event: Event) => void",
        "required": false,
        "description": "Callback chamado quando o foco automático é ativado ao fechar o popover"
      },
      {
        "name": "onEscapeKeyDown",
        "type": "(event: KeyboardEvent) => void",
        "required": false,
        "description": "Callback chamado quando Escape é pressionado com o popover aberto.\nChame `event.preventDefault()` para impedir que o popover feche."
      },
      {
        "name": "showArrow",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, exibe uma seta apontando para o trigger"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [],
    "keywords": [
      "popover"
    ]
  },
  {
    "name": "Quantity",
    "description": "Props do componente Quantity",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "value",
        "type": "number",
        "required": false,
        "description": "Valor do componente"
      },
      {
        "name": "onChange",
        "type": "(value: number) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (value) => void"
      },
      {
        "name": "decimal",
        "type": "boolean",
        "required": false,
        "description": "Habilita entrada de valores decimais"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "required": false,
        "description": "Tamanho do componente"
      },
      {
        "name": "decimalPlaces",
        "type": "number",
        "required": false,
        "description": "Número de casas decimais permitidas"
      },
      {
        "name": "decimalSeparator",
        "type": "',' | '.'",
        "required": false,
        "description": "Caractere usado como separador decimal. Padrão: ','"
      },
      {
        "name": "valueIncrement",
        "type": "number",
        "required": false,
        "description": "Incremento/decremento ao clicar nos botões"
      },
      {
        "name": "inputSize",
        "type": "number",
        "required": false,
        "description": "Tamanho fixo do input, medido em caracteres (unidade CSS `ch`).\nO valor define quantos caracteres cabem visivelmente no campo sem necessidade de rolar.\nExemplo: `inputSize={4}` reserva espaço para 4 caracteres (\"9999\").\nSe omitido, o tamanho é ajustado automaticamente conforme o conteúdo digitado."
      },
      {
        "name": "minValue",
        "type": "number",
        "required": false,
        "description": "Valor mínimo permitido"
      },
      {
        "name": "maxValue",
        "type": "number",
        "required": false,
        "description": "Valor máximo permitido"
      },
      {
        "name": "decrementAriaLabel",
        "type": "string",
        "required": false,
        "description": "Aria label para o botão de decremento. Padrão: 'Diminuir quantidade'"
      },
      {
        "name": "incrementAriaLabel",
        "type": "string",
        "required": false,
        "description": "Aria label para o botão de incremento. Padrão: 'Aumentar quantidade'"
      },
      {
        "name": "inputAriaLabel",
        "type": "string",
        "required": false,
        "description": "Aria label para a entrada de quantidade. Padrão: 'Quantidade'"
      }
    ],
    "extends": [
      "Omit<React.HTMLAttributes<HTMLDivElement>, 'size' | 'onChange'>"
    ],
    "types": [],
    "examples": [
      "<Quantity \n  value={quantity}\n  onChange={setQuantity}\n  size=\"lg\"\n/>",
      "<Quantity \n  value={1}\n  decimal={true}\n  decimalPlaces={2}\n  valueIncrement={0.5}\n  disabled={false}\n/>"
    ],
    "keywords": [
      "quantity",
      "props",
      "componente"
    ]
  },
  {
    "name": "Radio",
    "description": "Props do componente RadioGroup",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "items",
        "type": "RadioProps[]",
        "required": true,
        "description": "Array de itens de rádio"
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (value) => void"
      },
      {
        "name": "defaultValue",
        "type": "string",
        "required": false,
        "description": "Valor inicial selecionado"
      },
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Nome do grupo de radio buttons"
      },
      {
        "name": "ariaLabel",
        "type": "string",
        "required": false,
        "description": "Label acessível para leitores de tela"
      },
      {
        "name": "orientation",
        "type": "\"horizontal\" | \"vertical\"",
        "required": false,
        "description": "Orientação do layout dos radio buttons"
      }
    ],
    "extends": [
      "Omit<React.HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'dir'>"
    ],
    "types": [
      {
        "name": "RadioProps",
        "description": "Props de um item individual de rádio",
        "props": [
          {
            "name": "id",
            "type": "string | number",
            "required": false,
            "description": "ID único do elemento"
          },
          {
            "name": "value",
            "type": "string",
            "required": true,
            "description": "Valor do radio button"
          },
          {
            "name": "label",
            "type": "string",
            "required": true,
            "description": "Label exibida ao lado do radio button"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Estado desabilitado do item"
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "description": "Classe CSS opcional"
          }
        ]
      }
    ],
    "examples": [
      "<RadioGroup \n  items={[\n    { value: 'option1', label: 'Opção 1' },\n    { value: 'option2', label: 'Opção 2' }\n  ]}\n  onValueChange={(value) => setSelected(value)}\n  defaultValue=\"option1\"\n/>",
      "<RadioGroup \n  items={options}\n  onValueChange={handleChange}\n  name=\"preference\"\n  orientation=\"horizontal\"\n  ariaLabel=\"Selecione sua preferência\"\n/>"
    ],
    "keywords": [
      "radio",
      "props",
      "componente",
      "radiogroup"
    ]
  },
  {
    "name": "Search",
    "description": "",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "placeholder",
        "type": "string",
        "required": false,
        "description": "Placeholder do campo de busca"
      },
      {
        "name": "value",
        "type": "string",
        "required": false,
        "description": "Valor controlado do campo"
      },
      {
        "name": "onChange",
        "type": "(e: React.ChangeEvent<HTMLInputElement>) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (e) => void"
      },
      {
        "name": "onKeyDown",
        "type": "(e: React.KeyboardEvent<HTMLInputElement>) => void",
        "required": false,
        "description": "Callback executado ao pressionar tecla: (e) => void"
      },
      {
        "name": "onFocus",
        "type": "(e: React.FocusEvent<HTMLInputElement>) => void",
        "required": false,
        "description": "Callback executado ao focar no campo: (e) => void"
      },
      {
        "name": "onBlur",
        "type": "(e: React.FocusEvent<HTMLInputElement>) => void",
        "required": false,
        "description": "Callback executado ao desfocar do campo: (e) => void"
      },
      {
        "name": "onClear",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao limpar o campo: () => void"
      },
      {
        "name": "onClick",
        "type": "(e: React.MouseEvent<HTMLDivElement>) => void",
        "required": false,
        "description": "Callback executado ao clicar no componente: (e) => void"
      },
      {
        "name": "onMouseDown",
        "type": "(e: React.MouseEvent<HTMLDivElement>) => void",
        "required": false,
        "description": "Callback executado ao pressionar mouse no componente: (e) => void"
      },
      {
        "name": "searchMode",
        "type": "'instant' | 'on-enter'",
        "required": false,
        "description": "Modo de pesquisa:\n- `'instant'` (padrão): dispara a busca a cada tecla digitada\n- `'on-enter'`: dispara a busca somente ao pressionar Enter"
      },
      {
        "name": "onSearch",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback executado quando a busca é acionada.\n- No modo `'instant'`: chamado a cada mudança de valor\n- No modo `'on-enter'`: chamado somente ao pressionar Enter"
      },
      {
        "name": "'data-testid'",
        "type": "string",
        "required": false,
        "description": "ID para testes automatizados"
      },
      {
        "name": "virtualKeyboard",
        "type": "'default' | 'numeric'",
        "required": false,
        "description": "Tipo do teclado virtual (padrão: undefined = desabilitado)"
      }
    ],
    "extends": [
      "Omit<ComponentPropsWithoutRef<'input'>, 'value' | 'defaultValue' | 'onChange' | 'onClick' | 'onMouseDown'>"
    ],
    "types": [],
    "examples": [
      "<Search \n  placeholder=\"Buscar...\"\n  value={searchTerm}\n  onChange={(e) => setSearchTerm(e.target.value)}\n  onClear={() => setSearchTerm('')}\n/>",
      "<Search \n  placeholder=\"Pesquisar produtos\"\n  disabled={isLoading}\n  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}\n  onFocus={handleFocus}\n/>"
    ],
    "keywords": [
      "search"
    ]
  },
  {
    "name": "Select",
    "description": "Props completas do Select, incluindo a configuração de tooltip.\n\nO tooltip é ativado automaticamente quando `tooltipText` é informado,\ne as props `tooltipSide` e `tooltipAlign` ficam disponíveis para posicionamento.",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "items",
        "type": "SelectItemProps[]",
        "required": true,
        "description": "Array de itens do select"
      },
      {
        "name": "onValueChange",
        "type": "(value: string | string[]) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (value) => void"
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "required": false,
        "description": "Callback executado quando o select abre/fecha: (open) => void"
      },
      {
        "name": "variant",
        "type": "'text' | 'icon' | 'checkbox'",
        "required": true,
        "description": "Variante visual do select"
      },
      {
        "name": "required",
        "type": "boolean",
        "required": false,
        "description": "Define se o campo é obrigatório"
      },
      {
        "name": "value",
        "type": "string | string[]",
        "required": false,
        "description": "Valor(es) selecionado(s)"
      },
      {
        "name": "placeholder",
        "type": "string",
        "required": false,
        "description": "Placeholder do campo"
      },
      {
        "name": "search",
        "type": "boolean",
        "required": false,
        "description": "Habilita campo de busca"
      },
      {
        "name": "label",
        "type": "string",
        "required": false,
        "description": "Label do campo"
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto de ajuda exibido abaixo do campo"
      },
      {
        "name": "maxWidth",
        "type": "number",
        "required": false,
        "description": "Largura máxima do select"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Indica estado de erro externo"
      },
      {
        "name": "multiple",
        "type": "boolean",
        "required": false,
        "description": "",
        "deprecated": "Não tem efeito. Use `variant=\"checkbox\"` para seleção múltipla. Será removida na próxima major."
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro a ser exibida. Sem ela, o erro de obrigatoriedade mostra\n\"Campo obrigatório\" e um `error` externo mostra o `helperText` (ou nenhuma mensagem)."
      },
      {
        "name": "'aria-label'",
        "type": "string",
        "required": false,
        "description": "Label acessível para leitores de tela"
      },
      {
        "name": "'data-testid'",
        "type": "string",
        "required": false,
        "description": "ID para testes automatizados"
      },
      {
        "name": "onScrollEnd",
        "type": "() => void",
        "required": false,
        "description": "Callback executado ao chegar ao final do scroll: () => void.\nQuando informado, ativa o scroll infinito (carregamento por páginas)."
      },
      {
        "name": "enableInfiniteScroll",
        "type": "boolean",
        "required": false,
        "description": "",
        "deprecated": "O scroll infinito é ativado pela presença de `onScrollEnd`; para desligá-lo,\ndeixe de passar `onScrollEnd`. Com `false`, ainda desliga o scroll infinito. Será removida na próxima major."
      },
      {
        "name": "hasMore",
        "type": "boolean",
        "required": false,
        "description": "Indica se há mais itens disponíveis para carregamento. Com `false`, `onScrollEnd` deixa de ser chamado"
      },
      {
        "name": "isLoadingMore",
        "type": "boolean",
        "required": false,
        "description": "Estado de carregamento de mais itens"
      },
      {
        "name": "onApiSearch",
        "type": "(term: string) => void",
        "required": false,
        "description": "Callback executado na busca: (term) => void.\nQuando informado, o Select entra automaticamente em modo de busca via API\n(o filtro local é desativado e a filtragem passa a ser responsabilidade do consumidor)."
      },
      {
        "name": "isSearching",
        "type": "boolean",
        "required": false,
        "description": "Estado de busca em andamento"
      },
      {
        "name": "tooltipSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Lado em que o tooltip será exibido",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipAlign",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "description": "Alinhamento do tooltip",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipText",
        "type": "string",
        "required": false,
        "description": "Texto do tooltip exibido no hover"
      }
    ],
    "extends": [],
    "types": [
      {
        "name": "SelectItemProps",
        "description": "Representa um item do select",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "description": "Identificador único do elemento HTML"
          },
          {
            "name": "className",
            "type": "string",
            "required": false,
            "description": "Classes CSS adicionais a serem aplicadas ao componente"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Quando `true`, desabilita interações com o componente"
          },
          {
            "name": "scale",
            "type": "1 | 1.5 | 2",
            "required": false,
            "description": "Escala visual do componente"
          },
          {
            "name": "style",
            "type": "React.CSSProperties",
            "required": false,
            "description": "Estilos CSS inline adicionais"
          },
          {
            "name": "text",
            "type": "ReactNode",
            "required": true,
            "description": "Texto principal do item"
          },
          {
            "name": "subTitle",
            "type": "ReactNode",
            "required": false,
            "description": "Subtítulo ou descrição do item"
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "description": "Ícone do item"
          },
          {
            "name": "value",
            "type": "string",
            "required": true,
            "description": "Valor do item"
          },
          {
            "name": "selected",
            "type": "boolean",
            "required": false,
            "description": "Define se o item está selecionado"
          },
          {
            "name": "children",
            "type": "SelectItemProps[]",
            "required": false,
            "description": "Subitens do select (para selects aninhados)"
          }
        ]
      }
    ],
    "examples": [
      "<Select \n  items={[\n    { value: '1', text: 'Opção 1' },\n    { value: '2', text: 'Opção 2' }\n  ]}\n  variant=\"text\"\n  label=\"Opção\"\n  placeholder=\"Selecione uma opção\"\n  onValueChange={(value) => console.log(value)}\n/>",
      "<Select \n  items={options}\n  variant=\"checkbox\"\n  search={true}\n  label=\"Selecione múltiplas opções\"\n  helperText=\"Você pode selecionar mais de uma\"\n  required={true}\n/>"
    ],
    "keywords": [
      "select",
      "props",
      "completas",
      "incluindo",
      "configuração",
      "tooltip",
      "ativado",
      "automaticamente",
      "quando",
      "tooltiptext",
      "informado",
      "tooltipside",
      "tooltipalign",
      "ficam",
      "disponíveis",
      "para",
      "posicionamento"
    ]
  },
  {
    "name": "Switch",
    "description": "Props do componente Switch",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "defaultChecked",
        "type": "boolean",
        "required": false,
        "description": "Estado inicial (modo não controlado)"
      },
      {
        "name": "onCheckedChange",
        "type": "(checked: boolean) => void",
        "required": false,
        "description": "Callback executado quando o estado muda: (checked) => void"
      },
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Nome do input — associa o switch a um campo de formulário (HTML `name`)"
      },
      {
        "name": "value",
        "type": "string",
        "required": false,
        "description": "Valor enviado no formulário quando o switch está ativo (análogo ao `value` do `<input type=\"checkbox\">`)"
      },
      {
        "name": "checked",
        "type": "boolean",
        "required": false,
        "description": "Estado atual (modo controlado)"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<Switch \n  checked={isEnabled}\n  onCheckedChange={setIsEnabled}\n/>",
      "<Switch \n  defaultChecked={true}\n  disabled={isLoading}\n  onCheckedChange={(checked) => console.log(checked)}\n  name=\"notifications\"\n/>"
    ],
    "keywords": [
      "switch",
      "props",
      "componente"
    ]
  },
  {
    "name": "TableV2",
    "description": "Props do componente TableV2.",
    "category": "Components",
    "props": [
      {
        "name": "emptyIcon",
        "type": "ReactNode",
        "required": false,
        "description": "Ícone exibido no estado vazio"
      },
      {
        "name": "emptyTitle",
        "type": "ReactNode",
        "required": false,
        "description": "Título exibido no estado vazio"
      },
      {
        "name": "emptyText",
        "type": "ReactNode",
        "required": false,
        "description": "Texto descritivo exibido no estado vazio"
      },
      {
        "name": "columns",
        "type": "ColumnDef<T, any>[]",
        "required": true,
        "description": "Definições das colunas da tabela"
      },
      {
        "name": "data",
        "type": "T[]",
        "required": true,
        "description": "Dados exibidos na tabela"
      },
      {
        "name": "rowSelection",
        "type": "TableV2RowSelectionProps<T>",
        "required": false,
        "description": "Configuração de seleção de linhas via checkbox.\nA presença deste objeto habilita a seleção. Use `disabled` para controlar\nlinhas específicas e `onRowChange` para reagir às mudanças."
      },
      {
        "name": "enableSorting",
        "type": "boolean",
        "required": false,
        "description": "Habilita ordenação de colunas ao clicar no cabeçalho"
      },
      {
        "name": "bulkActions",
        "type": "TableV2BulkActionsProps<T>",
        "required": false,
        "description": "Configuração das ações em massa exibidas quando há linhas selecionadas"
      },
      {
        "name": "header",
        "type": "TableV2HeaderProps<T>",
        "required": false,
        "description": "Header acima da tabela com busca + filtros"
      },
      {
        "name": "footer",
        "type": "TableV2FooterProps",
        "required": false,
        "description": "Footer com paginação"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS personalizada para o componente"
      },
      {
        "name": "loading",
        "type": "boolean",
        "required": false,
        "description": "Estado de carregamento — exibe skeleton animado no lugar da tabela"
      },
      {
        "name": "onRow",
        "type": "(row: T, index: number) => { onClick?: () => void; onDoubleClick?: () => void; className?: string; }",
        "required": false,
        "description": "Eventos e classe aplicados por linha"
      }
    ],
    "extends": [],
    "types": [
      {
        "name": "TableV2RowSelectionProps",
        "description": "Props de configuração de seleção de linhas do TableV2.",
        "props": [
          {
            "name": "selectedRowKeys",
            "type": "(string | number)[]",
            "required": false,
            "description": "Keys das linhas selecionadas (modo controlado).\nQuando fornecido, o componente não gerencia o estado de seleção internamente —\no pai é responsável por atualizar este array via `onRowChange`."
          },
          {
            "name": "disabled",
            "type": "boolean | ((row: T, index: number) => boolean)",
            "required": false,
            "description": "Desabilita a seleção de uma linha específica.\nPode ser um booleano global ou uma função chamada por linha."
          },
          {
            "name": "onRowChange",
            "type": "(selectedRows: T[], selectedKeys: (string | number)[]) => void",
            "required": false,
            "description": "Callback chamado quando a seleção de linhas muda.\nRecebe os dados das linhas selecionadas e suas keys (índices)."
          },
          {
            "name": "disableSelectAll",
            "type": "boolean",
            "required": false,
            "description": "Desabilita o checkbox \"selecionar todos\""
          }
        ]
      },
      {
        "name": "TableV2BulkActionsProps",
        "description": "Props da barra de ações em massa do TableV2.\nExibida quando há linhas selecionadas.",
        "props": [
          {
            "name": "label",
            "type": "(count: number, selectedRows: T[]) => ReactNode",
            "required": false,
            "description": "Função que retorna o label da barra de ações em massa.\nRecebe a contagem de itens selecionados e os itens originais.\nSe não fornecido, exibe \"{count} itens selecionados\"."
          },
          {
            "name": "actions",
            "type": "BulkAction[]",
            "required": true,
            "description": "Lista de ações disponíveis quando há itens selecionados"
          },
          {
            "name": "onClear",
            "type": "() => void",
            "required": false,
            "description": "Callback chamado ao clicar no botão de limpar seleção (X)"
          }
        ]
      },
      {
        "name": "TableV2HeaderProps",
        "description": "Props do cabeçalho do TableV2, com busca global e filtros.",
        "props": [
          {
            "name": "searchPlaceholder",
            "type": "string",
            "required": false,
            "description": "Placeholder do campo de busca global"
          },
          {
            "name": "filterItems",
            "type": "FilterItem[]",
            "required": false,
            "description": "Items de filtro (Status, Data de início, etc.)"
          },
          {
            "name": "virtualKeyboard",
            "type": "'default' | 'numeric'",
            "required": false,
            "description": "Habilita o teclado virtual"
          },
          {
            "name": "searchMode",
            "type": "'instant' | 'on-enter'",
            "required": false,
            "description": "Modo de busca: 'instant' chama onSearchChange a cada tecla; 'on-enter' chama apenas ao pressionar Enter (padrão)"
          },
          {
            "name": "searchValue",
            "type": "string",
            "required": false,
            "description": "Valor controlado do campo de busca.\nPermite que o pai redefina o texto exibido no campo (ex: ao limpar filtros)."
          },
          {
            "name": "onSearchChange",
            "type": "(value: string) => void",
            "required": false,
            "description": "Callback chamado quando o valor da busca é confirmado.\nA presença deste callback é o que exibe o campo de busca —\nquando não fornecido, o campo de busca não é renderizado.\nA paginação é automaticamente resetada para a página 1 ao buscar."
          },
          {
            "name": "viewToggle",
            "type": "TableV2ViewToggleProps<T>",
            "required": false,
            "description": "Quando presente, exibe um ToggleButton de 2 vistas (iconOnly) ao lado do Search.\nUse `views` para que o TableV2 alterne internamente entre colunas e dados.\nUse `onValueChange` se preferir controlar externamente."
          }
        ]
      },
      {
        "name": "TableV2FooterProps",
        "description": "Props do rodapé do TableV2, com controles de paginação.",
        "props": [
          {
            "name": "totalItems",
            "type": "number",
            "required": true,
            "description": "Total de itens (para calcular número de páginas)"
          },
          {
            "name": "defaultPageSize",
            "type": "number",
            "required": false,
            "description": "Itens por página inicial (padrão: 10)"
          },
          {
            "name": "pageSizeOptions",
            "type": "number[]",
            "required": false,
            "description": "Opções do seletor de itens por página"
          },
          {
            "name": "onPageChange",
            "type": "(page: number) => void",
            "required": false,
            "description": "Callback chamado quando a página muda"
          },
          {
            "name": "onPageSizeChange",
            "type": "(pageSize: number) => void",
            "required": false,
            "description": "Callback chamado quando o tamanho da página muda"
          },
          {
            "name": "currentPage",
            "type": "number",
            "required": false,
            "description": "Página atual (1-based) para controle externo da paginação.\nQuando fornecido, sincroniza o estado interno com este valor,\npermitindo que o pai redefina a página — por exemplo, ao aplicar\num filtro externo que deva redefinir para a página 1.\nFunciona tanto no modo client-side quanto no modo `manualPagination`."
          }
        ]
      },
      {
        "name": "BulkAction",
        "description": "Definição de uma ação em massa disponível na barra de seleção.",
        "props": [
          {
            "name": "label",
            "type": "ReactNode",
            "required": true,
            "description": "Label do botão de ação"
          },
          {
            "name": "onClick",
            "type": "() => void",
            "required": true,
            "description": "Callback ao clicar no botão"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Desabilita o botão"
          },
          {
            "name": "variant",
            "type": "'filled' | 'outlined' | 'text'",
            "required": false,
            "description": "Variante visual do botão (padrão: 'outlined')"
          }
        ]
      },
      {
        "name": "FilterItem",
        "description": "Union type representando um item de filtro da tabela.\nPode ser do tipo multiple/single, calendário ou combined (Drawer).",
        "props": [
          {
            "name": "id",
            "type": "string",
            "required": false,
            "description": "Identificador único do filtro"
          },
          {
            "name": "buttonText",
            "type": "string | ReactNode",
            "required": true,
            "description": "Texto ou nó exibido no botão que abre o filtro"
          },
          {
            "name": "icon",
            "type": "ReactElement",
            "required": false,
            "description": "Ícone exibido no botão do filtro"
          },
          {
            "name": "side",
            "type": "'top' | 'right' | 'bottom' | 'left'",
            "required": false,
            "description": "Lado em que o dropdown do filtro será exibido"
          },
          {
            "name": "align",
            "type": "'start' | 'end'",
            "required": false,
            "description": "Alinhamento do dropdown do filtro"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Desabilita o botão do filtro"
          },
          {
            "name": "onToggle",
            "type": "(isOpen: boolean) => void",
            "required": false,
            "description": "Callback chamado quando o estado de abertura do filtro muda"
          },
          {
            "name": "type",
            "type": "('multiple' | 'single') | 'calendar' | 'combined'",
            "required": true,
            "description": "Tipo do filtro",
            "requires": [
              {
                "prop": "items",
                "when": "'multiple'"
              },
              {
                "prop": "items",
                "when": "'single'"
              }
            ]
          },
          {
            "name": "items",
            "type": "FilterItem[]",
            "required": false,
            "description": "Lista de itens disponíveis para seleção"
          },
          {
            "name": "selectedIds",
            "type": "string[]",
            "required": false,
            "description": "IDs dos itens atualmente selecionados"
          },
          {
            "name": "onSelectionChange",
            "type": "(selectedIds: string[]) => void",
            "required": false,
            "description": "Callback chamado quando a seleção muda"
          },
          {
            "name": "placeholder",
            "type": "string",
            "required": false,
            "description": "Placeholder do campo de busca interno do filtro"
          },
          {
            "name": "enableSearch",
            "type": "boolean",
            "required": false,
            "description": "Habilita campo de busca dentro do dropdown"
          },
          {
            "name": "selectedDate",
            "type": "Date | null",
            "required": false,
            "description": "Data atualmente selecionada"
          },
          {
            "name": "onDateSelect",
            "type": "(date: Date) => void",
            "required": false,
            "description": "Callback chamado quando uma data é selecionada"
          },
          {
            "name": "onClear",
            "type": "() => void",
            "required": false,
            "description": "Callback chamado ao limpar a data selecionada"
          },
          {
            "name": "minDate",
            "type": "Date",
            "required": false,
            "description": "Data mínima permitida para seleção"
          },
          {
            "name": "maxDate",
            "type": "Date",
            "required": false,
            "description": "Data máxima permitida para seleção"
          },
          {
            "name": "locale",
            "type": "'pt-br' | 'en-us'",
            "required": false,
            "description": "Locale utilizado para formatar datas no calendário"
          },
          {
            "name": "title",
            "type": "string",
            "required": false,
            "description": "Título do painel lateral (padrão: 'Filtrar')"
          },
          {
            "name": "drawerWidth",
            "type": "string",
            "required": false,
            "description": "Largura do painel lateral (ex: '400px', '50vw')"
          },
          {
            "name": "activeCount",
            "type": "number",
            "required": false,
            "description": "Número de filtros ativos exibido como badge no botão"
          },
          {
            "name": "drawerHeaderContent",
            "type": "ReactNode",
            "required": false,
            "description": "Conteúdo customizado no cabeçalho do Drawer"
          },
          {
            "name": "children",
            "type": "ReactNode",
            "required": false,
            "description": "Conteúdo do painel lateral"
          },
          {
            "name": "onApply",
            "type": "() => void",
            "required": false,
            "description": "Callback ao clicar em Aplicar"
          },
          {
            "name": "variant",
            "type": "'filled' | 'outlined' | 'text'",
            "required": false,
            "description": "Variante visual do botão (padrão: 'outlined')"
          }
        ]
      },
      {
        "name": "TableV2ViewToggleProps",
        "description": "Props do ToggleButton de alternância de vistas no cabeçalho do TableV2.",
        "props": [
          {
            "name": "items",
            "type": "[ViewToggleItem, ViewToggleItem]",
            "required": true,
            "description": "Exatamente 2 itens icon-only para alternar entre as vistas"
          },
          {
            "name": "value",
            "type": "string",
            "required": false,
            "description": "Valor controlado do item selecionado"
          },
          {
            "name": "defaultValue",
            "type": "string",
            "required": false,
            "description": "Valor selecionado inicial (não controlado)"
          },
          {
            "name": "onValueChange",
            "type": "(value: string) => void",
            "required": false,
            "description": "Callback chamado quando a vista selecionada muda"
          },
          {
            "name": "views",
            "type": "Record<string, { columns: ColumnDef<T, any>[]; data: T[] }>",
            "required": false,
            "description": "Mapa de vistas: cada chave corresponde ao `value` de um item do toggle.\nQuando presente, o TableV2 alterna internamente entre as colunas e dados de cada vista."
          }
        ]
      },
      {
        "name": "ViewToggleItem",
        "description": "Item de um ToggleButton de vista da tabela.",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "description": "Valor único do item"
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": true,
            "description": "Ícone exibido no botão (iconOnly)"
          },
          {
            "name": "tooltipText",
            "type": "string",
            "required": false,
            "description": "Texto do tooltip exibido no hover"
          }
        ]
      }
    ],
    "examples": [
      "<TableV2\n  columns={columns}\n  data={data}\n  enableSorting\n  rowSelection={{ onRowChange: (rows, keys) => console.log(rows, keys) }}\n  loading={isLoading}\n/>"
    ],
    "keywords": [
      "tablev",
      "props",
      "componente"
    ]
  },
  {
    "name": "TextArea",
    "description": "Props completas do TextArea, incluindo a configuração de tooltip.\n\nO tooltip é ativado automaticamente quando `tooltipText` é informado,\ne as props `tooltipSide` e `tooltipAlign` ficam disponíveis para posicionamento.",
    "category": "Components",
    "props": [
      {
        "name": "value",
        "type": "string",
        "required": false,
        "description": "Valor controlado do campo"
      },
      {
        "name": "onChange",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (value) => void"
      },
      {
        "name": "label",
        "type": "string",
        "required": false,
        "description": "Label do campo"
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto de ajuda exibido abaixo do campo"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro exibida no campo.\nUsada tanto pela validação interna (required, etc.)\nquanto pelo controle externo via formulários (react-hook-form, formik, etc.)"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.)"
      },
      {
        "name": "resize",
        "type": "'none' | 'vertical' | 'both'",
        "required": false,
        "description": "Controla o redimensionamento do textarea"
      },
      {
        "name": "charCount",
        "type": "boolean",
        "required": false,
        "description": "Exibe contador de caracteres (requer maxLength)"
      },
      {
        "name": "height",
        "type": "number",
        "required": false,
        "description": "Altura do textarea em pixels"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "virtualKeyboard",
        "type": "'default' | 'numeric'",
        "required": false,
        "description": "Tipo do teclado virtual (padrão: undefined = desabilitado)"
      },
      {
        "name": "tooltipSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Lado em que o tooltip será exibido",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipAlign",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "description": "Alinhamento do tooltip",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipText",
        "type": "string",
        "required": false,
        "description": "Texto do tooltip exibido no hover"
      }
    ],
    "extends": [
      "Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange' | 'value'>"
    ],
    "types": [],
    "examples": [],
    "keywords": [
      "textarea",
      "props",
      "completas",
      "incluindo",
      "configuração",
      "tooltip",
      "ativado",
      "automaticamente",
      "quando",
      "tooltiptext",
      "informado",
      "tooltipside",
      "tooltipalign",
      "ficam",
      "disponíveis",
      "para",
      "posicionamento"
    ]
  },
  {
    "name": "TextField",
    "description": "Props completas do TextField, incluindo a configuração de tooltip.\n\nO tooltip é ativado automaticamente quando `tooltipText` é informado,\ne as props `tooltipSide` e `tooltipAlign` ficam disponíveis para posicionamento.",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "value",
        "type": "string | number",
        "required": false,
        "description": "Valor controlado do campo"
      },
      {
        "name": "onChange",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback executado quando o valor muda: (value) => void"
      },
      {
        "name": "label",
        "type": "string",
        "required": false,
        "description": "Label do campo"
      },
      {
        "name": "type",
        "type": "'text' | 'email' | 'password' | 'number' | 'tel' | 'url'",
        "required": false,
        "description": "Tipo do input"
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto de ajuda exibido abaixo do campo"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro exibida no campo.\nUsada tanto pela validação interna (required, formato, etc.)\nquanto pelo controle externo via formulários (react-hook-form, formik, etc.)"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Sinaliza erro externo para controle via formulários (react-hook-form, formik, etc.)"
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone a ser exibido no campo"
      },
      {
        "name": "virtualKeyboard",
        "type": "'default' | 'numeric'",
        "required": false,
        "description": "Tipo do teclado virtual (padrão: undefined = desabilitado)"
      },
      {
        "name": "attachedToVirtualKeyboard",
        "type": "boolean",
        "required": false,
        "description": "Aplica variação visual para uso acoplado ao VirtualKeyboard no modo fixed, essa prop é de uso exclusivo do VirtualKeyboard no modo fixed"
      },
      {
        "name": "disableAutoComplete",
        "type": "boolean",
        "required": false,
        "description": "Desabilita o autocomplete nativo do browser (padrão: false)"
      },
      {
        "name": "tooltipSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Lado em que o tooltip será exibido",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipAlign",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "description": "Alinhamento do tooltip",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipText",
        "type": "string",
        "required": false,
        "description": "Texto do tooltip exibido no hover"
      }
    ],
    "extends": [
      "Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'>"
    ],
    "types": [],
    "examples": [
      "<TextField \n  label=\"Email\"\n  type=\"email\"\n  value={email}\n  onChange={setEmail}\n  placeholder=\"Digite seu email\"\n/>",
      "<TextField \n  label=\"Senha\"\n  type=\"password\"\n  required\n  helperText=\"Mínimo 8 caracteres\"\n  errorMessage={error}\n  tooltipText=\"Deve conter letras e números\"\n  icon={<LockIcon />}\n/>"
    ],
    "keywords": [
      "textfield",
      "props",
      "completas",
      "incluindo",
      "configuração",
      "tooltip",
      "ativado",
      "automaticamente",
      "quando",
      "tooltiptext",
      "informado",
      "tooltipside",
      "tooltipalign",
      "ficam",
      "disponíveis",
      "para",
      "posicionamento"
    ]
  },
  {
    "name": "Toast",
    "description": "Props do componente individual de notificação `Toast`.\n\nEstende {@link BaseProps} e os atributos nativos do `Toast.Root` do Radix UI,\nexcluindo as propriedades controladas internamente (`open`, `onOpenChange`,\n`duration`, `className`).",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "title",
        "type": "string",
        "required": true,
        "description": "Título principal exibido no toast."
      },
      {
        "name": "automaticClose",
        "type": "boolean",
        "required": false,
        "defaultValue": "true",
        "description": "Define se o toast fecha automaticamente após o tempo definido em `duration`."
      },
      {
        "name": "duration",
        "type": "number",
        "required": false,
        "defaultValue": "5000",
        "description": "Tempo em milissegundos até o toast fechar automaticamente.\nSó tem efeito quando `automaticClose` é `true`."
      },
      {
        "name": "icon",
        "type": "React.ReactNode",
        "required": false,
        "description": "Ícone customizado exibido no toast.\nQuando fornecido, substitui o ícone gerado automaticamente por `iconType`."
      },
      {
        "name": "iconClosed",
        "type": "React.ReactNode",
        "required": false,
        "defaultValue": "<Dismiss16Filled />",
        "description": "Ícone exibido no botão de fechar o toast."
      },
      {
        "name": "iconType",
        "type": "'Info' | 'Success' | 'Alert'",
        "required": false,
        "defaultValue": "'Info'",
        "description": "Tipo do ícone exibido automaticamente no toast.\n\n- `'Info'` → ícone informativo (`Info20Filled`)\n- `'Success'` → ícone de sucesso (`CheckmarkCircle20Filled`)\n- `'Alert'` → ícone de alerta/erro (`Warning20Filled`)\n\nIgnorado quando a prop `icon` for fornecida."
      }
    ],
    "extends": [
      "Omit<React.ComponentPropsWithoutRef<typeof Toast.Root>, 'open' | 'onOpenChange' | 'duration' | 'className'>"
    ],
    "types": [],
    "examples": [
      "showToast({\n  title: 'Sucesso!',\n  iconType: 'Success',\n  duration: 3000,\n});"
    ],
    "keywords": [
      "toast",
      "props",
      "componente",
      "individual",
      "notificação",
      "estende",
      "link",
      "baseprops",
      "atributos",
      "nativos",
      "root",
      "radix",
      "excluindo",
      "propriedades",
      "controladas",
      "internamente",
      "open",
      "onopenchange",
      "duration",
      "classname"
    ]
  },
  {
    "name": "ToggleButton",
    "description": "Props do componente ToggleButton",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "scale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala visual do componente"
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos CSS inline adicionais"
      },
      {
        "name": "mode",
        "type": "'simple' | 'combined'",
        "required": false,
        "description": "Modo do componente: `'simple'` (toggle único, padrão) ou `'combined'` (grupo de toggles)"
      },
      {
        "name": "size",
        "type": "'sm' | 'lg'",
        "required": false,
        "description": "Tamanho do componente: `'lg'` (padrão) ou `'sm'`"
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "required": false,
        "description": "Ícone exibido à esquerda do conteúdo (modo simple)"
      },
      {
        "name": "iconOnly",
        "type": "boolean",
        "required": false,
        "description": "Exibe somente o ícone, sem texto (modo simple)"
      },
      {
        "name": "label",
        "type": "string",
        "required": false,
        "description": "Texto exibido no botão (modo simple)"
      },
      {
        "name": "pressed",
        "type": "boolean",
        "required": false,
        "description": "Estado pressionado controlado (modo simple)"
      },
      {
        "name": "defaultPressed",
        "type": "boolean",
        "required": false,
        "description": "Estado pressionado padrão não controlado (modo simple)"
      },
      {
        "name": "onPressedChange",
        "type": "(pressed: boolean) => void",
        "required": false,
        "description": "Callback ao alterar estado pressionado: `(pressed: boolean) => void` (modo simple)"
      },
      {
        "name": "items",
        "type": "ToggleGroupItem[]",
        "required": false,
        "description": "Items do grupo de toggles"
      },
      {
        "name": "expandOnSelect",
        "type": "boolean",
        "required": false,
        "description": "Exibe somente o ícone dos itens não selecionados; ícone + label no item selecionado.\nAplica-se a todos os itens do grupo. Pode ser sobrescrito individualmente via `item.expandOnSelect`."
      },
      {
        "name": "requireSelection",
        "type": "boolean",
        "required": false,
        "description": "Impede desmarcar o item ativo ao clicar novamente nele, garantindo que sempre haja uma seleção.\nAplica-se somente quando `selectionType=\"single\"` (ignorado em `\"multiple\"`)."
      },
      {
        "name": "selectionType",
        "type": "'single' | 'multiple'",
        "required": false,
        "description": ""
      },
      {
        "name": "value",
        "type": "string | string[]",
        "required": false,
        "description": "Valor do Toggle selecionado controlado"
      },
      {
        "name": "defaultValue",
        "type": "string | string[]",
        "required": false,
        "description": "Valor do Toggle selecionado padrão (não controlado)"
      },
      {
        "name": "onValueChange",
        "type": "((value: string) => void) | ((value: string[]) => void)",
        "required": false,
        "description": "Callback chamado quando o Toggle selecionado muda.\nRetorna o `value` do Toggle selecionado."
      },
      {
        "name": "tooltipSide",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "description": "Lado em que o tooltip será exibido",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipAlign",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "description": "Alinhamento do tooltip",
        "requires": [
          {
            "prop": "tooltipText"
          }
        ]
      },
      {
        "name": "tooltipText",
        "type": "string",
        "required": false,
        "description": "Texto do tooltip exibido no hover"
      }
    ],
    "extends": [],
    "types": [
      {
        "name": "ToggleGroupItem",
        "description": "Item de um ToggleGroup",
        "props": [
          {
            "name": "value",
            "type": "string",
            "required": true,
            "description": "Valor único do item (usado em `value` e `onValueChange`)"
          },
          {
            "name": "label",
            "type": "ReactNode",
            "required": false,
            "description": "Conteúdo textual ou nó React exibido no item"
          },
          {
            "name": "icon",
            "type": "ReactNode",
            "required": false,
            "description": "Ícone exibido à esquerda do label"
          },
          {
            "name": "iconOnly",
            "type": "boolean",
            "required": false,
            "description": "Exibe somente o ícone, sem label"
          },
          {
            "name": "expandOnSelect",
            "type": "boolean",
            "required": false,
            "description": "Exibe somente o ícone quando não selecionado; ícone + label quando selecionado"
          },
          {
            "name": "disabled",
            "type": "boolean",
            "required": false,
            "description": "Desabilita o item, impedindo sua seleção"
          }
        ]
      }
    ],
    "examples": [
      "// Toggle único (modo simple — padrão)\n<ToggleButton mode=\"simple\" onPressedChange={(pressed) => console.log(pressed)}>\n  Negrito\n</ToggleButton>",
      "// Grupo de toggles (modo combined)\n<ToggleButton\n  mode=\"combined\"\n  selectionType=\"single\"\n  items={[\n    { value: 'left', label: 'Esquerda' },\n    { value: 'center', label: 'Centro' },\n    { value: 'right', label: 'Direita' },\n  ]}\n  onValueChange={(value) => console.log(value)}\n/>"
    ],
    "keywords": [
      "togglebutton",
      "props",
      "componente"
    ]
  },
  {
    "name": "Tooltip",
    "description": "",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classe CSS opcional"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "defaultValue": "false",
        "description": "Quando `true`, a dica não abre (nem por hover, foco ou `open`/`defaultOpen`) e o\n`children` não recebe `aria-describedby`. O `children` continua montado no mesmo\nlugar, então ligar e desligar não o remonta nem tira o foco dele.\nUse para não exibir a dica em componentes desabilitados ou ocupados."
      },
      {
        "name": "text",
        "type": "React.ReactNode",
        "required": true,
        "description": "Conteúdo textual exibido dentro do tooltip"
      },
      {
        "name": "side",
        "type": "'top' | 'right' | 'bottom' | 'left'",
        "required": false,
        "defaultValue": "'bottom'",
        "description": "Lado em que o tooltip aparece em relação ao elemento filho."
      },
      {
        "name": "align",
        "type": "'start' | 'center' | 'end'",
        "required": false,
        "defaultValue": "'start'",
        "description": "Alinhamento do tooltip em relação ao elemento filho."
      },
      {
        "name": "sideOffset",
        "type": "number",
        "required": false,
        "defaultValue": "10",
        "description": "Deslocamento em pixels no eixo lateral (side) entre o tooltip e o elemento filho."
      },
      {
        "name": "alignOffset",
        "type": "number",
        "required": false,
        "description": "Deslocamento em pixels no eixo de alinhamento"
      },
      {
        "name": "maxWidth",
        "type": "number",
        "required": false,
        "description": "Largura máxima do tooltip em pixels. Tem precedência sobre `style.maxWidth`.\nCom largura máxima (por esta prop ou por `style.maxWidth`) o texto quebra linha."
      },
      {
        "name": "style",
        "type": "React.CSSProperties",
        "required": false,
        "description": "Estilos inline do conteúdo do tooltip, mesclados com o `maxWidth` calculado"
      },
      {
        "name": "children",
        "type": "React.ReactNode",
        "required": true,
        "description": "Elemento que dispara o tooltip ao hover e ao foco. Por padrão fica dentro de um\n`<span>`, que recebe o `aria-describedby`. Com `asChild`, o próprio filho é o trigger."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "required": false,
        "defaultValue": "false",
        "description": "Usa o filho como trigger, sem o `<span>`: ele recebe o `aria-describedby` e o leitor de\ntela anuncia a dica no elemento focado. O filho precisa ser um único elemento que\nrepasse `ref` e props ao DOM (como `<button>` ou `Button`). Um elemento `disabled` nativo\nnão dispara eventos de ponteiro, então o hover não abre a dica nele."
      },
      {
        "name": "open",
        "type": "boolean",
        "required": false,
        "description": "Estado de abertura controlado. Use junto com `onOpenChange`."
      },
      {
        "name": "defaultOpen",
        "type": "boolean",
        "required": false,
        "defaultValue": "false",
        "description": "Estado de abertura inicial quando não controlado."
      },
      {
        "name": "onOpenChange",
        "type": "(open: boolean) => void",
        "required": false,
        "description": "Chamado quando o estado de abertura muda"
      },
      {
        "name": "delayDuration",
        "type": "number",
        "required": false,
        "defaultValue": "700",
        "description": "Tempo em milissegundos entre o hover no elemento e a abertura do tooltip."
      },
      {
        "name": "disableHoverableContent",
        "type": "boolean",
        "required": false,
        "defaultValue": "false",
        "description": "Quando `true`, o tooltip fecha assim que o ponteiro sai do elemento,\nmesmo que vá para cima do próprio tooltip."
      }
    ],
    "extends": [],
    "types": [],
    "examples": [],
    "keywords": [
      "tooltip"
    ]
  },
  {
    "name": "VerificationCode",
    "description": "Props do componente VerificationCode",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "disabled",
        "type": "boolean",
        "required": false,
        "description": "Quando `true`, desabilita interações com o componente"
      },
      {
        "name": "length",
        "type": "number",
        "required": false,
        "description": "Número de campos/dígitos (padrão: 6)"
      },
      {
        "name": "validationType",
        "type": "'numeric' | 'alphanumeric' | 'alpha'",
        "required": false,
        "description": "Tipo de validação aceita pelo campo (padrão: 'numeric')"
      },
      {
        "name": "value",
        "type": "string",
        "required": false,
        "description": "Valor controlado do campo"
      },
      {
        "name": "defaultValue",
        "type": "string",
        "required": false,
        "description": "Valor inicial não controlado"
      },
      {
        "name": "onValueChange",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback chamado quando o valor muda"
      },
      {
        "name": "autoSubmit",
        "type": "boolean",
        "required": false,
        "description": "Submete o formulário associado automaticamente ao completar"
      },
      {
        "name": "onAutoSubmit",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback chamado ao completar (quando autoSubmit está ativo)"
      },
      {
        "name": "name",
        "type": "string",
        "required": false,
        "description": "Nome do campo para envio em formulários"
      },
      {
        "name": "form",
        "type": "string",
        "required": false,
        "description": "ID do formulário associado"
      },
      {
        "name": "hasError",
        "type": "boolean",
        "required": false,
        "description": "Define se o campo está em estado de erro"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro exibida abaixo do componente"
      },
      {
        "name": "readOnly",
        "type": "boolean",
        "required": false,
        "description": "Define o campo como somente leitura"
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "<VerificationCode\n  length={6}\n  validationType=\"numeric\"\n  onValueChange={(v) => console.log(v)}\n/>",
      "<VerificationCode\n  length={4}\n  name=\"otp\"\n  autoSubmit\n  onAutoSubmit={(v) => handleVerify(v)}\n  hasError={!!error}\n  errorMessage=\"Código inválido\"\n/>"
    ],
    "keywords": [
      "verificationcode",
      "props",
      "componente"
    ]
  },
  {
    "name": "VirtualKeyboard",
    "description": "Props do componente VirtualKeyboard",
    "category": "Components",
    "props": [
      {
        "name": "id",
        "type": "string",
        "required": false,
        "description": "Identificador único do elemento HTML"
      },
      {
        "name": "className",
        "type": "string",
        "required": false,
        "description": "Classes CSS adicionais a serem aplicadas ao componente"
      },
      {
        "name": "variant",
        "type": "'native' | 'fixed'",
        "required": false,
        "defaultValue": "'native'",
        "description": "Modo de exibição do teclado.\n- `native`: comporta-se como teclado nativo (acionamento por foco — futuramente implementado).\n- `fixed`: teclado fixo na tela com um TextField próprio acima."
      },
      {
        "name": "value",
        "type": "string",
        "required": false,
        "description": "Valor controlado do input vinculado ao teclado"
      },
      {
        "name": "type",
        "type": "'default' | 'numeric'",
        "required": false,
        "description": "Tipo do teclado (padrão: \"default\")"
      },
      {
        "name": "onChange",
        "type": "(value: string) => void",
        "required": false,
        "description": "Callback executado quando o valor do input muda: (value) => void"
      },
      {
        "name": "onKeyPress",
        "type": "(key: string) => void",
        "required": false,
        "description": "Callback executado quando uma tecla é pressionada: (key) => void"
      },
      {
        "name": "onEnterPress",
        "type": "() => void",
        "required": false,
        "description": "Callback executado quando a tecla Enter é pressionada"
      },
      {
        "name": "onTypeChange",
        "type": "(type: ('default' | 'numeric')) => void",
        "required": false,
        "description": "Callback executado sempre que o `type` do teclado muda.\nÚtil para que o consumidor saiba o tipo atual e possa reagir à mudança\n(ex.: buscar dados diferentes, ajustar layout, etc.).\n\nSempre dispara na montagem inicial, servindo como fallback para consulta do tipo atual."
      },
      {
        "name": "maxLength",
        "type": "number",
        "required": false,
        "description": "Limite máximo de caracteres"
      },
      {
        "name": "Emoji",
        "type": "boolean",
        "required": false,
        "description": "Controla a exibição do botão {emoticon} nos layouts suportados"
      },
      {
        "name": "placeholder",
        "type": "string",
        "required": false,
        "description": "Placeholder do TextField exibido no modo `fixed`"
      },
      {
        "name": "textFieldScale",
        "type": "1 | 1.5 | 2",
        "required": false,
        "description": "Escala do TextField exibido no modo `fixed`"
      },
      {
        "name": "showEnterKey",
        "type": "boolean",
        "required": false,
        "defaultValue": "true",
        "description": "Controla a exibição da tecla Enter no teclado."
      },
      {
        "name": "showTypeSwitchKey",
        "type": "boolean",
        "required": false,
        "defaultValue": "true",
        "description": "Controla a exibição da tecla de alternância entre os layouts default (\"123\") e numeric (\"ABC\").\nQuando `false`, a tecla \"123\" (no layout default) é removida — a tecla espaço cresce para ocupar o espaço —\ne a tecla \"ABC\" (no layout numeric) é substituída por um espaço vazio."
      },
      {
        "name": "numpadWithEnter",
        "type": "boolean",
        "required": false,
        "defaultValue": "false",
        "description": "Quando `true`, exibe o numpad numérico no formato de 4 colunas (estilo iOS nativo),\ncom as teclas `-`, `↵` `_`, `⌫` e `→|` (enter/submit).\nSó tem efeito quando `type=\"numeric\"` e `variant=\"native\"`."
      },
      {
        "name": "nativeHeight",
        "type": "string",
        "required": false,
        "description": "Altura do teclado no modo `native` (overlay). Aceita qualquer valor CSS válido\nde altura (ex.: `'320px'`, `'50dvh'`, `'40%'`).\nSe omitido, o teclado usa uma altura fluida padrão baseada no viewport\n(`clamp(280px, 45dvh, 420px)`).\nIndependente do valor informado, a altura nunca fica menor que 280px (piso mínimo).\nSó tem efeito quando `variant=\"native\"`."
      },
      {
        "name": "helperText",
        "type": "string",
        "required": false,
        "description": "Texto de ajuda do TextField exibido no modo `fixed`"
      },
      {
        "name": "error",
        "type": "boolean",
        "required": false,
        "description": "Sinaliza erro no TextField exibido no modo `fixed`"
      },
      {
        "name": "errorMessage",
        "type": "string",
        "required": false,
        "description": "Mensagem de erro do TextField exibido no modo `fixed`"
      },
      {
        "name": "targetRef",
        "type": "RefObject<HTMLInputElement | HTMLTextAreaElement | null>",
        "required": false,
        "description": "Ref para o campo de input que aciona o teclado no modo `native`.\nO teclado aparece ao focar no elemento referenciado e some ao perder o foco.\nSe omitido no modo `native`, o teclado permanece sempre visível."
      }
    ],
    "extends": [],
    "types": [],
    "examples": [
      "// Modo fixed: teclado sempre visível com TextField próprio\n<VirtualKeyboard\n  variant=\"fixed\"\n  type=\"default\"\n  onChange={(value) => setValue(value)}\n/>",
      "// Modo native: teclado gerenciado externamente (futuramente acionado por foco)\n<VirtualKeyboard\n  variant=\"native\"\n  type=\"numeric\"\n  value={pin}\n  onChange={setPin}\n  maxLength={4}\n/>"
    ],
    "keywords": [
      "virtualkeyboard",
      "props",
      "componente"
    ]
  }
];

export const COMPONENT_NAMES = COMPONENTS.map((c) => c.name);

/** Every name exported by @giro-ds/react (components, G_ aliases, types, hooks). */
export const REACT_EXPORTS: string[] = ["Avatar","AvatarProps","Badge","BadgeProps","Button","ButtonProps","Calendar","CalendarProps","Callout","CalloutProps","Card","CardProps","Checkbox","CheckboxProps","Chips","ChipsProps","Container","ContainerProps","DatePicker","DatePickerProps","DateRange","Dialog","DialogProps","Drawer","DrawerProps","FileUpload","FileUploadProps","Filter","FilterProps","G_Avatar","G_Badge","G_Button","G_Calendar","G_Callout","G_Card","G_Checkbox","G_Chips","G_Container","G_DatePicker","G_Dialog","G_Drawer","G_FileUpload","G_Filter","G_ListItem","G_Menu","G_Modal","G_Popover","G_Quantity","G_Radio","G_Search","G_Select","G_Switch","G_TableV2","G_TextArea","G_TextField","G_Toast","G_ToastContainer","G_ToastProvider","G_ToggleButton","G_Tooltip","G_VerificationCode","G_VirtualKeyboard","ListItem","ListItemProps","Menu","MenuProps","Modal","ModalProps","Popover","PopoverProps","Quantity","QuantityProps","Radio","RadioGroupProps","RadioProps","Search","SearchProps","Select","SelectProps","Switch","SwitchProps","TableColumnDefinition","TableV2","TableV2FooterProps","TableV2HeaderProps","TableV2Props","TextArea","TextAreaProps","TextField","TextFieldProps","Toast","ToastContainer","ToastProps","ToastProvider","ToggleButton","ToggleButtonMode","ToggleButtonProps","ToggleGroupItem","ToggleGroupType","Tooltip","TooltipProps","VerificationCode","VerificationCodeProps","VirtualKeyboard","VirtualKeyboardProps","VirtualKeyboardVariant","createTableColumnHelper","normalizeText","useApiSimulation","useInfiniteScroll","useToast"];

/** Native attributes (React's types) every component with `extends` takes. */
export const SHARED_NATIVE_ATTRIBUTES: string[] = ["about","accessKey","autoCapitalize","autoCorrect","autoFocus","autoSave","content","contentEditable","contextMenu","dangerouslySetInnerHTML","datatype","defaultChecked","draggable","enterKeyHint","exportparts","hidden","inert","inlist","inputMode","is","itemID","itemProp","itemRef","itemScope","itemType","lang","nonce","onAbort","onAbortCapture","onAnimationEnd","onAnimationEndCapture","onAnimationIteration","onAnimationIterationCapture","onAnimationStart","onAnimationStartCapture","onAuxClick","onAuxClickCapture","onBeforeInput","onBeforeInputCapture","onBeforeToggle","onBlurCapture","onCanPlay","onCanPlayCapture","onCanPlayThrough","onCanPlayThroughCapture","onChangeCapture","onClickCapture","onCompositionEnd","onCompositionEndCapture","onCompositionStart","onCompositionStartCapture","onCompositionUpdate","onCompositionUpdateCapture","onContextMenu","onContextMenuCapture","onCopy","onCopyCapture","onCut","onCutCapture","onDoubleClick","onDoubleClickCapture","onDrag","onDragCapture","onDragEnd","onDragEndCapture","onDragEnter","onDragEnterCapture","onDragExit","onDragExitCapture","onDragLeave","onDragLeaveCapture","onDragOver","onDragOverCapture","onDragStart","onDragStartCapture","onDrop","onDropCapture","onDurationChange","onDurationChangeCapture","onEmptied","onEmptiedCapture","onEncrypted","onEncryptedCapture","onEnded","onEndedCapture","onError","onErrorCapture","onFocusCapture","onGotPointerCapture","onGotPointerCaptureCapture","onInput","onInputCapture","onInvalid","onInvalidCapture","onKeyDownCapture","onKeyPress","onKeyPressCapture","onKeyUp","onKeyUpCapture","onLoad","onLoadCapture","onLoadStart","onLoadStartCapture","onLoadedData","onLoadedDataCapture","onLoadedMetadata","onLoadedMetadataCapture","onLostPointerCapture","onLostPointerCaptureCapture","onMouseDownCapture","onMouseEnter","onMouseLeave","onMouseMove","onMouseMoveCapture","onMouseOut","onMouseOutCapture","onMouseOver","onMouseOverCapture","onMouseUp","onMouseUpCapture","onPaste","onPasteCapture","onPause","onPauseCapture","onPlay","onPlayCapture","onPlaying","onPlayingCapture","onPointerCancel","onPointerCancelCapture","onPointerDown","onPointerDownCapture","onPointerEnter","onPointerLeave","onPointerMove","onPointerMoveCapture","onPointerOut","onPointerOutCapture","onPointerOver","onPointerOverCapture","onPointerUp","onPointerUpCapture","onProgress","onProgressCapture","onRateChange","onRateChangeCapture","onReset","onResetCapture","onScroll","onScrollCapture","onScrollEnd","onScrollEndCapture","onSeeked","onSeekedCapture","onSeeking","onSeekingCapture","onSelect","onSelectCapture","onStalled","onStalledCapture","onSubmit","onSubmitCapture","onSuspend","onSuspendCapture","onTimeUpdate","onTimeUpdateCapture","onToggle","onTouchCancel","onTouchCancelCapture","onTouchEnd","onTouchEndCapture","onTouchMove","onTouchMoveCapture","onTouchStart","onTouchStartCapture","onTransitionCancel","onTransitionCancelCapture","onTransitionEnd","onTransitionEndCapture","onTransitionRun","onTransitionRunCapture","onTransitionStart","onTransitionStartCapture","onVolumeChange","onVolumeChangeCapture","onWaiting","onWaitingCapture","onWheel","onWheelCapture","part","popover","popoverTarget","popoverTargetAction","prefix","property","radioGroup","resource","results","rev","role","security","slot","spellCheck","suppressContentEditableWarning","suppressHydrationWarning","tabIndex","translate","typeof","unselectable","vocab"];

/** The other native attributes, by component. Only components with `extends` are here. */
export const NATIVE_ATTRIBUTES: Record<string, string[]> = {"Button":["color","defaultValue","dir","download","form","formAction","formEncType","formMethod","formNoValidate","formTarget","hrefLang","media","name","onBlur","onChange","onFocus","onKeyDown","onMouseDown","ping","referrerPolicy","title","value"],"Callout":["children","color","defaultValue","dir","onBlur","onChange","onClick","onFocus","onKeyDown","onMouseDown","rel","style"],"Chips":["defaultValue","dir","onBlur","onChange","onClick","onFocus","onKeyDown","onMouseDown","rel","title"],"Dialog":["children","color","defaultValue","dir","onBlur","onChange","onClick","onFocus","onKeyDown","onMouseDown","rel","style"],"FileUpload":["alt","autoComplete","capture","checked","children","color","defaultValue","dir","form","formAction","formEncType","formMethod","formNoValidate","formTarget","height","list","max","maxLength","min","minLength","name","onBlur","onClick","onFocus","onKeyDown","onMouseDown","pattern","placeholder","readOnly","rel","required","size","src","step","style","title","type","width"],"Quantity":["children","color","defaultValue","dir","onBlur","onClick","onFocus","onKeyDown","onMouseDown","rel","title"],"Radio":["children","color","onBlur","onChange","onClick","onFocus","onKeyDown","onMouseDown","rel","title"],"Search":["accept","alt","autoComplete","capture","checked","children","color","dir","form","formAction","formEncType","formMethod","formNoValidate","formTarget","height","key","list","max","maxLength","min","minLength","multiple","name","pattern","readOnly","rel","required","size","src","step","title","type","width"],"TextArea":["autoComplete","children","color","cols","defaultValue","dir","dirName","disabled","form","id","maxLength","minLength","name","onBlur","onClick","onFocus","onKeyDown","onMouseDown","placeholder","readOnly","rel","required","rows","style","title","wrap"],"TextField":["accept","alt","autoComplete","capture","checked","children","color","defaultValue","dir","form","formAction","formEncType","formMethod","formNoValidate","formTarget","height","list","max","maxLength","min","minLength","multiple","name","onBlur","onClick","onFocus","onKeyDown","onMouseDown","pattern","placeholder","readOnly","rel","required","size","src","step","title","width"],"Toast":["asChild","children","color","defaultOpen","defaultValue","dir","forceMount","key","onBlur","onChange","onClick","onEscapeKeyDown","onFocus","onKeyDown","onMouseDown","onResume","onSwipeCancel","onSwipeEnd","onSwipeMove","onSwipeStart","rel","style","type","value"]};
