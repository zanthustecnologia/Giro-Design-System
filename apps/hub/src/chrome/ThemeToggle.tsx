import { Button } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { THEME_KEY } from '@/lib/nav';

type Theme = 'light' | 'dark';

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
  </svg>
);

/**
 * Alterna o tema claro/escuro no <html> (data-theme), como o Giro exige.
 * O tema inicial é aplicado antes da pintura pelo script inline do Layout.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    if (next === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* sem storage: vale só nesta visita */
    }
    setTheme(next);
  };

  const label = theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro';

  return (
    <Button
      variant="outlined"
      size="sm"
      iconOnly
      // O ícone mostra o tema atual; o rótulo acessível diz o que o clique faz.
      icon={theme === 'dark' ? <MoonIcon /> : <SunIcon />}
      ariaLabel={label}
      onClick={toggle}
    />
  );
}
