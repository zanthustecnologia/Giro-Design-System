import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Project } from 'ts-morph';
import { collectProps } from './lib/collect-props.js';
import { COMPONENTS } from '../src/data/components.generated.js';

test('unions include branch-only props without making them globally required', () => {
  const project = new Project({ useInMemoryFileSystem: true });
  const source = project.createSourceFile('props.ts', `
    interface Base { id: string; }
    type Props = Base & ({ mode: 'a'; value: string; onlyA: number } | { mode: 'b'; value?: number; onlyA?: never });
  `);
  const { props } = collectProps(source.getTypeAliasOrThrow('Props'));
  assert.equal(props.get('id')?.required, true);
  assert.equal(props.get('mode')?.required, true);
  assert.equal(props.get('value')?.required, false);
  assert.equal(props.get('value')?.type, 'string | number');
  assert.equal(props.get('onlyA')?.required, false);
  assert.equal(props.get('onlyA')?.type, 'number');
});

test('a union tells which prop needs another one', () => {
  const project = new Project({ useInMemoryFileSystem: true });
  const requirements = (type: string) => {
    const source = project.createSourceFile('props.ts', `
      interface Text { side?: 'left' | 'right'; text: string }
      interface NoText { side?: never; text?: never }
      type Tip = Text | NoText;
      type Props = ${type};
    `, { overwrite: true });
    return collectProps(source.getTypeAliasOrThrow('Props')).requirements;
  };

  assert.deepEqual(requirements('{ id: string } & Tip'), [{ prop: 'side', requires: 'text' }]);
  assert.deepEqual(requirements("({ only: true; icon: string } | { only?: false; icon?: string }) & Tip"), [
    { prop: 'only', when: 'true', requires: 'icon' },
    { prop: 'side', requires: 'text' },
  ]);
  assert.deepEqual(requirements("{ mode: 'a'; value: string } | { mode: 'b' | 'c'; value?: string }"), [{ prop: 'mode', when: "'a'", requires: 'value' }]);
  // The same contract in every branch is of the component; in only one, it is not.
  assert.deepEqual(requirements('(Tip & { a?: string }) | (Tip & { as: string })'), [{ prop: 'side', requires: 'text' }]);
  assert.deepEqual(requirements('Tip | { side?: string; text?: string }'), []);
  // A discriminant that only changes types, a prop always required and a flattened union need nothing.
  assert.deepEqual(requirements("{ type?: 'one'; value?: string } | { type: 'many'; value?: string[] }"), []);
  assert.deepEqual(requirements("{ mode: 'a'; id: string } | { mode: 'b'; id: string }"), []);
  assert.deepEqual(requirements("Omit<Tip, 'x'>"), []);
});

test('the generated metadata has the contracts of the types', () => {
  const requires = (name: string) =>
    COMPONENTS.find(c => c.name === name)!.props.flatMap(p => (p.requires ?? []).map(r => `${p.name}${r.when ? `=${r.when}` : ''} → ${r.prop}`));
  const tooltip = ['tooltipSide → tooltipText', 'tooltipAlign → tooltipText'];
  assert.deepEqual(requires('Button').sort(), ['iconOnly=true → icon', ...tooltip].sort());
  for (const name of ['Select', 'TextField', 'TextArea', 'ToggleButton']) assert.deepEqual(requires(name).sort(), [...tooltip].sort(), name);
  assert.deepEqual(COMPONENTS.filter(c => requires(c.name).length).length, 5);
});

test('local inheritance preserves overrides and avoids expanding external types', () => {
  const project = new Project({ useInMemoryFileSystem: true });
  const source = project.createSourceFile('props.ts', `
    interface Base { value?: string; }
    interface Props extends Base, External { value: 'fixed'; }
  `);
  const { props } = collectProps(source.getInterfaceOrThrow('Props'));
  assert.equal(props.size, 1);
  assert.equal(props.get('value')?.type, "'fixed'");
  assert.equal(props.get('value')?.required, true);
});

test('all five previously skipped components have generated props', () => {
  for (const name of ['Button', 'Select', 'TextArea', 'TextField', 'ToggleButton']) {
    const component = COMPONENTS.find(c => c.name === name);
    assert.ok(component, name);
    assert.ok(component.props.length > 0, name);
    const tooltip = component.props.find(p => p.name === 'tooltipText');
    assert.equal(tooltip?.required, false, name);
    assert.equal(tooltip?.type, 'string', name);
  }
  const button = COMPONENTS.find(c => c.name === 'Button')!;
  assert.ok(button.examples.length > 0);
  assert.ok(COMPONENTS.find(c => c.name === 'TextField')!.examples.length > 0);
  assert.equal(button.props.find(p => p.name === 'icon')?.required, false);
  assert.equal(button.props.find(p => p.name === 'as')?.required, false);
  assert.ok(button.props.find(p => p.name === 'iconOnly')?.type.includes('true'));
  assert.ok(button.props.find(p => p.name === 'iconOnly')?.type.includes('false'));
  assert.equal(button.props.find(p => p.name === 'iconOnly')?.defaultValue, 'false');
});

test('imported project types are followed and their aliases expanded to values', () => {
  const project = new Project({ useInMemoryFileSystem: true });
  project.createSourceFile('common.ts', `
    export type Size = 'sm' | 'lg';
    export type Scale = 1 | 1.5 | 2;
    export interface BaseProps { id?: string; disabled?: boolean; }
    export interface ScalableProps extends BaseProps { scale?: Scale; }
    export interface ItemProps { label: string; size?: Size; }
  `);
  const source = project.createSourceFile('props.ts', `
    import { Size, ScalableProps, ItemProps as Item } from './common';
    type Tone = 'neutral' | 'brand' | 'color';
    type Later<T> = T | null;
    interface Props extends Omit<ScalableProps, 'disabled'>, Omit<HTMLAttributes, 'title'> {
      size?: Size;
      sizes?: Size[];
      tone?: Exclude<Tone, 'color'>;
      items: Item[];
      later?: Later<string>;
    }
  `);
  const { props, external, opaque } = collectProps(source.getInterfaceOrThrow('Props'));
  assert.equal(props.get('id')?.type, 'string');
  assert.equal(props.get('scale')?.type, '1 | 1.5 | 2');
  assert.equal(props.has('disabled'), false);
  assert.equal(props.get('size')?.type, "'sm' | 'lg'");
  assert.equal(props.get('sizes')?.type, "('sm' | 'lg')[]");
  assert.equal(props.get('tone')?.type, "'neutral' | 'brand'");
  assert.equal(props.get('items')?.type, 'ItemProps[]');
  assert.deepEqual(props.get('items')?.shapes.map(s => s.getName()), ['ItemProps']);
  assert.deepEqual(external, ["Omit<HTMLAttributes, 'title'>"]);
  assert.deepEqual(opaque, ['later: Later<string>']);
});

test('generated metadata names every value and inherited prop', () => {
  const button = COMPONENTS.find(c => c.name === 'Button')!;
  assert.equal(button.props.find(p => p.name === 'variant')?.type, "'filled' | 'outlined' | 'text'");
  assert.ok(button.props.find(p => p.name === 'disabled'), 'disabled from BaseProps');
  assert.ok(button.props.find(p => p.name === 'scale'), 'scale from ScalableProps');
  // Radio is declared as React.FC<RadioGroupProps>: its props are the group's.
  const radio = COMPONENTS.find(c => c.name === 'Radio')!;
  assert.ok(radio.props.find(p => p.name === 'items'));
  assert.ok(radio.types?.find(t => t.name === 'RadioProps'));
  const select = COMPONENTS.find(c => c.name === 'Select')!;
  assert.ok(select.types?.find(t => t.name === 'SelectItemProps')?.props.length);
});
