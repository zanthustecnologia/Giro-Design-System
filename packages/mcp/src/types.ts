/** Another prop that a prop needs, as the types say. */
export interface PropRequirement {
  /** The prop that must be there too. */
  prop: string;
  /** Only with this value, as in the type (`true`, `'multiple'`). Without it, with any value. */
  when?: string;
}

export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: string;
  description: string;
  since?: string;
  deprecated?: string;
  /** Props this one needs (`iconOnly` needs `icon`). */
  requires?: PropRequirement[];
}

/** A type a component's props refer to by name (an item, a nested props object), with its fields. */
export interface ComponentType {
  name: string;
  description: string;
  props: ComponentProp[];
}

/**
 * Situação de um componente do Giro no Flutter: `giro` (componente próprio), `theme` (widget do
 * Material com o tema do Giro), `material` (widget do Material, ainda sem o visual do Giro) ou
 * `missing`.
 */
export type FlutterStatus = 'giro' | 'theme' | 'material' | 'missing';

export interface FlutterComponent {
  status: FlutterStatus;
  /** Widget a usar hoje. */
  widget?: string;
  /** Componente do Giro que só existe no Flutter (sem React nem Storybook). */
  flutterOnly?: boolean;
  /** Widgets do Material que o componente substitui (em `giro` e `theme`): o flutter_giro não os exporta e a revisão de Dart aponta o uso deles. */
  replaces?: string[];
  /** O widget do Giro de um substituído, quando não é o `widget` (ExpansionTile → GiroExpansionTile). */
  replacedBy?: Record<string, string>;
  /** Caminho do caso de uso no Widgetbook. */
  widgetbook?: string;
  /** README do componente, no pacote Flutter. */
  readme?: string;
  /** Exemplo em Dart, da seção "Uso" do README. */
  example?: string;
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
