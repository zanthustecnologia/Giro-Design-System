export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
  since?: string;
  deprecated?: string;
}

/** A type a component's props refer to by name (an item, a nested props object), with its fields. */
export interface ComponentType {
  name: string;
  description: string;
  props: ComponentProp[];
}

export interface ComponentMetadata {
  name: string;
  description: string;
  category: string;
  props: ComponentProp[];
  /** Inherited types not listed prop by prop, as written (`React.HTMLAttributes<HTMLDivElement>`). */
  extends?: string[];
  /** Types the props refer to by name, with their fields. */
  types?: ComponentType[];
  examples: string[];
  keywords?: string[];
}

export interface DesignToken {
  name: string;
  /** Valor final no tema claro. */
  value: string;
  /** Referência ao token core, como no CSS (ex.: var(--color-neutral-900)). */
  ref?: string;
  category: string;
  /** Como ler o token no Flutter (ex.: `GiroColorScheme.of(context).textPrimary`). Sem nome: não existe no Dart. */
  dart?: string;
}

/** Standard return shape for all MCP tool handlers. */
export interface ToolResult {
  content: Array<{ type: 'text'; text: string }>;
  [key: string]: unknown;
}
