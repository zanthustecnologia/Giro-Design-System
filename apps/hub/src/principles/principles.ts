/**
 * Princípios do Giro (fonte única do Hub: card da home e página /principios).
 * O nome e a descrição são o texto oficial do site institucional do Giro; ao mudar lá,
 * mude aqui. A prática e a pergunta são do Hub: cada item aponta para onde o princípio
 * aparece no sistema, para quem precisa decidir ou revisar.
 */
export type PrincipleId = 'simplicidade' | 'consistencia' | 'qualidade' | 'empatia' | 'evolucao';

export interface PrinciplePractice {
  /** Trechos entre crases viram código na página. */
  text: string;
  label: string;
  href: string;
}

export interface Principle {
  id: PrincipleId;
  name: string;
  description: string;
  /** Como o princípio aparece no Giro, com o link para a página que mostra. */
  practice: PrinciplePractice[];
  /** Pergunta para revisar uma proposta de componente, token ou fluxo. */
  question: string;
}

/** O título em duas linhas no card da home ("tudo girando" na segunda); junto nas outras páginas. */
export const PRINCIPLES_TITLE_LINES = ['Princípios que mantêm', 'tudo girando'] as const;
export const PRINCIPLES_TITLE = PRINCIPLES_TITLE_LINES.join(' ');

export const PRINCIPLES_STATEMENT =
  'Feito para movimentar negócios, cada procura, cada escolha, cada retorno faz parte desse movimento.';

export const PRINCIPLES_USAGE =
  'Cada princípio vira compromissos que você confere no próprio Hub. Na dúvida sobre um componente, um token ou um fluxo, faça a pergunta de cada princípio.';

export const PRINCIPLES: Principle[] = [
  {
    id: 'simplicidade',
    name: 'Simplicidade',
    description:
      'Projetado para ser simples e direto, composto por elementos universais, facilmente reconhecíveis e modernos.',
    practice: [
      {
        text: 'O nome do token diz a intenção: `color.text.secondary`, e não um tom de cinza.',
        label: 'Nomenclatura',
        href: '/fundamentos#nomenclatura',
      },
      {
        text: 'Poucas escolhas para decorar: cinco papéis de texto, cada um com três tamanhos.',
        label: 'Tipografia',
        href: '/fundamentos/tipografia',
      },
      {
        text: 'A marca de um produto cabe em um arquivo, o `brand.css`.',
        label: 'Temas e marca',
        href: '/fundamentos/temas#marca',
      },
    ],
    question: 'Dá para resolver com o que o Giro já tem?',
  },
  {
    id: 'consistencia',
    name: 'Consistência',
    description:
      'Cada elemento foi pensado para funcionar com harmonia em conjunto, garantindo uma experiência consistente e coesa.',
    practice: [
      {
        text: 'React e Flutter usam os mesmos tokens, gerados da mesma fonte, em três camadas.',
        label: 'Três camadas',
        href: '/fundamentos#camadas',
      },
      {
        text: 'Cada componente tem um nome em todas as plataformas: `Button` no React é `GiroButton` no Flutter.',
        label: 'Componentes',
        href: '/componentes#nomes',
      },
      {
        text: 'O produto usa token semântico, nunca valor fixo. A mesma interface funciona no claro, no escuro e com a marca de cada produto.',
        label: 'Cores',
        href: '/fundamentos/cores',
      },
    ],
    question: 'Isso se comporta como o resto do sistema?',
  },
  {
    id: 'qualidade',
    name: 'Qualidade',
    description: 'Valorizamos o tempo dos usuários por meio de um trabalho cuidadoso e atenção a cada detalhe.',
    practice: [
      {
        text: 'Todo componente segue a WCAG 2.2, nível AA.',
        label: 'Acessibilidade',
        href: '/fundamentos/acessibilidade',
      },
      {
        text: 'O contraste dos pares de tokens já vem calculado nos temas claro e escuro.',
        label: 'Contraste',
        href: '/fundamentos/acessibilidade#contraste',
      },
      {
        text: 'Toda mudança passa por revisão: tokens semânticos, testes sem perder cobertura e documentação atualizada.',
        label: 'Revisão',
        href: '/contribua#revisao',
      },
    ],
    question: 'Está pronto para qualquer pessoa usar, nos dois temas?',
  },
  {
    id: 'empatia',
    name: 'Empatia',
    description:
      'No centro de cada decisão estão os desejos e as necessidades dos usuários. Nosso design system é focado em pessoas reais.',
    practice: [
      {
        text: 'Tudo funciona pelo teclado e pelo leitor de tela, com 200% de zoom e com movimento reduzido.',
        label: 'Teclado',
        href: '/fundamentos/acessibilidade#teclado',
      },
      {
        text: 'Estado e erro aparecem em texto, e não só na cor.',
        label: 'Cor e informação',
        href: '/fundamentos/acessibilidade#cor',
      },
      {
        text: 'Quem constrói também é usuário: documentação em português simples, exemplos para copiar e o Giro no assistente de IA.',
        label: 'Giro e IA',
        href: '/ia',
      },
    ],
    question: 'Quem fica de fora com esta solução?',
  },
  {
    id: 'evolucao',
    name: 'Evolução',
    description:
      'Ele evolui junto dos negócios e das experiências. A cada ciclo, aprendizados se transformam em melhorias contínuas.',
    practice: [
      {
        text: 'Nada quebra sem aviso: mudança incompatível só sai numa versão MAJOR, com o antes e o depois.',
        label: 'Versão',
        href: '/contribua#versao',
      },
      {
        text: 'Antes de sair, uma API fica pelo menos uma versão MINOR marcada como descontinuada, e o changelog avisa.',
        label: 'Changelog',
        href: '/changelog',
      },
      {
        text: 'Grandes mudanças abrem uma geração nova, com nome e conceito próprios.',
        label: 'Gerações',
        href: '/geracoes',
      },
    ],
    question: 'Como isso pode mudar sem quebrar quem já usa?',
  },
];
