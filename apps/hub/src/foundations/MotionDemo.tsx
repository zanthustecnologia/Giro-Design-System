import { Button } from '@giro-ds/react';
import { useState } from 'react';

export interface MotionRow {
  /** Nome curto (`appear`). */
  name: string;
  /** Valor do token (`180ms`), só para a legenda. */
  value: string;
  /** Variável CSS da duração. */
  duration: string;
  /** Nome curto e variável CSS do easing usado na demonstração. */
  easingName: string;
  easing: string;
}

/**
 * Demonstração das durações: cada ponto percorre a trilha com a duração e o easing do
 * token (pelas variáveis CSS, valores reais). Só a demonstração é interativa (ilha React);
 * com "reduzir movimento" ativo, o ponto vai direto para o fim.
 */
export default function MotionDemo({ rows }: { rows: MotionRow[] }) {
  const [run, setRun] = useState(0);

  return (
    <div className="motion-demo">
      <ul className="motion-demo__rows">
        {rows.map((row) => (
          <li key={row.name} className="motion-demo__row">
            <code className="motion-demo__name">{row.name}</code>
            <span className="motion-demo__track" aria-hidden="true">
              <span
                key={run}
                className={`motion-demo__dot${run ? ' motion-demo__dot--run' : ''}`}
                style={{ animationDuration: `var(${row.duration})`, animationTimingFunction: `var(${row.easing})` }}
              />
            </span>
            <span className="motion-demo__meta">
              {row.value} · {row.easingName}
            </span>
          </li>
        ))}
      </ul>
      <Button variant="outlined" size="sm" onClick={() => setRun((n) => n + 1)}>
        Reproduzir
      </Button>
    </div>
  );
}
