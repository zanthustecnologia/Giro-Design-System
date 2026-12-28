import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GIRO_PALETTE, SCALES, generateScale, isValidBrand, normalizeBrand, presetsFor, sameScale } from './brand';

const TONES = ['100', '200', '300', '400', '500', '600', '700'];

test('as quatro escalas têm os mesmos tons, de 100 a 700', () => {
  for (const { id, steps } of SCALES) {
    assert.deepEqual(steps.map(([step]) => step).filter((step) => step !== 'on'), TONES, id);
  }
});

// Marca salva no contrato 4: sucesso até o 900, sem os tons intermediários.
const primary = { 100: '#FFE3CC', 300: '#FF8A3D', 400: '#F76E1B', 500: '#F25C05', 600: '#D94C00', 700: '#A63B00', on: '#FFFFFF' };
const success = { 100: '#B8D8D3', 300: '#66B0A6', 500: '#0D9488', 700: '#0C6D64', 800: '#044942', 900: '#062D29' };
const converted = { 100: '#B8D8D3', 200: '#8FC4BD', 300: '#66B0A6', 400: '#3AA297', 500: '#0D9488', 600: '#096F65', 700: '#044942' };

test('marca do contrato 4: o sucesso é renumerado, no claro e no escuro', () => {
  const brand = normalizeBrand({ primary, secondary: GIRO_PALETTE.secondary, success, dark: { success } } as never);
  assert.deepEqual(brand.success, converted);
  assert.deepEqual(brand.dark!.success, converted);
  assert.equal(brand.primary[200], '#FFB785');
  assert.ok(isValidBrand(brand));
  // Converter de novo não muda nada.
  assert.deepEqual(normalizeBrand(brand as never), brand);
});

test('a cor pronta de feedback é a que o 500 dela gera', () => {
  for (const id of ['success', 'alert'] as const) {
    for (const [name, preset] of presetsFor(id).slice(1)) assert.ok(sameScale(id, preset, generateScale(id, preset[500])), name);
  }
});
