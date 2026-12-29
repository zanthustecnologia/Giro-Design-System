import { Delete20Regular, Speaker216Regular } from '@fluentui/react-icons';
import { Button, Checkbox, TextField } from '@giro-ds/react';

import type { ReactNode } from 'react';

interface Speech {
  /** O que o leitor de tela anuncia (aproximado). */
  text: string;
  /** Rótulo antes do anúncio, quando há mais de uma versão. */
  tag?: string;
  /** Versão errada (sem nome acessível). */
  missing?: boolean;
}

const EXAMPLES: { component: ReactNode; speech: Speech[] }[] = [
  {
    component: <Button variant="outlined" iconOnly icon={<Delete20Regular />} ariaLabel="Excluir" />,
    speech: [
      { tag: 'Sem nome', text: 'botão', missing: true },
      { tag: 'Com nome', text: 'Excluir, botão' },
    ],
  },
  {
    component: <TextField label="E-mail" placeholder="nome@empresa.com.br" value="" />,
    speech: [{ text: 'E-mail, editar texto' }],
  },
  {
    component: <Checkbox label="Lembrar de mim" />,
    speech: [{ text: 'Lembrar de mim, caixa de seleção, não marcada' }],
  },
];

/**
 * Componente na tela × o que o leitor de tela fala. Renderizado no build, sem JavaScript:
 * os componentes ficam inertes (são ilustração; o anúncio está no balão ao lado).
 */
export default function ScreenReaderExamples() {
  return (
    <ul className="sr-examples">
      {EXAMPLES.map((example, index) => (
        <li key={index} className="sr-example">
          <div className="sr-example__stage" inert>
            {example.component}
          </div>
          <span className="sr-example__wire" aria-hidden="true" />
          <div className="sr-example__speech">
            {example.speech.map((speech) => (
              <p key={speech.text} className={speech.missing ? 'sr-bubble sr-bubble--missing' : 'sr-bubble'}>
                <Speaker216Regular className="sr-bubble__icon" aria-hidden="true" />
                <span>
                  {speech.tag && <span className="sr-bubble__tag">{speech.tag}: </span>}“{speech.text}”
                </span>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
