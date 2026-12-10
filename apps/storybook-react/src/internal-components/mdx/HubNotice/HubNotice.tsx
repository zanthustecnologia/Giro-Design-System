import { ArrowRightRegular } from '@fluentui/react-icons';
import React from 'react';

import styles from './HubNotice.module.scss';

/** Endereço público do Giro Hub (o site em apps/hub). */
const HUB_SITE = 'https://giro.zanthusonline.com.br';

/**
 * Publicado dentro do Hub (`/storybook/`), o link aponta para o próprio site e abre fora
 * do iframe. Rodando sozinho (`pnpm storybook`), aponta para o Hub publicado.
 */
function hubLinkProps(path: string) {
  const insideHub = typeof window !== 'undefined' && window.location.pathname.startsWith('/storybook/');
  return insideHub
    ? { href: path, target: '_top' }
    : { href: `${HUB_SITE}${path}`, target: '_blank', rel: 'noopener noreferrer' };
}

/** Link para uma página do Giro Hub, no meio do texto. */
export const HubLink: React.FC<{ path: string; children: React.ReactNode }> = ({ path, children }) => (
  <a {...hubLinkProps(path)}>{children}</a>
);

interface HubNoticeProps {
  /** Caminho da página no Hub, como `/fundamentos/cores`. */
  path: string;
  /** Nome da página no Hub, usado no link. */
  page: string;
}

/**
 * Aviso de página que mudou para o Giro Hub. A página continua no Storybook para os links
 * antigos funcionarem, mas o conteúdo vive só no Hub.
 */
export const HubNotice: React.FC<HubNoticeProps> = ({ path, page }) => (
  <aside className={styles.notice}>
    <p className={styles.title}>Esta página agora está no Giro Hub</p>
    <p className={styles.text}>
      O Hub reúne o que vale para todas as plataformas: fundamentos, acessibilidade, versões e como contribuir. O
      Storybook continua com os componentes React, as props e os exemplos.
    </p>
    <a className={styles.link} {...hubLinkProps(path)}>
      Abrir {page} no Hub
      <ArrowRightRegular aria-hidden="true" />
    </a>
  </aside>
);
