/**
 * Flutter platform component data: the status of each Giro component in Flutter, generated
 * from packages/flutter/components.json (scripts/generate-flutter.ts).
 *
 * To regenerate: pnpm --filter @giro-ds/mcp generate:flutter
 */
import { FLUTTER_COMPONENTS, FLUTTER_HIDDEN, FLUTTER_ONLY } from './components.generated.js';
import type { FlutterComponent } from '../../types.js';

/** Nome exportado pelo React que difere do nome oficial do componente. */
const OFFICIAL_NAME: Record<string, string> = { tablev2: 'table' };

/** Situação no Flutter de um componente, pelo nome oficial ou o do React (sem diferenciar maiúsculas). */
export function flutterOf(name: string): FlutterComponent | undefined {
  const wanted = OFFICIAL_NAME[name.toLowerCase()] ?? name.toLowerCase();
  const key = Object.keys(FLUTTER_COMPONENTS).find((k) => k.toLowerCase() === wanted);
  return key ? FLUTTER_COMPONENTS[key] : undefined;
}

export { FLUTTER_COMPONENTS, FLUTTER_HIDDEN, FLUTTER_ONLY };
