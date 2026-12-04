import { generations, type Generation } from '@giro-ds/version';
import React from 'react';

import styles from './Generations.module.scss';

/*
 * Página Gerações: lê packages/version/src/generations.json (fonte única), a mesma
 * usada pelo pacote @giro-ds/version e pelo Hub. Nada aqui é escrito à mão.
 */

const STATUS_LABEL: Record<Generation['status'], string> = {
  current: 'Geração vigente',
  next: 'Próxima geração',
  past: 'Geração anterior',
};

const PACKAGE_LABEL: Record<string, string> = {
  react: '@giro-ds/react',
  tokens: '@giro-ds/tokens',
  utilities: '@giro-ds/utilities',
  mcp: '@giro-ds/mcp',
  flutter_giro: 'flutter_giro',
};

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });

function Period({ generation }: { generation: Generation }) {
  if (!generation.startedAt) return <span>Lançamento oficial a definir</span>;
  return (
    <span>
      {formatDate(generation.startedAt)}
      {generation.endedAt ? ` — ${formatDate(generation.endedAt)}` : ' — atual'}
    </span>
  );
}

function GenerationCard({ generation }: { generation: Generation }) {
  const versions = generation.inauguralVersions;
  return (
    <article className={`${styles.card} ${styles[generation.status]}`}>
      <header className={styles.header}>
        <span className={styles.status}>{STATUS_LABEL[generation.status]}</span>
        <span className={styles.period}>
          <Period generation={generation} />
        </span>
      </header>

      <h2 className={styles.name}>{generation.name}</h2>
      <p className={styles.honoree}>
        Homenagem a <strong>{generation.honoree.name}</strong> ({generation.honoree.years}) · {generation.honoree.school}
      </p>
      <p className={styles.about}>{generation.honoree.about}</p>

      <blockquote className={styles.synthesis}>{generation.synthesis}</blockquote>

      <dl className={styles.facts}>
        <div>
          <dt>Conceito central</dt>
          <dd>{generation.concept}</dd>
        </div>
        <div>
          <dt>Princípios</dt>
          <dd className={styles.principles}>
            {generation.principles.map((principle) => (
              <span key={principle}>{principle}</span>
            ))}
          </dd>
        </div>
      </dl>

      <p className={styles.summary}>{generation.summary}</p>

      {generation.highlights.length > 0 && (
        <ul className={styles.highlights}>
          {generation.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      <div className={styles.versions}>
        <span className={styles.versionsTitle}>Versões inaugurais</span>
        {versions ? (
          <div className={styles.versionList}>
            {Object.entries(versions).map(([pkg, version]) => (
              <span key={pkg} className={styles.version}>
                <span>{PACKAGE_LABEL[pkg] ?? pkg}</span>
                <strong>{version}</strong>
              </span>
            ))}
          </div>
        ) : (
          <p className={styles.pending}>Definidas no lançamento oficial, junto com o changelog.</p>
        )}
      </div>
    </article>
  );
}

/**
 * Todas as gerações, da mais nova (próxima/vigente) para a mais antiga.
 *
 * @deprecated A página Gerações agora está no Giro Hub (/geracoes). Não use em páginas novas.
 */
export function Generations() {
  const order: Generation['status'][] = ['next', 'current', 'past'];
  const sorted = [...generations].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  return (
    <div className={`sb-unstyled ${styles.list}`}>
      {sorted.map((generation) => (
        <GenerationCard key={generation.id} generation={generation} />
      ))}
    </div>
  );
}
