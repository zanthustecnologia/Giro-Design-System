import {
  Backspace20Regular,
  ChevronDown20Regular,
  KeyboardShift20Filled,
  KeyboardShift20Regular,
  KeyboardShiftUppercase20Regular,
  Emoji20Regular,
  ArrowImport20Regular,
  Spacebar20Regular,
} from '@fluentui/react-icons';

import type { VirtualKeyboardType } from '../VirtualKeyboard.types';
import type { ElementType } from 'react';

const iconSlot = (key: string): string => `<span data-icon-key="${key}"></span>`;

export const ICON_KEY_MAP: Record<string, ElementType> = {
  bksp:           Backspace20Regular,
  shift:          KeyboardShift20Regular,
  shiftactivated: KeyboardShift20Filled,
  capslock:       KeyboardShiftUppercase20Regular,
  downkeyboard:   ChevronDown20Regular,
  emoji:          Emoji20Regular,
  enterNumpad:    ArrowImport20Regular,
  spaceNumpad:    Spacebar20Regular,
};

/**
 * Nome acessível das teclas cujo conteúdo visual é só ícone (ou vazio, como `{space}`).
 * Aplicado na própria tecla via `buttonAttributes` do react-simple-keyboard, para que
 * leitores de tela que exploram por toque (VoiceOver/TalkBack) anunciem a função da tecla.
 */
export const KEY_ARIA_LABELS: Record<string, string> = {
  '{bksp}':           'Apagar',
  '{shift}':          'Shift',
  '{shiftactivated}': 'Desativar Caps Lock',
  '{capslock}':       'Caps Lock',
  '{downkeyboard}':   'Fechar teclado',
  '{emoticon}':       'Emojis',
  '{enter}':          'Enter',
  '{space}':          'Espaço',
};

/** Tecla vazia usada como espaçador visual nos layouts (ver `Variants.ts`). */
export const SPACER_KEY = '{//}';

export interface KeyButtonAttribute {
  attribute: string;
  value: string;
  buttons: string;
}

/**
 * Atributos ARIA aplicados às teclas via `buttonAttributes` do react-simple-keyboard.
 *
 * - Toda tecla real recebe `role="button"`: a lib renderiza `<div>`, e a ARIA não permite
 *   nomear um elemento genérico. Sem `tabindex`, para que o foco continue no campo.
 * - Teclas de ícone recebem também `aria-label` (ver `KEY_ARIA_LABELS`).
 * - O espaçador `{//}` fica fora da árvore de acessibilidade.
 */
export const getKeyButtonAttributes = (
  layout: Record<string, string[]> | null | undefined
): KeyButtonAttribute[] => {
  const keys = new Set(
    Object.values(layout ?? {}).flatMap((rows) => rows.flatMap((row) => row.split(' ')))
  );
  keys.delete('');
  const hasSpacer = keys.delete(SPACER_KEY);

  const attributes: KeyButtonAttribute[] = [];

  if (keys.size > 0) {
    attributes.push({ attribute: 'role', value: 'button', buttons: [...keys].join(' ') });
  }

  if (hasSpacer) {
    attributes.push({ attribute: 'aria-hidden', value: 'true', buttons: SPACER_KEY });
  }

  Object.entries(KEY_ARIA_LABELS).forEach(([buttons, value]) => {
    if (keys.has(buttons)) attributes.push({ attribute: 'aria-label', value, buttons });
  });

  return attributes;
};

const SHARED_DISPLAY: Record<string, string> = {
  '{capslock}':       iconSlot('capslock'),
  '{numbers}':        '123',
  '{abc}':            'Abc',
  '{alt}':            '.?!',
  '{alt2}':           '#+=',
  '{emoticon}':       iconSlot('emoji'),
  '{shift}':          iconSlot('shift'),
  '{shiftactivated}': iconSlot('shiftactivated'),
  '{enter}':          'Enter',
  '{bksp}':           iconSlot('bksp'),
  '{altright}':       '.?123',
  '{downkeyboard}':   iconSlot('downkeyboard'),
  '{space}':          ' ',
  '{default}':        'Abc',
};

export const LAYOUT_DISPLAY: Partial<Record<VirtualKeyboardType, Record<string, string>>> = {
  default: SHARED_DISPLAY,
  numeric: SHARED_DISPLAY,
};
