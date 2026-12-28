import { Button, Drawer } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { FEEDBACK_URL, NAV_GITHUB, NAV_MENU, currentOf, type NavLink } from '@/lib/nav';

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

/**
 * Menu do celular e de larguras médias: os mesmos grupos do topo num Drawer do Giro, cada
 * um com o nome em cima e os links embaixo.
 */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [pathname, setPathname] = useState('');

  useEffect(() => setPathname(window.location.pathname), []);

  const item = (link: NavLink) => (
    <a
      key={link.href}
      href={link.href}
      aria-current={pathname && currentOf(link.href, pathname) === 'page' ? 'page' : undefined}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={() => setOpen(false)}
    >
      <span>{link.label}</span>
      {link.external && <span className="sr-only">(abre em nova aba)</span>}
    </a>
  );

  return (
    <>
      <Button variant="text" size="sm" iconOnly icon={<MenuIcon />} ariaLabel="Abrir menu" onClick={() => setOpen(true)} />
      <Drawer
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Menu"
        customWidth="320px"
        footer={
          // O feedback abre sobre a página (FeedbackDialog): o menu fecha antes. O rodapé do
          // Drawer não tem respiro próprio; o .mobile-menu__footer dá a margem do corpo.
          <div className="mobile-menu__footer">
            <Button href={FEEDBACK_URL} external variant="outlined" size="sm" data-feedback-open onClick={() => setOpen(false)}>
              Enviar feedback
            </Button>
          </div>
        }
      >
        <nav className="mobile-menu" aria-label="Menu principal">
          {NAV_MENU.map((group) =>
            group.items ? (
              <section key={group.label} className="mobile-menu__group" aria-label={group.label}>
                <h2 className="mobile-menu__heading">{group.label}</h2>
                {group.sections ? (
                  <>
                    {group.lead && item(group.lead)}
                    {group.sections.map((section) => (
                      <div key={section.label} className="mobile-menu__section" role="group" aria-label={section.label}>
                        <h3 className="mobile-menu__subheading" aria-hidden="true">
                          {section.label}
                        </h3>
                        {section.items.map(item)}
                      </div>
                    ))}
                  </>
                ) : (
                  group.items.map(item)
                )}
              </section>
            ) : (
              <div key={group.label} className="mobile-menu__group">
                {item({ label: group.label, href: group.href ?? '/' })}
              </div>
            ),
          )}
          <div className="mobile-menu__group">{item(NAV_GITHUB)}</div>
        </nav>
      </Drawer>
    </>
  );
}
