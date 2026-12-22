/**
 * Diretrizes executáveis: as regras do Giro que dá para conferir no código.
 *
 * Cada regra tem duas faces e uma fonte só, esta lista:
 * - o texto: a regra, o porquê e o par Evite / Prefira, que o Giro Hub mostra na página da
 *   diretriz e entrega à IA (/ai/instrucoes.md, get-giro-system-prompt);
 * - a conferência: lib/guideline-audit.ts (textos e acessibilidade), lib/css-audit.ts (tokens)
 *   e lib/usage-audit.ts (API), que rodam no Giro MCP e no console do Hub.
 *
 * Uma regra nova entra aqui com a conferência dela; a página e as instruções acompanham.
 */

/**
 * Endereço público do Giro Hub, onde estão as diretrizes. Fonte única: o Hub (`site` no
 * astro.config.mjs), o Storybook e o Widgetbook (scripts/generate-docs.mjs) leem daqui.
 */
export const HUB_SITE = 'https://giro.zanthusonline.com.br';

export type GuidelineId =
  | 'button-verb'
  | 'action-words'
  | 'label-punctuation'
  | 'field-label'
  | 'icon-button-name'
  | 'token-color'
  | 'token-length'
  | 'token-semantic'
  | 'api-exists'
  | 'api-required'
  | 'api-deprecated'
  | 'flutter-theme'
  | 'flutter-giro-widget'
  | 'icons-fluent';

export interface Guideline {
  id: GuidelineId;
  /** O nome curto da regra. */
  title: string;
  /** A regra, como a diretriz diz. */
  rule: string;
  /** Por que ela existe. */
  why: string;
  /** A diretriz no Hub: caminho (com âncora, quando há) e nome. */
  page: { path: string; title: string };
  /** O par de exemplos, em código. */
  avoid: string;
  prefer: string;
  /** Linguagem dos exemplos, quando é Dart (sem isto: JSX se começa com `<`, senão CSS). */
  lang?: 'dart';
}

export const GUIDELINES: Guideline[] = [
  {
    id: 'button-verb',
    title: 'Botão com verbo no infinitivo',
    rule: 'O texto do botão começa com um verbo no infinitivo, com o objeto quando ajuda. Sem “Ok”, “Sim” ou “Não”.',
    why: 'A pessoa sabe o que vai acontecer antes de clicar.',
    page: { path: '/fundamentos/escrita#componentes', title: 'Escrita' },
    avoid: '<Dialog textPrimaryAction="Sim" textSecondaryAction="Não" />',
    prefer: '<Dialog textPrimaryAction="Excluir" textSecondaryAction="Cancelar" />',
  },
  {
    id: 'action-words',
    title: 'A mesma palavra para a mesma ação',
    rule: 'Entrar e Sair, Cadastrar e Excluir, Editar. Não use Logar, Deslogar, Deletar, Inserir, Alterar nem Modificar.',
    why: 'O mesmo termo em todos os produtos: quem aprende num já sabe no outro.',
    page: { path: '/fundamentos/escrita#gramatica', title: 'Escrita' },
    avoid: '<Button>Deletar</Button>',
    prefer: '<Button>Excluir</Button>',
  },
  {
    id: 'label-punctuation',
    title: 'Botão e rótulo sem pontuação no fim',
    rule: 'Botão, rótulo e título não terminam em ponto final, exclamação ou dois-pontos.',
    why: 'São nomes, não frases. O ponto fica para o texto de apoio e as mensagens.',
    page: { path: '/fundamentos/escrita#gramatica', title: 'Escrita' },
    avoid: '<TextField label="CNPJ:" />',
    prefer: '<TextField label="CNPJ" />',
  },
  {
    id: 'field-label',
    title: 'Campo com rótulo visível',
    rule: 'Todo campo tem label. O placeholder some ao digitar e não substitui o rótulo.',
    why: 'Sem rótulo, a pessoa perde a referência enquanto digita e o leitor de tela não anuncia o campo.',
    page: { path: '/fundamentos/formularios#rotulos', title: 'Formulários' },
    avoid: '<TextField placeholder="CNPJ" />',
    prefer: '<TextField label="CNPJ" helperText="Só os números" />',
  },
  {
    id: 'icon-button-name',
    title: 'Botão só com ícone tem nome',
    rule: 'Um Button com iconOnly leva ariaLabel com a ação: “Excluir pedido”, não “Lixeira”.',
    why: 'O leitor de tela anuncia o nome. Sem ele, a pessoa ouve só “botão”.',
    page: { path: '/fundamentos/acessibilidade#nomes', title: 'Acessibilidade' },
    avoid: '<Button iconOnly icon={<Delete20Regular />} />',
    prefer: '<Button iconOnly icon={<Delete20Regular />} ariaLabel="Excluir pedido" />',
  },
  {
    id: 'token-color',
    title: 'Cor só por token semântico',
    rule: 'A cor vem do token do papel: texto, fundo, superfície, borda ou ícone. Sem hex, rgb ou hsl no CSS, nem Color(0x…) ou Colors no Flutter.',
    why: 'O token acompanha o tema escuro e a marca do produto. O valor fixo fica igual nos dois.',
    page: { path: '/fundamentos/cores', title: 'Cores' },
    avoid: 'color: #B4052F;',
    prefer: 'color: var(--color-text-alert);',
  },
  {
    id: 'token-length',
    title: 'Espaço, raio e tamanho por token',
    rule: 'Padding, gap, margem, raio e tamanho vêm dos tokens de espaço, raio e tamanho, escolhidos pelo papel. No Flutter, de GiroTokens.',
    why: 'A escala mantém o mesmo ritmo em todos os produtos e muda num lugar só.',
    page: { path: '/fundamentos/espacamento', title: 'Espaçamento e tamanho' },
    avoid: 'padding: 16px;',
    prefer: 'padding: var(--space-inset-md);',
  },
  {
    id: 'token-semantic',
    title: 'Só tokens semânticos',
    rule: 'Não use tokens core (--color-neutral-900) nem legados (--color-brand-primary-default). A única sobrescrita é o contrato de marca, no :root.',
    why: 'Os tokens core e os legados não seguem o tema escuro nem a marca do produto.',
    page: { path: '/fundamentos/temas#regras', title: 'Temas e marca' },
    avoid: 'color: var(--color-neutral-900);',
    prefer: 'color: var(--color-text-primary);',
  },
  {
    id: 'api-exists',
    title: 'Só componentes e props que existem',
    rule: 'Importe só o que o @giro-ds/react exporta e use só as props de cada componente.',
    why: 'Uma prop inventada pode compilar e não fazer nada.',
    page: { path: '/componentes', title: 'Catálogo de componentes' },
    avoid: '<Select variant="text" items={stores} onChange={onPick} />',
    prefer: '<Select variant="text" items={stores} onValueChange={onPick} />',
  },
  {
    id: 'api-required',
    title: 'Props obrigatórias',
    rule: 'Passe as props que o componente exige, como o variant do Select.',
    why: 'Sem elas, o componente não sabe como se mostrar.',
    page: { path: '/componentes', title: 'Catálogo de componentes' },
    avoid: '<Select items={stores} />',
    prefer: '<Select variant="text" items={stores} />',
  },
  {
    id: 'api-deprecated',
    title: 'Sem props obsoletas',
    rule: 'Troque a prop obsoleta pela substituta que a documentação do componente indica.',
    why: 'A prop obsoleta sai numa próxima versão, e o código para de funcionar.',
    page: { path: '/componentes', title: 'Catálogo de componentes' },
    avoid: '<Select variant="text" enableApiSearch onApiSearch={find} />',
    prefer: '<Select variant="text" onApiSearch={find} />',
  },
  {
    id: 'icons-fluent',
    title: 'Ícones Fluent',
    rule: 'Os ícones do Giro são os Fluent, no React e no Flutter (FluentIcons). Sem os ícones do Material.',
    why: 'Um ícone de outra família destoa do resto da interface.',
    page: { path: '/fundamentos/icones', title: 'Ícones' },
    avoid: 'Icon(Icons.delete)',
    prefer: 'Icon(FluentIcons.delete_24_regular)',
    lang: 'dart',
  },
  {
    id: 'flutter-theme',
    title: 'Tema do Giro no app Flutter',
    rule: 'O MaterialApp recebe o applyGiroTheme no theme e no darkTheme.',
    why: 'Sem o tema, os widgets do Material saem com o visual do Material, não o do Giro.',
    page: { path: '/comece-aqui', title: 'Comece aqui' },
    avoid: 'MaterialApp(theme: ThemeData.light(), home: const Inicio())',
    prefer: 'MaterialApp(theme: applyGiroTheme(ThemeData.light()), darkTheme: applyGiroTheme(ThemeData.dark()), home: const Inicio())',
    lang: 'dart',
  },
  {
    id: 'flutter-giro-widget',
    title: 'Componente do Giro no Flutter',
    rule: 'Importe só o flutter_giro, que reexporta o Material sem os widgets que o Giro substitui ou não usa. Quando o Giro tem o componente (GiroButton, inclusive só com ícone, GiroTextField, GiroSelect, GiroDialog, a folha de baixo com showGiroBottomSheet, o menu de ações com GiroMenu), use-o.',
    why: 'O componente do Giro traz as regras do React que o tema não alcança: tamanhos, rótulo, ajuda, erro e acessibilidade.',
    page: { path: '/componentes', title: 'Catálogo de componentes' },
    avoid: "ElevatedButton(onPressed: salvar, child: const Text('Salvar'))",
    prefer: "GiroButton.filled(text: 'Salvar', onPressed: salvar)",
    lang: 'dart',
  },
];

export const guideline = (id: GuidelineId) => GUIDELINES.find((entry) => entry.id === id) as Guideline;

/** A diretriz em uma linha, com o endereço: para o texto da IA e as revisões. */
export const guidelineLine = (entry: Guideline, site = HUB_SITE) =>
  `${entry.title}: ${entry.rule} (${site}${entry.page.path})`;
