/// <reference types="vite/client" />
import React, { useState } from 'react';

import styles from './MigrationDocs.module.scss';
import guide from '../../../../../packages/tokens/MIGRATION.md?raw';

/*
 * Guia de migração no Storybook. A fonte única é packages/tokens/MIGRATION.md,
 * publicado no pacote: as tabelas e as instruções para IA são lidas dele.
 */

const block = (className: string) => `sb-unstyled ${styles.block} ${className}`;

/** Cabeçalho + linhas da primeira tabela depois do título `## <section>` ou `### <section>` no guia. */
function tableRows(section: string): string[][] {
  const lines = guide.split(/\r?\n/);
  const start = lines.findIndex((line) => /^#{2,3} /.test(line) && line.replace(/^#{2,3} /, '').trim() === section);
  if (start < 0) return [];
  const rows: string[][] = [];
  for (const line of lines.slice(start + 1)) {
    if (line.startsWith('#')) break;
    if (!line.trim().startsWith('|')) {
      if (rows.length) break;
      continue;
    }
    const cells = line.trim().slice(1, -1).split('|').map((cell) => cell.trim());
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    rows.push(cells);
  }
  return rows;
}

/** Texto da célula: trechos entre crases viram fonte mono. */
function Cell({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('`') ? (
          <span key={index} className={styles.mono}>
            {part.slice(1, -1)}
          </span>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * Tabela de uma seção do MIGRATION.md (Cores, Espaçamento, Raio, Borda, Tipografia,
 * Valores que mudam). Colunas e cabeçalho vêm do próprio arquivo; linhas seguidas do
 * mesmo token na primeira coluna ficam agrupadas.
 */
export function MigrationTable({ section }: { section: string }) {
  const [header, ...rows] = tableRows(section);
  if (!header || !rows.length) return null;
  const columns = { ['--columns' as string]: header.map((_, i) => `minmax(0, ${i === header.length - 1 ? 1.3 : 1.1}fr)`).join(' ') };

  return (
    <div className={block(styles.table)} style={columns} role="table" aria-label={section}>
      <div className={styles.header} role="row">
        {header.map((title) => (
          <span key={title} role="columnheader">
            {title}
          </span>
        ))}
      </div>
      {rows.map((cells, index) => {
        const sameAsPrevious = index > 0 && rows[index - 1][0] === cells[0];
        return (
          <div key={index} className={`${styles.row} ${sameAsPrevious ? styles.rowContinued : ''}`} role="row">
            {cells.map((cell, cellIndex) => (
              <span
                key={cellIndex}
                role="cell"
                className={cellIndex === 0 ? styles.legacy : cellIndex === cells.length - 1 ? styles.next : styles.usage}
              >
                {!(cellIndex === 0 && sameAsPrevious) && <Cell text={cell} />}
              </span>
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Instruções para assistentes de IA: copiar o trecho ou baixar o guia completo. */
export function AiInstructions() {
  const [copied, setCopied] = useState<'rules' | 'all' | null>(null);
  const rulesStart = guide.indexOf('## Instruções para assistentes de IA');
  const rules = rulesStart >= 0 ? guide.slice(rulesStart).trim() : guide;

  const copy = async (text: string, kind: 'rules' | 'all') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* sem clipboard: use o download */
    }
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([guide], { type: 'text/markdown' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'giro-migration.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={block(styles.ai)}>
      <div className={styles.aiActions}>
        <button type="button" className={styles.buttonPrimary} onClick={() => copy(guide, 'all')}>
          {copied === 'all' ? 'Copiado' : 'Copiar guia completo'}
        </button>
        <button type="button" className={styles.button} onClick={() => copy(rules, 'rules')}>
          {copied === 'rules' ? 'Copiado' : 'Copiar só as regras'}
        </button>
        <button type="button" className={styles.button} onClick={download}>
          Baixar giro-migration.md
        </button>
      </div>
      <pre className={styles.preview}>{rules}</pre>
    </div>
  );
}
