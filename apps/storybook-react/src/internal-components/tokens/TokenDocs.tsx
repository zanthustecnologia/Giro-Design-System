import React, { useState } from 'react';

import {
  type Layer,
  type Theme,
  type Token,
  chain,
  componentNames,
  cssVar,
  describe,
  getToken,
  group,
  referenceOf,
  resolvedValue,
} from './tokenData';
import styles from './TokenDocs.module.scss';

/*
 * Documentação de tokens: componentes de apresentação.
 * Princípios: uma informação forte por linha (o nome do token), no máximo três
 * colunas, texto secundário discreto e nenhum <code> (o Storybook o estiliza
 * como etiqueta). Todos os valores vêm dos JSON de @giro-ds/tokens.
 */

const THEMES: Theme[] = ['light', 'dark'];

/** Raiz de cada bloco: ritmo vertical próprio e fora dos estilos globais do Storybook. */
const block = (className: string) => `sb-unstyled ${styles.block} ${className}`;
const THEME_LABEL: Record<Theme, string> = { light: 'Claro', dark: 'Escuro' };

/* ------------------------------------------------------------------ */
/* Utilitários                                                         */
/* ------------------------------------------------------------------ */

const HEX6 = /^#[0-9a-f]{6}$/i;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Razão truncada em uma casa ("6,9:1"), para nunca parecer melhor do que é. */
const formatRatio = (ratio: number) => `${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1`;

/** Nome da paleta de origem (`color.neutral.800` → `neutral 800`). */
function paletteName(path: string, theme: Theme) {
  const last = chain(path, theme).at(-1) ?? path;
  return last.replace(/^color\./, '').replace(/\.(\w+)$/, ' $1').replace(/\./g, ' ');
}

/** Texto de tabela: strings entre crases viram fonte mono. */
function cellContent(content: React.ReactNode) {
  if (typeof content !== 'string') return content;
  const match = /^`(.+)`$/.exec(content);
  return match ? <span className={styles.mono}>{match[1]}</span> : content;
}

/* ------------------------------------------------------------------ */
/* Copiar variável                                                     */
/* ------------------------------------------------------------------ */

function CopyButton({ path }: { path: string }) {
  const [copied, setCopied] = useState(false);
  const value = `var(${cssVar(path)})`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* sem clipboard: nada a fazer */
    }
  };

  return (
    <button
      type="button"
      className={`${styles.copy} ${copied ? styles.copyDone : ''}`}
      onClick={copy}
      title={copied ? 'Copiado' : `Copiar ${value}`}
      aria-label={copied ? 'Copiado' : `Copiar ${value}`}
    >
      {copied ? (
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="currentColor" d="M13.86 3.65a.5.5 0 0 1 0 .7l-7.5 7.5a.5.5 0 0 1-.71 0l-3.5-3.5a.5.5 0 1 1 .71-.7L6 10.79l7.15-7.14a.5.5 0 0 1 .71 0Z" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path
            fill="currentColor"
            d="M5 2a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H5Zm0 1h5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 2.5a.5.5 0 0 0-1 0V12a3 3 0 0 1-3 3H5.5a.5.5 0 0 0 0 1H9a4 4 0 0 0 4-4V5.5Z"
          />
        </svg>
      )}
    </button>
  );
}

/** Nome do token + botão de copiar a variável CSS. */
function TokenName({ path, label = path }: { path: string; label?: string }) {
  return (
    <div className={styles.nameLine}>
      <span className={styles.name} title={cssVar(path)}>
        {label}
      </span>
      <CopyButton path={path} />
    </div>
  );
}

/** Contêiner das páginas de tokens: define o ritmo vertical de títulos e textos. */
export function TokenPage({ children }: { children: React.ReactNode }) {
  return <div className={styles.page}>{children}</div>;
}

/* ------------------------------------------------------------------ */
/* Lista de tokens (catálogo)                                          */
/* ------------------------------------------------------------------ */

function ColorValue({ path, theme }: { path: string; theme: Theme }) {
  const value = resolvedValue(path, theme);
  return (
    <div className={styles.colorValue}>
      <span className={styles.swatch} style={{ background: value }} />
      <div className={styles.valueText}>
        <span className={styles.valuePrimary}>{paletteName(path, theme)}</span>
        <span className={styles.valueSecondary}>{value}</span>
      </div>
    </div>
  );
}

function PlainValue({ token }: { token: Token }) {
  const value = resolvedValue(token.path);
  if (token.type === 'dimension') {
    return (
      <div className={styles.ruler}>
        <span className={styles.rulerBar} style={{ width: `min(${value}, 100%)` }} />
        <span className={styles.valuePrimary}>{value}</span>
      </div>
    );
  }
  return <span className={styles.valuePrimary}>{value}</span>;
}

interface TokenListProps {
  layer?: Layer;
  /** Prefixo do caminho, ex.: `color.text`. */
  prefix: string;
  /** Mostra as colunas Claro/Escuro (padrão: para cores). */
  themed?: boolean;
  /** Texto do uso de cada token (padrão: descrição do README). */
  usage?: (token: Token) => string | undefined;
  /** Nome exibido (padrão: caminho completo). */
  label?: (token: Token) => string;
}

/**
 * Catálogo de tokens de um grupo: Token (nome + uso) · Claro · Escuro.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function TokenList({ layer = 'semantic', prefix, themed, usage = (t) => describe(t.path), label }: TokenListProps) {
  const rows = group(layer, prefix);
  if (!rows.length) return null;
  const isColor = rows.every((token) => token.type === 'color');
  const withThemes = themed ?? isColor;

  return (
    <div className={block(`${styles.list} ${withThemes ? styles.listThemed : ''}`)} role="table" aria-label={prefix}>
      <div className={styles.listHeader} role="row">
        <span role="columnheader">Token</span>
        {withThemes ? (
          THEMES.map((theme) => (
            <span key={theme} role="columnheader">
              {THEME_LABEL[theme]}
            </span>
          ))
        ) : (
          <span role="columnheader">Valor</span>
        )}
      </div>
      {rows.map((token) => {
        const text = usage(token);
        return (
          <div key={token.path} className={styles.listRow} role="row">
            <div role="cell">
              <TokenName path={token.path} label={label?.(token)} />
              {text && <p className={styles.usage}>{text}</p>}
            </div>
            {withThemes ? (
              THEMES.map((theme) => (
                <div key={theme} role="cell">
                  {token.type === 'color' ? (
                    <ColorValue path={token.path} theme={theme} />
                  ) : (
                    <span className={styles.valuePrimary}>{resolvedValue(token.path, theme)}</span>
                  )}
                </div>
              ))
            ) : (
              <div role="cell">
                {token.type === 'color' ? <ColorValue path={token.path} theme="light" /> : <PlainValue token={token} />}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cards visuais (raio, sombra, tamanho, opacidade)                    */
/* ------------------------------------------------------------------ */

function TilePreview({ token }: { token: Token }) {
  const value = resolvedValue(token.path);
  switch (token.type) {
    case 'borderRadius':
      return <span className={styles.tileRadius} style={{ borderRadius: value }} />;
    case 'shadow':
      return <span className={styles.tileShadow} style={{ boxShadow: value }} />;
    case 'borderWidth':
      return <span className={styles.tileBorder} style={{ borderWidth: value }} />;
    case 'number':
      return <span className={styles.tileOpacity} style={{ opacity: Number(value) || 0 }} />;
    case 'dimension':
      return <span className={styles.tileSize} style={{ width: value, height: value }} />;
    default:
      return null;
  }
}

/**
 * Grade de cards com prévia grande; para medidas visuais.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function TokenTiles({ layer = 'semantic', prefix }: { layer?: Layer; prefix: string }) {
  const rows = group(layer, prefix);
  return (
    <div className={block(styles.tiles)}>
      {rows.map((token) => (
        <div key={token.path} className={styles.tile}>
          <div className={styles.tileStage}>
            <TilePreview token={token} />
          </div>
          <div className={styles.tileBody}>
            <TokenName path={token.path} />
            <span className={styles.valueSecondary}>{resolvedValue(token.path)}</span>
            {describe(token.path) && <p className={styles.usage}>{describe(token.path)}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Combinações acessíveis                                              */
/* ------------------------------------------------------------------ */

const PAIRS: [string, string][] = [
  ['color.text.primary', 'color.surface.default'],
  ['color.text.secondary', 'color.surface.default'],
  ['color.text.placeholder', 'color.surface.default'],
  ['color.text.brand', 'color.surface.default'],
  ['color.text.success', 'color.surface.default'],
  ['color.text.alert', 'color.surface.default'],
  ['color.text.onBrand', 'color.surface.brand.default'],
  ['color.text.onSuccess', 'color.surface.success.default'],
  ['color.text.onAlert', 'color.surface.alert.default'],
  ['color.text.inverse', 'color.surface.inverse'],
];

const short = (path: string) => path.replace(/^color\./, '');

/**
 * Pares texto/superfície com o contraste nos dois temas (mínimo AA: 4,5:1).
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function ContrastPairs() {
  return (
    <div className={block(styles.pairs)}>
      {PAIRS.map(([fg, bg]) => (
        <div key={fg} className={styles.pair}>
          <div className={styles.pairSamples}>
            {THEMES.map((theme) => {
              const color = resolvedValue(fg, theme);
              const background = resolvedValue(bg, theme);
              const ratio = HEX6.test(color) && HEX6.test(background) ? contrast(color, background) : 0;
              return (
                <div key={theme} className={styles.pairSample} style={{ color, background }}>
                  <span className={styles.pairAa}>Aa</span>
                  <span className={`${styles.pairRatio} ${ratio >= 4.5 ? '' : styles.pairFail}`}>
                    {formatRatio(ratio)} {ratio >= 4.5 ? '' : '· abaixo de AA'}
                  </span>
                </div>
              );
            })}
          </div>
          <div className={styles.pairLabel}>
            <span className={styles.name}>{short(fg)}</span>
            <span className={styles.valueSecondary}>sobre {short(bg)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Primitivos                                                          */
/* ------------------------------------------------------------------ */

/**
 * Escala de cor do core em uma faixa.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function Palette({ prefix, title }: { prefix: string; title: string }) {
  const rows = group('core', prefix).filter((token) => token.type === 'color');
  return (
    <div className={block(styles.palette)}>
      <span className={styles.paletteTitle}>{title}</span>
      <div className={styles.paletteStrip}>
        {rows.map((token) => {
          const value = resolvedValue(token.path);
          return (
            <div key={token.path} className={styles.paletteStep}>
              <span className={styles.paletteColor} style={{ background: value }} />
              <span className={styles.name}>{token.path.split('.').at(-1)}</span>
              <span className={styles.valueSecondary}>{value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Introdução                                                          */
/* ------------------------------------------------------------------ */

const LAYERS = [
  ['Core', 'color.brand.primary.500', 'O valor bruto: paletas e escalas.'],
  ['Semântico', 'color.interactive.primary.default', 'O papel na interface. Muda com o tema.'],
  ['Componente', 'button.filled.background.default', 'O contrato de cada componente.'],
] as const;

/** @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas. */
export function LayerDiagram() {
  const value = resolvedValue('button.filled.background.default');
  return (
    <div className={block(styles.layers)}>
      {LAYERS.map(([name, example, text], index) => (
        <div key={name} className={styles.layer}>
          <span className={styles.layerStep}>{index + 1}</span>
          <span className={styles.layerName}>{name}</span>
          <span className={styles.layerText}>{text}</span>
          <span className={styles.layerExample}>
            {index === 0 && <span className={styles.swatchSm} style={{ background: value }} />}
            {example}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Tabela simples para textos da documentação (substitui tabelas Markdown). */
export function DocTable({ columns, rows }: { columns: string[]; rows: React.ReactNode[][] }) {
  return (
    <div
      className={block(styles.list)}
      style={{ ['--columns' as string]: columns.map((_, i) => (i === 0 ? 'minmax(0, 1fr)' : 'minmax(0, 1.4fr)')).join(' ') }}
      role="table"
    >
      <div className={`${styles.listHeader} ${styles.docGrid}`} role="row">
        {columns.map((column) => (
          <span key={column} role="columnheader">
            {column}
          </span>
        ))}
      </div>
      {rows.map((row, index) => (
        <div key={index} className={`${styles.listRow} ${styles.docGrid}`} role="row">
          {row.map((cell, cellIndex) => (
            <div key={cellIndex} role="cell" className={cellIndex === 0 ? styles.docFirst : styles.docCell}>
              {cellContent(cell)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tipografia                                                          */
/* ------------------------------------------------------------------ */

const TYPE_ROLES = ['display', 'heading', 'title', 'body', 'label'];
const TYPE_SIZES = ['lg', 'md', 'sm'];

/**
 * Escala tipográfica: amostra + tamanho/altura de linha/peso de cada papel.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function TypeScale() {
  return (
    <div className={block(styles.typeScale)}>
      {TYPE_ROLES.flatMap((role) =>
        TYPE_SIZES.map((size) => {
          const sizePath = `font.size.${role}.${size}`;
          if (!getToken(sizePath)) return null;
          const lineHeightPath = `font.lineHeight.${role}.${size}`;
          const fontSize = resolvedValue(sizePath);
          const lineHeight = getToken(lineHeightPath) ? resolvedValue(lineHeightPath) : 'normal';
          const fontWeight = Number(resolvedValue(`font.weight.${role}`));
          return (
            <div key={sizePath} className={styles.typeRow}>
              <span
                className={styles.typeSample}
                style={{ fontSize, lineHeight, fontWeight, fontFamily: resolvedValue('font.family.body') }}
              >
                Reprocessar movimentos
              </span>
              <div className={styles.typeMeta}>
                <span className={styles.name}>
                  {role}.{size}
                </span>
                <span className={styles.valueSecondary}>
                  {fontSize} · {lineHeight} · {fontWeight}
                </span>
              </div>
            </div>
          );
        }),
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Movimento                                                           */
/* ------------------------------------------------------------------ */

/** @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas. */
export function MotionDemo() {
  const [run, setRun] = useState(0);
  const durations = group('semantic', 'motion.duration');
  const easing = resolvedValue('motion.easing.standard');

  return (
    <div className={block(styles.motion)}>
      {durations.map((token) => {
        const duration = resolvedValue(token.path);
        return (
          <div key={token.path} className={styles.motionRow}>
            <span className={styles.name}>{token.path.split('.').at(-1)}</span>
            <span className={styles.motionTrack}>
              <span
                key={run}
                className={`${styles.motionDot} ${run ? styles.motionRun : ''}`}
                style={{ animationDuration: duration, animationTimingFunction: easing }}
              />
            </span>
            <span className={styles.valueSecondary}>{duration}</span>
          </div>
        );
      })}
      <button type="button" className={styles.button} onClick={() => setRun((n) => n + 1)}>
        Reproduzir
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Componentes                                                         */
/* ------------------------------------------------------------------ */

const prettyName = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);

/**
 * Explorador dos contratos: escolhe o componente e vê os tokens dele.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function ComponentExplorer() {
  const [selected, setSelected] = useState(componentNames.includes('button') ? 'button' : componentNames[0]);
  const total = group('component', selected).length;

  return (
    <div className={block(styles.explorer)}>
      <label className={styles.selectField}>
        <span>Componente</span>
        <select value={selected} onChange={(event) => setSelected(event.target.value)}>
          {componentNames.map((name) => (
            <option key={name} value={name}>
              {prettyName(name)}
            </option>
          ))}
        </select>
        <span className={styles.valueSecondary}>{total} tokens</span>
      </label>
      <TokenList
        layer="component"
        prefix={selected}
        themed
        label={(token) => token.path.slice(selected.length + 1)}
        usage={(token) => {
          const ref = referenceOf(token.raw);
          return ref ? `usa ${ref}` : undefined;
        }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Temas e marca                                                       */
/* ------------------------------------------------------------------ */

/**
 * A mesma interface, feita só com tokens semânticos, nos dois temas.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function ThemePreview() {
  return (
    <div className={block(styles.themePreview)}>
      {THEMES.map((theme) => (
        <div key={theme} data-theme={theme} className={styles.themePane}>
          <span className={styles.themePaneLabel}>{THEME_LABEL[theme]}</span>
          <div className={styles.miniCard}>
            <strong>Reprocessar movimentos</strong>
            <p>Movimento (todas as operações) · Loja Centro</p>
            <div className={styles.miniRow}>
              <span className={`${styles.miniChip} ${styles.miniChipSuccess}`}>Processado</span>
              <span className={`${styles.miniChip} ${styles.miniChipAlert}`}>Cancelado</span>
            </div>
            <div className={styles.miniInput}>Buscar reprocessamentos</div>
            <div className={styles.miniRow}>
              <span className={styles.miniButtonSecondary}>Cancelar</span>
              <span className={styles.miniButton}>Prosseguir</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const BRAND_ROLES: Record<string, string> = {
  '100': 'Fundos suaves de marca',
  '300': 'Marca no tema escuro',
  '500': 'Cor principal da ação',
  '600': 'Hover da ação',
  '700': 'Pressionado; fundo suave no escuro',
  on: 'Texto e ícone sobre a cor',
  primary: 'Família tipográfica de todos os componentes',
};

/**
 * Contrato de marca: os únicos tokens que o produto sobrescreve.
 *
 * @deprecated As páginas de tokens agora estão no Giro Hub (/fundamentos). Não use em páginas novas.
 */
export function BrandContract() {
  return (
    <>
      {['color.brand.primary', 'color.brand.secondary', 'font.family'].map((prefix) => (
        <TokenList
          key={prefix}
          layer="core"
          prefix={prefix}
          themed={false}
          usage={(token) => BRAND_ROLES[token.path.split('.').at(-1) ?? '']}
        />
      ))}
    </>
  );
}
