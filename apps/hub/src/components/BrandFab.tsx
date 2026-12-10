import { Button } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { BRAND_EVENT, BRAND_KEY, isDefaultBrand, readBrand, resetBrand, type Brand } from '../lib/brand';

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/**
 * Aviso flutuante (canto inferior direito) quando o Hub está com a marca de um produto,
 * criada no Playground de temas. Leva ao playground para editar; o X volta para a marca
 * do Giro na hora. Some no próprio playground, onde o painel já mostra a marca.
 */
export default function BrandFab() {
  const [brand, setBrand] = useState<Brand | null>(null);

  useEffect(() => {
    const sync = () => {
      const current = readBrand();
      setBrand(isDefaultBrand(current) ? null : current);
    };
    const onStorage = (event: StorageEvent) => event.key === BRAND_KEY && sync();
    sync();
    window.addEventListener(BRAND_EVENT, sync);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(BRAND_EVENT, sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  if (!brand) return null;

  return (
    <aside className="brandfab hub-glass" aria-label="Tema customizado">
      <a className="brandfab__link" href="/temas">
        <span className="brandfab__dots" aria-hidden="true">
          <i style={{ background: brand.primary[500] }} />
          <i style={{ background: brand.secondary[500] }} />
        </span>
        <span className="brandfab__text">
          <strong>Tema customizado</strong>
          <span>{brand.font.family.trim()} · editar</span>
        </span>
      </a>
      <Button
        variant="text"
        size="sm"
        iconOnly
        icon={<CloseIcon />}
        ariaLabel="Voltar para a marca do Giro"
        onClick={resetBrand}
      />
    </aside>
  );
}
