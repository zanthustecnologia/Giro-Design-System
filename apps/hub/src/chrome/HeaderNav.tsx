import { Button, Popover } from '@giro-ds/react';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';

import { NAV_MENU, currentOf, isCurrentGroup, type NavGroup, type NavLink } from '@/lib/nav';

const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

/** Um link do Popover: nome e, quando há, uma linha sobre a página. */
const MenuLink = ({ link, pathname }: { link: NavLink; pathname: string }) => (
  <li>
    <a
      className="navmenu__link"
      href={link.href}
      aria-current={currentOf(link.href, pathname) === 'page' ? 'page' : undefined}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="navmenu__label">
        {link.label}
        {link.external && <span className="sr-only"> (abre em nova aba)</span>}
      </span>
      {link.description && <span className="navmenu__text">{link.description}</span>}
    </a>
  </li>
);

/** Quanto o Popover espera antes de fechar quando o mouse sai (atravessar o vão até ele). */
const CLOSE_DELAY = 200;

interface HoverState {
  /** Grupo aberto agora (um por vez). */
  openLabel: string | null;
  /** O grupo foi aberto pelo mouse (não pelo clique nem pelo teclado). */
  byHover: boolean;
  open: (label: string, byHover: boolean) => void;
  close: () => void;
  /** Fecha depois de CLOSE_DELAY, a menos que o mouse volte. */
  closeSoon: () => void;
  cancelClose: () => void;
}

const Group = ({ group, pathname, hover }: { group: NavGroup; pathname: string; hover: HoverState }) => {
  const current = isCurrentGroup(group, pathname);

  if (!group.items) {
    return (
      <Button
        href={group.href}
        variant="text"
        size="sm"
        className="header__section"
        data-current={current || undefined}
        aria-current={group.href ? currentOf(group.href, pathname) : undefined}
        onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && hover.close()}
      >
        {group.label}
      </Button>
    );
  }

  const isOpen = hover.openLabel === group.label;
  // Só o mouse abre no hover; no toque, o clique abre e fecha.
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    hover.cancelClose();
    if (!isOpen) hover.open(group.label, true);
  };
  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && hover.byHover) hover.closeSoon();
  };

  return (
    <Popover
      side="bottom"
      // O menu em colunas (Fundamentos) abre centralizado no item, para caber no header.
      align={group.sections ? 'center' : 'start'}
      sideOffset={10}
      className="navmenu hub-glass-leitura"
      open={isOpen}
      onOpenChange={(next) => (next ? hover.open(group.label, false) : hover.close())}
      // Aberto pelo mouse, o foco fica onde está; pelo clique ou teclado, entra no menu.
      onOpenAutoFocus={(event) => hover.byHover && event.preventDefault()}
      onCloseAutoFocus={(event) => hover.byHover && event.preventDefault()}
      trigger={
        <Button
          variant="text"
          size="sm"
          icon={<Chevron />}
          iconPosition="right"
          className="header__section"
          data-current={current || undefined}
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          // Já aberto pelo hover, o clique não fecha: mantém aberto e passa a valer como clique.
          onClick={(event: MouseEvent) => {
            if (isOpen && hover.byHover) {
              event.preventDefault();
              hover.open(group.label, false);
            }
          }}
        >
          {group.label}
        </Button>
      }
      content={
        <nav aria-label={group.label} onPointerEnter={onEnter} onPointerLeave={onLeave}>
          {group.sections ? (
            <div className="navmenu__grouped">
              {group.lead && (
                <ul className="navmenu__list navmenu__lead">
                  <MenuLink link={group.lead} pathname={pathname} />
                </ul>
              )}
              <div className="navmenu__sections">
                {group.sections.map((section) => (
                  <section key={section.label} className="navmenu__section" aria-label={section.label}>
                    <p className="navmenu__heading" aria-hidden="true">
                      {section.label}
                    </p>
                    <ul className="navmenu__list">
                      {section.items.map((link) => (
                        <MenuLink key={link.href} link={link} pathname={pathname} />
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          ) : (
            <ul className={`navmenu__list${group.columns === 2 ? ' navmenu__list--columns' : ''}`}>
              {group.items.map((link) => (
                <MenuLink key={link.href} link={link} pathname={pathname} />
              ))}
            </ul>
          )}
        </nav>
      }
    />
  );
};

/**
 * Menu do topo (desktop): cada grupo abre num Popover do Giro ao passar o mouse (e no
 * clique ou no teclado); o Blog é link direto. Um grupo aberto por vez. O grupo da
 * página atual fica marcado.
 */
export default function HeaderNav({ pathname }: { pathname: string }) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const [byHover, setByHover] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const cancelClose = () => window.clearTimeout(timer.current);
  const hover: HoverState = {
    openLabel,
    byHover,
    open: (label, viaHover) => {
      cancelClose();
      setOpenLabel(label);
      setByHover(viaHover);
    },
    close: () => {
      cancelClose();
      setOpenLabel(null);
    },
    closeSoon: () => {
      cancelClose();
      timer.current = window.setTimeout(() => setOpenLabel(null), CLOSE_DELAY);
    },
    cancelClose,
  };

  useEffect(() => cancelClose, []);

  return (
    <nav className="header__nav" aria-label="Menu principal">
      {NAV_MENU.map((group) => (
        <Group key={group.label} group={group} pathname={pathname} hover={hover} />
      ))}
    </nav>
  );
}
