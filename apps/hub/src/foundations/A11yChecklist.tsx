import { Checkbox } from '@giro-ds/react';
import { useState } from 'react';

/** Um grupo do checklist: título e itens. */
export type ChecklistGroup = [string, string[]];

const CHECKLIST: ChecklistGroup[] = [
  [
    'Design',
    [
      'Texto com contraste de 4,5:1 (3:1 para texto grande) nos dois temas.',
      'Bordas de campo, ícones informativos e foco com contraste de 3:1.',
      'Estados (erro, sucesso, selecionado) não dependem só de cor.',
      'Alvos interativos com pelo menos 24 × 24px; 44 × 44px sempre que possível.',
      'Ordem de foco anotada nos fluxos que não são óbvios.',
      'Texto alternativo definido para as imagens que informam.',
    ],
  ],
  [
    'Desenvolvimento',
    [
      'Elementos semânticos: botão para ações, link para navegação, listas e tabelas de verdade.',
      'Um único título principal por página e títulos sem pular níveis.',
      'Todo campo com rótulo visível; botão só com ícone com nome acessível.',
      'Tudo operável por teclado, com foco visível e ordem lógica.',
      'Foco entra no modal ao abrir e volta ao gatilho ao fechar.',
      'Animações respeitam a preferência de movimento reduzido.',
    ],
  ],
  [
    'Teste',
    [
      'Fluxo completo usando só o teclado.',
      'Verificação automática sem violações (aba Accessibility do Storybook, axe ou Lighthouse).',
      'Leitura com NVDA, VoiceOver ou TalkBack.',
      'Zoom de 200% e largura de 320px sem perder conteúdo.',
    ],
  ],
];

/**
 * Checklist com os checkboxes do Giro e o progresso (não fica salvo). Sem `groups`, mostra
 * o de acessibilidade; Usabilidade e Escrita passam os próprios itens.
 */
export default function A11yChecklist({ groups = CHECKLIST }: { groups?: ChecklistGroup[] }) {
  const total = groups.reduce((sum, [, items]) => sum + items.length, 0);
  const [done, setDone] = useState<Set<string>>(new Set());

  const toggle = (item: string, checked: boolean) =>
    setDone((current) => {
      const next = new Set(current);
      if (checked) next.add(item);
      else next.delete(item);
      return next;
    });

  return (
    <div className="checklist">
      <div className="checklist__progress">
        <span className="checklist__count" aria-live="polite">
          {done.size} de {total} itens
        </span>
        <span className="checklist__bar" aria-hidden="true">
          <span className="checklist__fill" style={{ width: `${(done.size / total) * 100}%` }} />
        </span>
      </div>
      <div className="checklist__groups">
        {groups.map(([title, items]) => (
          <section key={title} className="checklist__group" aria-label={title}>
            <h3 className="checklist__title">{title}</h3>
            <ul className="checklist__items">
              {items.map((item) => (
                <li key={item}>
                  <Checkbox
                    label={item}
                    checked={done.has(item)}
                    onCheckedChange={(checked) => toggle(item, checked)}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
