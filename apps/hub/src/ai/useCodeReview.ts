import { useEffect, useState } from 'react';

import type { CodeReview } from './ai-review';

interface IUseCodeReviewReturn {
  /** `null`: ainda conferindo; `failed`: a conferência não carregou (e não fica "conferindo" para sempre). */
  review: CodeReview | 'failed' | null;
  /** O código que está no campo ainda não foi conferido. */
  checking: boolean;
}

/**
 * Confere o código colado no console. A conferência traz as props e os tokens, então só carrega
 * quando aparece código.
 *
 * "Conferindo" é calculado no render, não gravado pelo efeito: um efeito que muda o estado a cada
 * tecla faz o React acusar um laço (erro 185) e perder a letra de quem digita rápido.
 * @param task - O texto do campo.
 * @param isCode - Se o texto é código.
 * @returns A conferência, que fica na tela até chegar a do texto novo, e se ela está em andamento.
 */
export const useCodeReview = (task: string, isCode: boolean): IUseCodeReviewReturn => {
  const [checked, setChecked] = useState<{ task: string; review: CodeReview | 'failed' } | null>(null);

  // Saiu o código, sai a conferência: o próximo código não começa com a do anterior.
  useEffect(() => {
    if (!isCode) setChecked(null);
  }, [isCode]);

  useEffect(() => {
    if (!isCode) return;
    let alive = true;
    import('./ai-review')
      .then(({ reviewCode }) => alive && setChecked({ task, review: reviewCode(task) }))
      .catch(() => alive && setChecked({ task, review: 'failed' }));
    return () => {
      alive = false;
    };
  }, [isCode, task]);

  return { review: isCode ? (checked?.review ?? null) : null, checking: isCode && checked?.task !== task };
};
