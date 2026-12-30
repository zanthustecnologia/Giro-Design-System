/**
 * React platform component data: generated from the `@giro-ds/react` source
 * (scripts/generate.ts), the only source. Every exported component has an entry.
 *
 * To regenerate: pnpm --filter @giro-ds/mcp generate
 */
import { COMPONENTS as GENERATED, NATIVE_ATTRIBUTES, REACT_EXPORTS, SHARED_NATIVE_ATTRIBUTES } from '../components.generated.js';
import type { ComponentMetadata } from '../../types.js';

export const COMPONENTS: ComponentMetadata[] = GENERATED;

export const COMPONENT_NAMES: string[] = COMPONENTS.map((c) => c.name).sort();

/** Every name `@giro-ds/react` exports: components, `G_` aliases, types and hooks. */
export { REACT_EXPORTS };

/** The native attributes each component with `extends` takes: the shared ones and its own. */
export { NATIVE_ATTRIBUTES, SHARED_NATIVE_ATTRIBUTES };
