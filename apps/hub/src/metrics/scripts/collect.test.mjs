import assert from 'node:assert/strict';
import { test } from 'node:test';

import { candidateBranches, componentIndex, importedNames, isoWeek, usedComponents } from './collect.mjs';

test('semana ISO, inclusive nas viradas de ano', () => {
  assert.equal(isoWeek(new Date(2026, 11, 10)), '2026-W50');
  assert.equal(isoWeek(new Date(2026, 11, 7)), '2026-W50'); // segunda
  assert.equal(isoWeek(new Date(2026, 11, 13)), '2026-W50'); // domingo
  assert.equal(isoWeek(new Date(2027, 0, 1)), '2026-W53'); // sexta de 2027, ainda na última semana de 2026
  assert.equal(isoWeek(new Date(2024, 11, 30)), '2025-W01'); // segunda de 2024, já na semana 1 de 2025
});

test('conta os componentes importados e ignora os tipos', () => {
  const source = `
    import { Button, Dialog as ConfirmDialog, type ButtonProps } from '@giro-ds/react';
    import type { SelectProps } from '@giro-ds/react';
    import {
      Callout,
      ToastProvider,
    } from "@giro-ds/react";
    import { Something } from 'other-lib';
  `;
  assert.deepEqual(importedNames(source).sort(), ['Button', 'Callout', 'Dialog', 'ToastProvider']);
});

test('conta o uso pelo namespace e os re-exports', () => {
  const source = `
    import * as Giro from '@giro-ds/react';
    export { Select } from '@giro-ds/react';
    const a = <Giro.Button />;
    const b = <Giro.Modal />;
  `;
  assert.deepEqual(importedNames(source).sort(), ['Button', 'Modal', 'Select']);
});

test('não conta outros pacotes do Giro', () => {
  assert.deepEqual(importedNames(`import { tokens } from '@giro-ds/tokens';`), []);
});

test('não leva junto os imports de outros pacotes que vêm antes', () => {
  const source = `
    import React, { useEffect, useState } from 'react';
    import { Button as MuiButton, TextField } from '@mui/material'
    import { ArrowSortRegular } from '@fluentui/react-icons'
    import { Button, Select } from '@giro-ds/react';
  `;
  assert.deepEqual(importedNames(source).sort(), ['Button', 'Select']);
});

test('olha a branch de integração só quando ela é mais nova que a padrão', () => {
  const at = (name, date) => ({ name, commit: { committed_date: date } });
  const branches = [
    at('master', '2026-06-10T00:00:00Z'),
    at('developer', '2026-11-12T00:00:00Z'),
    at('staging', '2026-11-03T00:00:00Z'),
    at('feature/x', '2026-12-01T00:00:00Z'),
    at('main', '2026-01-01T00:00:00Z'),
  ];
  assert.deepEqual(candidateBranches(branches, 'master'), ['developer', 'staging']);
  assert.deepEqual(candidateBranches(branches, 'developer'), []);
});

test('liga cada nome exportado ao seu componente, pela pasta do index.ts', () => {
  const index = componentIndex(`
export { default as Button, default as G_Button } from './Button';
export { type ButtonProps } from './Button/Button.types';
// export { default as Table } from './Table';
export { TableV2, TableV2 as G_TableV2 } from './TableV2';
export { createColumnHelper as createTableColumnHelper } from '@tanstack/react-table';
export type { ColumnDef as TableColumnDefinition } from '@tanstack/react-table';
export { Toast, Toast as G_Toast, ToastProvider, ToastContainer, useToast } from './Toast';
export { useInfiniteScroll } from '../hooks/InfiniteScroll';
`);
  assert.equal(index.get('G_Button'), 'Button');
  assert.equal(index.get('useToast'), 'Toast');
  assert.equal(index.get('ToastContainer'), 'Toast');
  assert.equal(index.get('createTableColumnHelper'), 'TableV2');
  assert.equal(index.get('TableColumnDefinition'), 'TableV2');
  assert.equal(index.get('useInfiniteScroll'), null);
  assert.equal(index.has('Table'), false);

  const source = `
    import { TableV2, createTableColumnHelper, useToast, useInfiniteScroll, G_Button, Antigo } from '@giro-ds/react';
  `;
  assert.deepEqual(usedComponents(source, index).sort(), ['Antigo', 'Button', 'TableV2', 'Toast']);
});
