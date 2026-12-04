import { Checkbox } from '@giro-ds/react';
import { useState } from 'react';

const CHECKLIST: [string, string[]][] = [
  [
    'Design',
    [
      'Texto com contraste de 4,5:1 (3:1 para texto grande) nos dois temas.',
      'Bordas de campo, ícones informativos e foco com contraste de 3:1.',
      'Estados (erro, sucesso, selecionado) não dependem só de cor.',
      'Alvos interativos com pelo menos 24 × 24px; 44 × 44px sempre que possível.',
      'Ordem de foco anotada nas telas com fluxo não óbvio.',
      'Texto alternativo definido para as imagens que informam.',
    ],
  ],
  [
    'Desenvolvimento',
    [
      'Elementos semânticos: botão para ações, link para navegação, listas e tabelas de verdade.',
      'Um único título principal por tela e títulos sem pular níveis.',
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

const TOTAL = CHECKLIST.reduce((sum, [, items]) => sum + items.length, 0);

/** Checklist com os checkboxes do Giro e o progresso (não fica salvo). */
export default function A11yChecklist() {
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
          {done.size} de {TOTAL} itens
        </span>
        <span className="checklist__bar" aria-hidden="true">
          <span className="checklist__fill" style={{ width: `${(done.size / TOTAL) * 100}%` }} />
        </span>
      </div>
      <div className="checklist__groups">
        {CHECKLIST.map(([title, items]) => (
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
