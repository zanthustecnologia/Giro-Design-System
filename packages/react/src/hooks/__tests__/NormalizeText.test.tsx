import { describe, it, expect } from 'vitest';

import { normalizeText } from '../NormalizeText';

describe('normalizeText', () => {
  it('converte para minúsculas', () => {
    expect(normalizeText('Relatórios GERAIS')).toBe('relatorios gerais');
  });

  it('remove acentos e cedilha', () => {
    expect(normalizeText('Inventário Ação Conciliação Pão Ü')).toBe('inventario acao conciliacao pao u');
  });

  it('converte números, bigint e booleanos em texto', () => {
    expect(normalizeText(42)).toBe('42');
    expect(normalizeText(BigInt(7))).toBe('7');
    expect(normalizeText(true)).toBe('true');
  });

  it('devolve string vazia para valores que não são texto', () => {
    expect(normalizeText(null)).toBe('');
    expect(normalizeText(undefined)).toBe('');
    expect(normalizeText(<span>Texto</span>)).toBe('');
  });
});
