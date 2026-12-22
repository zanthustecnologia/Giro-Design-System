import { Button } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { TEXT_SIZE_KEY } from '@/lib/nav';

/** Níveis em %: cada clique passa para o próximo e, no último, volta ao normal. */
const SIZES = ['100', '125', '150'] as const;
type Size = (typeof SIZES)[number];

const TextSizeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 19 8 6l5 13M4.6 15h6.8" />
    <path d="M15 19l3.5-9 3.5 9M16 16.5h5" />
  </svg>
);

/**
 * Aumenta o texto do Hub em 125% e 150% (data-text-size no <html>; ver styles/text-size.css).
 * O tamanho inicial é aplicado antes da pintura pelo script inline do Layout.
 */
export default function TextSizeToggle() {
  const [size, setSize] = useState<Size>('100');

  useEffect(() => {
    const current = document.documentElement.dataset.textSize as Size | undefined;
    setSize(current && SIZES.includes(current) ? current : '100');
  }, []);

  const next = SIZES[(SIZES.indexOf(size) + 1) % SIZES.length];

  const change = () => {
    if (next === '100') delete document.documentElement.dataset.textSize;
    else document.documentElement.dataset.textSize = next;
    try {
      localStorage.setItem(TEXT_SIZE_KEY, next);
    } catch {
      /* sem storage: vale só nesta visita */
    }
    setSize(next);
  };

  // O rótulo diz o estado atual e o que o clique faz.
  const label =
    next === '100'
      ? `Texto em ${size}%. Voltar ao tamanho normal`
      : `Texto em ${size}%. Aumentar para ${next}%`;

  return (
    <Button
      variant="outlined"
      size="sm"
      iconOnly
      icon={<TextSizeIcon />}
      ariaLabel={label}
      tooltipText={label}
      tooltipSide="bottom"
      onClick={change}
    />
  );
}
