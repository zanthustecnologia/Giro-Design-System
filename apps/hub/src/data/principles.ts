/**
 * Princípios do Giro (fonte única do Hub: card da home e página /principios).
 * Texto oficial do site institucional do Giro; ao mudar lá, mude aqui.
 */
export type PrincipleId = 'simplicidade' | 'consistencia' | 'qualidade' | 'empatia' | 'evolucao';

export interface Principle {
  id: PrincipleId;
  name: string;
  description: string;
}

export const PRINCIPLES_TITLE = 'Princípios que mantêm tudo em movimento';

export const PRINCIPLES_STATEMENT =
  'Feito para movimentar negócios, cada procura, cada escolha, cada retorno faz parte desse movimento.';

export const PRINCIPLES: Principle[] = [
  {
    id: 'simplicidade',
    name: 'Simplicidade',
    description:
      'Projetado para ser simples e direto, composto por elementos universais, facilmente reconhecíveis e modernos.',
  },
  {
    id: 'consistencia',
    name: 'Consistência',
    description:
      'Cada elemento foi pensado para funcionar com harmonia em conjunto, garantindo uma experiência consistente e coesa.',
  },
  {
    id: 'qualidade',
    name: 'Qualidade',
    description: 'Valorizamos o tempo dos usuários por meio de um trabalho cuidadoso e atenção a cada detalhe.',
  },
  {
    id: 'empatia',
    name: 'Empatia',
    description:
      'No centro de cada decisão estão os desejos e as necessidades dos usuários. Nosso design system é focado em pessoas reais.',
  },
  {
    id: 'evolucao',
    name: 'Evolução',
    description:
      'Ele evolui junto dos negócios e das experiências. A cada ciclo, aprendizados se transformam em melhorias contínuas.',
  },
];
