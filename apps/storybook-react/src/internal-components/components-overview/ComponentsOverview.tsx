import { DocsContext } from '@storybook/addon-docs/blocks';
import React, { useContext } from 'react';
import { NAVIGATE_URL } from 'storybook/internal/core-events';
import { toId } from 'storybook/internal/csf';

import styles from './ComponentsOverview.module.scss';

/*
 * Visão geral dos componentes: lê o `meta` de cada Components/<Nome>/<Nome>.stories.tsx
 * (título e parameters.docs.description.component). Componente novo com stories entra
 * aqui sozinho; nada é escrito à mão.
 */

type StoryMeta = {
  title?: string;
  parameters?: { docs?: { description?: { component?: string } } };
};

const metas = import.meta.glob<StoryMeta>('../../stories/Components/*/*.stories.tsx', {
  eager: true,
  import: 'default',
});

const components = Object.values(metas)
  .filter((meta): meta is StoryMeta & { title: string } => typeof meta?.title === 'string')
  .map((meta) => ({
    name: meta.title.replace(/^Components\//, ''),
    description: meta.parameters?.docs?.description?.component?.trim() ?? '',
    path: `?path=/docs/${toId(meta.title, 'docs')}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

export function ComponentsOverview() {
  const context = useContext(DocsContext);

  // Clique comum navega dentro do Storybook (como os links do MDX); com Ctrl/Cmd abre em nova aba.
  const onClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    context.channel.emit(NAVIGATE_URL, path);
  };

  return (
    <div className="sb-unstyled">
      <p className={styles.count}>{components.length} componentes</p>
      <ul className={styles.grid}>
        {components.map((component) => (
          <li key={component.name}>
            <a
              className={styles.card}
              href={`./${component.path}`}
              target="_top"
              onClick={(event) => onClick(event, component.path)}
            >
              <span className={styles.name}>
                {component.name}
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </span>
              {component.description && <span className={styles.description}>{component.description}</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
