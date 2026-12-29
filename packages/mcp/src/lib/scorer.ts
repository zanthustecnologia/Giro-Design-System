import type { ComponentMetadata, DesignToken } from '../types.js';

// ── Component scoring ────────────────────────────────────────────────────────

/**
 * Scores components by relevance to a free-text query.
 * Name matches score highest (3), keyword matches next (2), haystack matches lowest (1).
 */
export function scoreComponentsByQuery(
  components: ComponentMetadata[],
  query: string,
  topN = 5,
): Array<{ component: ComponentMetadata; score: number }> {
  const terms = query.toLowerCase().split(/\s+/);
  return components
    .map((c) => {
      const haystack = [
        c.name,
        c.description,
        ...(c.keywords ?? []),
        ...c.props.map((p) => p.description),
      ]
        .join(' ')
        .toLowerCase();

      const score = terms.reduce((acc, term) => {
        if (c.name.toLowerCase().includes(term)) return acc + 3;
        if ((c.keywords ?? []).some((k) => k.includes(term))) return acc + 2;
        if (haystack.includes(term)) return acc + 1;
        return acc;
      }, 0);

      return { component: c, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}

// ── Token scoring ────────────────────────────────────────────────────────────

/**
 * Maps PT-BR / EN intent keywords to token name patterns.
 * Used by scoreTokensByIntent to expand the search terms.
 */
const INTENT_MAP: Record<string, string[]> = {
  // Papel da cor
  cor: ['color'],
  color: ['color'],
  texto: ['text'],
  text: ['text'],
  ícone: ['icon'],
  icone: ['icon'],
  icon: ['icon'],
  fundo: ['background', 'surface'],
  background: ['background', 'surface'],
  superfície: ['surface'],
  superficie: ['surface'],
  surface: ['surface'],
  card: ['surface', 'container'],
  painel: ['surface', 'container'],
  modal: ['surface', 'container', 'scrim'],
  overlay: ['scrim'],
  borda: ['border'],
  border: ['border'],
  divisor: ['border-subtle'],
  foco: ['focus'],
  focus: ['focus'],
  botão: ['interactive'],
  botao: ['interactive'],
  button: ['interactive'],
  ação: ['interactive'],
  acao: ['interactive'],
  hover: ['hover'],
  pressionado: ['pressed'],
  pressed: ['pressed'],
  desabilitado: ['disabled'],
  disabled: ['disabled'],
  placeholder: ['placeholder'],
  link: ['link', 'brand'],
  // Intenção
  erro: ['alert'],
  error: ['alert'],
  alerta: ['alert'],
  sucesso: ['success'],
  success: ['success'],
  primário: ['primary', 'brand'],
  primária: ['primary', 'brand'],
  primaria: ['primary', 'brand'],
  primary: ['primary', 'brand'],
  marca: ['brand'],
  brand: ['brand'],
  secundário: ['secondary'],
  secundária: ['secondary'],
  secondary: ['secondary'],
  inverso: ['inverse'],
  inverse: ['inverse'],
  // Espaço
  espaçamento: ['space'],
  espacamento: ['space'],
  spacing: ['space'],
  padding: ['inset', 'container'],
  interno: ['inset'],
  gap: ['gap'],
  entre: ['gap', 'stack'],
  margem: ['stack'],
  margin: ['stack'],
  seção: ['container'],
  secao: ['container'],
  // Forma e tipo
  raio: ['radius'],
  radius: ['radius'],
  arredond: ['radius'],
  pill: ['round'],
  redondo: ['round'],
  sombra: ['shadow'],
  shadow: ['shadow'],
  tipografia: ['font'],
  typography: ['font'],
  fonte: ['font'],
  peso: ['font-weight'],
  weight: ['font-weight'],
  título: ['heading', 'title'],
  titulo: ['heading', 'title'],
  heading: ['heading', 'title'],
  corpo: ['body'],
  body: ['body'],
  animação: ['motion'],
  animacao: ['motion'],
  motion: ['motion'],
  duração: ['duration'],
  duracao: ['duration'],
  // Tamanho
  grande: ['lg', 'xl'],
  large: ['lg', 'xl'],
  pequeno: ['xs', 'sm'],
  small: ['xs', 'sm'],
  médio: ['md'],
  medio: ['md'],
  medium: ['md'],
};

// Palavras curtas e de ligação casam com quase tudo ("de" está em "default").
const STOPWORDS = new Set(['de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'para', 'com', 'um', 'uma', 'of', 'the', 'for', 'and', 'in', 'on', 'to']);

/**
 * Scores tokens by relevance to a natural language intent string.
 * Each term counts once if the token matches it or one of its INTENT_MAP expansions, so a
 * token that satisfies every term of the intent ranks first; the number of matched
 * expansions breaks ties.
 */
export function scoreTokensByIntent(
  tokens: DesignToken[],
  intent: string,
  topN = 10,
): Array<{ token: DesignToken; score: number }> {
  const terms = intent
    .toLowerCase()
    .split(/\s+/)
    .filter((term) => term.length > 1 && !STOPWORDS.has(term));
  const expansions = terms.map((term) => [term, ...(INTENT_MAP[term] ?? [])]);

  return tokens
    .map((t) => {
      const haystack = `${t.name} ${t.category} ${t.value}`.toLowerCase();
      const matched = expansions.map((options) => options.filter((option) => haystack.includes(option)).length);
      const satisfied = matched.filter((count) => count > 0).length;
      const score = satisfied * 10 + matched.reduce((sum, count) => sum + count, 0);
      return { token: t, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN);
}
