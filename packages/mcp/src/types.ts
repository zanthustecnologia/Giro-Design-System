export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
  since?: string;
  deprecated?: string;
}

export interface ComponentMetadata {
  name: string;
  description: string;
  category: string;
  props: ComponentProp[];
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
}

/** Standard return shape for all MCP tool handlers. */
export interface ToolResult {
  content: Array<{ type: 'text'; text: string }>;
  [key: string]: unknown;
}
