import { Button, Checkbox, Chips, TextField } from '@giro-ds/react';
import React, { useState } from 'react';

import styles from './AccessibilityDocs.module.scss';
import { group, resolvedValue } from '../tokens/tokenData';

/*
 * Componentes da página de acessibilidade. Seguem o mesmo ritmo e a mesma
 * casca da documentação de tokens (tokens core, classe sb-unstyled).
 */

const block = (className: string) => `sb-unstyled ${styles.block} ${className}`;

/* ------------------------------------------------------------------ */
/* Princípios                                                          */
/* ------------------------------------------------------------------ */

const PRINCIPLES = [
  ['Perceptível', 'A informação chega a todos os sentidos: contraste suficiente, texto alternativo e estado que não depende só de cor.'],
  ['Operável', 'Tudo funciona pelo teclado e por tecnologias assistivas, com foco sempre visível e alvos fáceis de acionar.'],
  ['Compreensível', 'Linguagem simples, comportamento previsível e erros explicados em texto.'],
  ['Robusto', 'HTML semântico e ARIA corretos, para funcionar com navegadores e leitores de tela atuais e futuros.'],
] as const;

/** @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas. */
export function Principles() {
  return (
    <div className={block(styles.principles)}>
      {PRINCIPLES.map(([title, text], index) => (
        <div key={title} className={styles.principle}>
          <span className={styles.principleIndex}>{index + 1}</span>
          <span className={styles.principleTitle}>{title}</span>
          <span className={styles.principleText}>{text}</span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dica                                                                */
/* ------------------------------------------------------------------ */

/** @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas. */
export function Tip({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={block(styles.tip)} role="note">
      <span className={styles.tipTitle}>{title}</span>
      <div className={styles.tipText}>{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Exemplo de foco (ao vivo)                                           */
/* ------------------------------------------------------------------ */

/**
 * Componentes reais do Giro para testar a navegação por teclado e o foco visível.
 *
 * @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas.
 */
export function FocusDemo() {
  const [name, setName] = useState('');
  return (
    <div className={block(styles.demo)}>
      <span className={styles.demoHint}>
        Clique antes do primeiro campo e use <kbd>Tab</kbd> e <kbd>Shift</kbd> + <kbd>Tab</kbd>. Em cada elemento, o
        foco aparece de forma visível.
      </span>
      <div className={styles.demoStage}>
        <TextField label="Nome da loja" placeholder="Ex.: Loja Centro" value={name} onChange={setName} />
        <Checkbox label="Enviar para revisão" />
        <div className={styles.demoActions}>
          <Button variant="outlined">Cancelar</Button>
          <Button>Salvar</Button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Cor não é a única informação                                        */
/* ------------------------------------------------------------------ */

/** @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas. */
export function ColorOnlyBad() {
  return (
    <div className={styles.statusRow}>
      <span className={styles.dot} style={{ background: resolvedValue('color.feedback.success.500') }} />
      <span className={styles.dot} style={{ background: resolvedValue('color.feedback.alert.500') }} />
      <span className={styles.dot} style={{ background: resolvedValue('color.neutral.300') }} />
    </div>
  );
}

/** @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas. */
export function ColorOnlyGood() {
  return (
    <div className={styles.statusRow}>
      <Chips variant="success">Processado</Chips>
      <Chips variant="alert">Cancelado</Chips>
      <Chips variant="neutral">Sem retorno</Chips>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Área de toque                                                       */
/* ------------------------------------------------------------------ */

const MIN_TARGET = 24; // WCAG 2.2 · 2.5.8 (AA)
const RECOMMENDED_TARGET = 44; // WCAG 2.2 · 2.5.5 (AAA) e diretrizes de plataforma

/**
 * Alturas de componente do Giro comparadas com a área mínima de toque.
 *
 * @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas.
 */
export function TargetSizes() {
  const rows = group('semantic', 'size.component');
  return (
    <div className={block(styles.targets)}>
      {rows.map((token) => {
        const value = resolvedValue(token.path);
        const px = parseFloat(value);
        const status =
          px >= RECOMMENDED_TARGET
            ? ['Recomendado', styles.statusOk]
            : px >= MIN_TARGET
              ? ['Atende o mínimo', styles.statusOk]
              : ['Abaixo do mínimo', styles.statusLow];
        return (
          <div key={token.path} className={styles.target}>
            <div className={styles.targetStage}>
              <span className={styles.targetBox} style={{ width: value, height: value }} />
            </div>
            <span className={styles.targetName}>{token.path.replace('size.component.', '')}</span>
            <span className={styles.targetValue}>{value}</span>
            <span className={`${styles.status} ${status[1]}`}>{status[0]}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Checklist                                                           */
/* ------------------------------------------------------------------ */

const CHECKLIST: [string, string[]][] = [
  [
    'Design',
    [
      'Texto com contraste de 4,5:1 (3:1 para texto grande) nos dois temas.',
      'Bordas de campo, ícones informativos e foco com contraste de 3:1.',
      'Estados (erro, sucesso, selecionado) não dependem só de cor.',
      'Alvos interativos com pelo menos 24 × 24px; 44 × 44px sempre que possível.',
      'Ordem de tabulação anotada nas telas com fluxo não óbvio.',
      'Textos alternativos definidos para imagens que informam.',
    ],
  ],
  [
    'Desenvolvimento',
    [
      'HTML semântico: button para ações, a para navegação, listas, tabelas com th.',
      'Um único h1 por página e títulos sem pular níveis.',
      'Todo campo com rótulo visível; botão só com ícone com ariaLabel.',
      'Tudo operável por teclado, com foco visível e ordem lógica.',
      'Foco entra no modal ao abrir e volta ao gatilho ao fechar.',
      'Animações respeitam prefers-reduced-motion.',
    ],
  ],
  [
    'Teste',
    [
      'Fluxo completo usando só o teclado.',
      'Aba Accessibility do Storybook sem violações.',
      'Leitura com NVDA (Windows) ou VoiceOver (macOS).',
      'Zoom de 200% e largura de 320px sem perder conteúdo.',
    ],
  ],
];

/** @deprecated A página Acessibilidade agora está no Giro Hub (/fundamentos/acessibilidade). Não use em páginas novas. */
export function Checklist() {
  return (
    <div className={block(styles.checklist)}>
      {CHECKLIST.map(([title, items]) => (
        <div key={title} className={styles.checkGroup}>
          <span className={styles.checkTitle}>{title}</span>
          {items.map((item) => (
            <label key={item} className={styles.checkItem}>
              <input type="checkbox" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}
