import type { ComponentProp } from '../types.js';

/** A prop as the code writes it, with the value that matters: `iconOnly={true}`, `mode="a"`, `tooltipSide`. */
const written = (prop: string, when?: string) =>
  when === undefined ? prop : when.startsWith("'") ? `${prop}="${when.slice(1, -1)}"` : `${prop}={${when}}`;

/** The props that need another one, in the order of the component: `iconOnly={true}` needs `icon`. */
export const requirementsOf = (props: ComponentProp[]): { when: string; prop: string }[] =>
  props.flatMap((entry) => (entry.requires ?? []).map(({ prop, when }) => ({ when: written(entry.name, when), prop })));
