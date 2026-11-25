import { Button, Drawer } from '@giro-ds/react';
import { useState } from 'react';

import { FEEDBACK_URL, NAV_LINKS } from './nav';

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

/** Menu do celular (abaixo de 640px): os links do header num Drawer do Giro. */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="text" size="sm" iconOnly icon={<MenuIcon />} ariaLabel="Abrir menu" onClick={() => setOpen(true)} />
      <Drawer
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Menu"
        customWidth="320px"
        footer={
          <Button href={FEEDBACK_URL} external fullWidth>
            Enviar feedback
          </Button>
        }
      >
        <nav className="mobile-menu" aria-label="Links principais">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={() => setOpen(false)}
            >
              <span>{link.label}</span>
              {link.external && (
                <span aria-hidden="true">↗</span>
              )}
              {link.external && <span className="sr-only">(abre em nova aba)</span>}
            </a>
          ))}
        </nav>
      </Drawer>
    </>
  );
}
