/**
 * React platform component data: generated from the `@giro-ds/react` source
 * (scripts/generate.ts), the only source. Every exported component has an entry.
 *
 * To regenerate: pnpm --filter @giro-ds/mcp generate
 */
import { COMPONENTS as GENERATED } from '../components.generated.js';
import type { ComponentMetadata } from '../../types.js';

export const COMPONENTS: ComponentMetadata[] = GENERATED;

export const COMPONENT_NAMES: string[] = COMPONENTS.map((c) => c.name).sort();
