import { Button, Drawer } from '@giro-ds/react';
import { useEffect, useRef, useState } from 'react';

import { FigmaIcon, GitHubIcon } from '@/chrome/HeaderTools';
import { FIGMA, GITHUB } from '@/lib/links';
import { FEEDBACK_URL, NAV_MENU, currentOf, isCurrentGroup, type NavGroup, type NavLink } from '@/lib/nav';

const MenuIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
  </svg>
);

/**
 * Menu do celular e de larguras médias, em dois níveis, como num app: a primeira tela mostra
 * os grupos do topo; tocar num grupo abre a lista dele, com "Voltar" no alto. Um grupo que é
 * link direto (Blog) navega na hora.
 */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [pathname, setPathname] = useState('');
  const [group, setGroup] = useState<NavGroup | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => setPathname(window.location.pathname), []);

  // Ao trocar de nível, o foco vai para o primeiro controle da tela nova.
  useEffect(() => {
    if (open) panel.current?.querySelector<HTMLElement>('a, button')?.focus();
  }, [group, open]);

  const close = () => {
    setOpen(false);
    setGroup(null);
  };

  const isPage = (href: string) => Boolean(pathname) && currentOf(href, pathname) === 'page';

  const link = (item: NavLink) => (
    <a
      key={item.href}
      href={item.href}
      className="mobile-menu__link"
      aria-current={isPage(item.href) ? 'page' : undefined}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      onClick={close}
    >
      <span>{item.label}</span>
      {item.external && <span className="sr-only">(abre em nova aba)</span>}
    </a>
  );

  // A página atual dentro do grupo, mostrada embaixo do nome na primeira tela.
  const currentIn = (navGroup: NavGroup) => navGroup.items?.find((item) => isPage(item.href))?.label;

  const top = (
    <ul className="mobile-menu__list">
      {NAV_MENU.map((navGroup) => {
        const here = Boolean(pathname) && isCurrentGroup(navGroup, pathname);
        return (
          <li key={navGroup.label}>
            {navGroup.items ? (
              <button type="button" className="mobile-menu__row" data-current={here || undefined} onClick={() => setGroup(navGroup)}>
                <span className="mobile-menu__rowText">
                  <span className="mobile-menu__rowLabel">{navGroup.label}</span>
                  {here && currentIn(navGroup) && <span className="mobile-menu__rowHint">{currentIn(navGroup)}</span>}
                </span>
                <Chevron />
              </button>
            ) : (
              <a href={navGroup.href ?? '/'} className="mobile-menu__row" aria-current={isPage(navGroup.href ?? '/') ? 'page' : undefined} onClick={close}>
                <span className="mobile-menu__rowLabel">{navGroup.label}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );

  const detail = group && (
    <>
      <button type="button" className="mobile-menu__back" onClick={() => setGroup(null)}>
        <Chevron back />
        Voltar
      </button>
      <h2 className="mobile-menu__title">{group.label}</h2>
      {group.sections ? (
        <>
          {group.lead && link(group.lead)}
          {group.sections.map((section) => (
            <div key={section.label} className="mobile-menu__section" role="group" aria-label={section.label}>
              <h3 className="mobile-menu__subheading" aria-hidden="true">
                {section.label}
              </h3>
              {section.items.map(link)}
            </div>
          ))}
        </>
      ) : (
        group.items?.map(link)
      )}
    </>
  );

  return (
    <>
      <Button variant="text" size="sm" iconOnly icon={<MenuIcon />} ariaLabel="Abrir menu" onClick={() => setOpen(true)} />
      <Drawer
        isOpen={open}
        onClose={close}
        title="Menu"
        customWidth="320px"
        footer={
          // O rodapé do Drawer não tem respiro próprio; o .mobile-menu__footer dá a margem do
          // corpo. O feedback abre sobre a página (FeedbackDialog): o menu fecha antes.
          <div className="mobile-menu__footer">
            <Button href={FEEDBACK_URL} external variant="outlined" size="sm" data-feedback-open onClick={close}>
              Enviar feedback
            </Button>
            <span className="mobile-menu__icons">
              <Button href={GITHUB} external variant="text" size="sm" iconOnly icon={<GitHubIcon />} ariaLabel="GitHub (abre em nova aba)" />
              <Button href={FIGMA} external variant="text" size="sm" iconOnly icon={<FigmaIcon />} ariaLabel="Figma (abre em nova aba)" />
            </span>
          </div>
        }
      >
        <nav className="mobile-menu" aria-label={group ? group.label : 'Menu principal'}>
          <div ref={panel} key={group?.label ?? 'top'} className={group ? 'mobile-menu__panel mobile-menu__panel--in' : 'mobile-menu__panel mobile-menu__panel--out'}>
            {detail || top}
          </div>
        </nav>
      </Drawer>
    </>
  );
}
