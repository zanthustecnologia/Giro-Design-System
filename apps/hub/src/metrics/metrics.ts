/** Métricas do Giro: o formato do retrato e as contas da página. Roda no navegador. Ver README.md. */

export interface PackageUse {
  name: string;
  /** Faixa declarada no package.json, ex.: `^12.7.0`. */
  range: string;
  /** Versão no lockfile; null quando o projeto não tem lockfile. */
  installed: string | null;
}

export interface Manifest {
  /** Caminho do package.json no repositório. */
  path: string;
  packages: PackageUse[];
  /** Outras bibliotecas de UI declaradas no mesmo package.json. */
  otherUi: string[];
}

export interface ProjectUse {
  path: string;
  name: string;
  url: string;
  /** A branch lida: a padrão, ou a de integração quando o Giro só está nela. */
  defaultBranch: string;
  lastActivityAt: string;
  manifests: Manifest[];
  /** Componente → número de arquivos que o importam. */
  components: Record<string, number>;
  /** Tem o MCP do Giro configurado ou instalado. */
  mcp: boolean;
}

export interface Snapshot {
  schema: 2;
  /** Semana ISO da coleta: `2026-W50`. */
  week: string;
  /** Dia da coleta: `AAAA-MM-DD`. */
  date: string;
  collectedAt: string;
  source: { gitlab: string; group: string };
  projectsScanned: number;
  /** Última versão de cada pacote no npm, no dia da coleta. */
  latest: Record<string, string>;
  /** Downloads diários do último ano até a véspera da coleta: pacote → dia → downloads. */
  downloads: Record<string, Record<string, number>>;
  projects: ProjectUse[];
}

export const PACKAGES = ['@giro-ds/react', '@giro-ds/tokens', '@giro-ds/utilities', '@giro-ds/mcp'];

/* ------------------------------------------------------------------ */
/* Versões                                                             */
/* ------------------------------------------------------------------ */

/** Quanto a versão usada está atrás da última. */
export type Lag = 'current' | 'patch' | 'minor' | 'major' | 'unknown';

export const LAG_LABEL: Record<Lag, string> = {
  current: 'Na última',
  patch: 'Correção atrás',
  minor: 'Menor atrás',
  major: 'Major atrás',
  unknown: 'Sem versão',
};

const parse = (version: string | null | undefined) => {
  const match = version?.match(/(\d+)\.(\d+)\.(\d+)/);
  return match ? match.slice(1, 4).map(Number) : null;
};

/** A versão usada: a do lockfile ou, sem ele, a mínima da faixa (`^12.7.0` → 12.7.0). */
export const usedVersion = (use: PackageUse) => use.installed ?? use.range.match(/\d+\.\d+\.\d+/)?.[0] ?? null;

export function lagOf(version: string | null, latest: string | undefined): Lag {
  const used = parse(version);
  const last = parse(latest);
  if (!used || !last) return 'unknown';
  if (used[0] !== last[0]) return used[0] > last[0] ? 'current' : 'major';
  if (used[1] !== last[1]) return used[1] > last[1] ? 'current' : 'minor';
  return used[2] >= last[2] ? 'current' : 'patch';
}

const LAG_ORDER: Lag[] = ['current', 'patch', 'minor', 'major', 'unknown'];

/** O pior atraso entre os usos (a página mostra um por projeto e pacote). */
export const worstLag = (lags: Lag[]) =>
  lags.reduce<Lag>((worst, lag) => (LAG_ORDER.indexOf(lag) > LAG_ORDER.indexOf(worst) ? lag : worst), 'current');

/** Usos de um pacote num projeto (pode estar em mais de um package.json). */
export const usesOf = (project: ProjectUse, pkg: string) =>
  project.manifests.flatMap((manifest) => manifest.packages.filter((use) => use.name === pkg));

export const packagesOf = (project: ProjectUse) =>
  PACKAGES.filter((pkg) => usesOf(project, pkg).length > 0 || (pkg === '@giro-ds/mcp' && project.mcp));

/** Atraso do projeto num pacote; sem pacote, o pior entre todos os do Giro que ele usa. */
export function projectLag(project: ProjectUse, latest: Record<string, string>, pkg?: string): Lag {
  const pkgs = pkg ? [pkg] : PACKAGES;
  const lags = pkgs.flatMap((name) => usesOf(project, name).map((use) => lagOf(usedVersion(use), latest[name])));
  return lags.length ? worstLag(lags) : 'unknown';
}

export const otherUiOf = (project: ProjectUse) => [...new Set(project.manifests.flatMap((manifest) => manifest.otherUi))];

/* ------------------------------------------------------------------ */
/* Períodos                                                            */
/* ------------------------------------------------------------------ */

/**
 * A coleta é semanal. O mês e o ano usam o último retrato do período: o retrato é um estado
 * (quem usa, em que versão), não uma soma. Só os downloads se somam, dia a dia.
 */
export type Grain = 'week' | 'month' | 'year';

export const GRAIN_LABEL: Record<Grain, string> = { week: 'Semana', month: 'Mês', year: 'Ano' };

/** Chave do período do retrato: `2026-W50`, `2026-12` ou `2026`. */
export const periodOf = (snapshot: Snapshot, grain: Grain) =>
  grain === 'week' ? snapshot.week : grain === 'month' ? snapshot.date.slice(0, 7) : snapshot.date.slice(0, 4);

/** Semana ISO 8601 de um dia `AAAA-MM-DD`: `2026-W50` (a quinta-feira da semana decide o ano). */
function weekOfDay(day: string) {
  const date = utc(day);
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7) + 3);
  const year = date.getUTCFullYear();
  const firstThursday = new Date(Date.UTC(year, 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() - ((firstThursday.getUTCDay() + 6) % 7) + 3);
  const week = 1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 86400000));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

/** O período seguinte: `2026-W53` → `2027-W01`, `2026-12` → `2027-01`, `2026` → `2027`. */
function nextPeriod(key: string, grain: Grain) {
  if (grain === 'week') {
    const monday = weekMonday(key);
    monday.setUTCDate(monday.getUTCDate() + 7);
    return weekOfDay(dayOf(monday));
  }
  if (grain === 'month') {
    const [year, month] = key.split('-').map(Number);
    return month === 12 ? `${year + 1}-01` : `${year}-${String(month + 1).padStart(2, '0')}`;
  }
  return String(Number(key) + 1);
}

/**
 * Todos os períodos, do primeiro retrato até hoje, do mais novo para o mais velho, cada um com o
 * último retrato até o fim dele. Período sem coleta repete o retrato anterior (`carried`): o
 * gráfico não fica com buraco, e a página avisa de qual período o número veio.
 */
export function lastPerPeriod(snapshots: Snapshot[], grain: Grain, today = new Date()) {
  const sorted = [...snapshots].sort((a, b) => a.collectedAt.localeCompare(b.collectedAt));
  const todayDay = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const todayKey = grain === 'week' ? weekOfDay(todayDay) : grain === 'month' ? todayDay.slice(0, 7) : todayDay.slice(0, 4);
  const lastSaved = periodOf(sorted[sorted.length - 1], grain);
  const until = todayKey > lastSaved ? todayKey : lastSaved;

  const periods: { key: string; snapshot: Snapshot; carried: boolean }[] = [];
  let next = 0;
  let current = sorted[0];
  for (let key = periodOf(sorted[0], grain); key <= until; key = nextPeriod(key, grain)) {
    while (next < sorted.length && periodOf(sorted[next], grain) <= key) current = sorted[next++];
    periods.push({ key, snapshot: current, carried: periodOf(current, grain) !== key });
  }
  return periods.reverse();
}

const utc = (day: string) => new Date(`${day}T00:00:00Z`);
const dayOf = (date: Date) => date.toISOString().slice(0, 10);

/** Segunda-feira da semana ISO `2026-W50`. */
function weekMonday(key: string) {
  const [year, week] = key.split('-W').map(Number);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const monday = new Date(jan4);
  monday.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() + 6) % 7) + (week - 1) * 7);
  return monday;
}

/** Primeiro e último dia do período, `AAAA-MM-DD`. */
export function periodRange(key: string, grain: Grain): [string, string] {
  if (grain === 'week') {
    const monday = weekMonday(key);
    const sunday = new Date(monday);
    sunday.setUTCDate(monday.getUTCDate() + 6);
    return [dayOf(monday), dayOf(sunday)];
  }
  if (grain === 'month') {
    const [year, month] = key.split('-').map(Number);
    return [dayOf(new Date(Date.UTC(year, month - 1, 1))), dayOf(new Date(Date.UTC(year, month, 0)))];
  }
  return [`${key}-01-01`, `${key}-12-31`];
}

/**
 * Downloads de um pacote no período, pela série diária do retrato mais novo. `partial` quando a
 * série não cobre o período inteiro (o período ainda não acabou, ou começou antes da série).
 */
export function downloadsIn(snapshot: Snapshot, pkg: string, [start, end]: [string, string]) {
  const series = snapshot.downloads[pkg];
  if (!series) return null;
  const days = Object.keys(series).sort();
  if (days.length === 0) return null;
  let total = 0;
  for (const day of days) if (day >= start && day <= end) total += series[day];
  return { total, partial: days[0] > start || days[days.length - 1] < end };
}

/* ------------------------------------------------------------------ */
/* Datas                                                               */
/* ------------------------------------------------------------------ */

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** `2026-12-09T…` ou `2026-12-09` → `9 dez 2026` */
export const formatDate = (value: string) => {
  const date = value.length === 10 ? utc(value) : new Date(value);
  const local = value.length === 10;
  const day = local ? date.getUTCDate() : date.getDate();
  const month = local ? date.getUTCMonth() : date.getMonth();
  const year = local ? date.getUTCFullYear() : date.getFullYear();
  return `${day} ${MONTHS[month]} ${year}`;
};

/** `2026-W50` → `Semana 50 · 7 a 13 dez 2026`; `2026-12` → `dez 2026`; `2026` → `2026`. */
export function formatPeriod(key: string, grain: Grain) {
  if (grain === 'year') return key;
  if (grain === 'month') {
    const [year, month] = key.split('-');
    return `${MONTHS[Number(month) - 1]} ${year}`;
  }
  const [start, end] = periodRange(key, grain).map(utc);
  const startText =
    start.getUTCMonth() === end.getUTCMonth()
      ? `${start.getUTCDate()}`
      : `${start.getUTCDate()} ${MONTHS[start.getUTCMonth()]}${start.getUTCFullYear() === end.getUTCFullYear() ? '' : ` ${start.getUTCFullYear()}`}`;
  return `Semana ${Number(key.split('-W')[1])} · ${startText} a ${formatDate(dayOf(end))}`;
}

/**
 * A variação contra o período anterior, como no "Número em destaque" de Visualização de dados:
 * "Igual à semana anterior", "2 a mais que no mês anterior". A seta vem do sinal da diferença.
 */
export function changeLabel(diff: number, grain: Grain) {
  const [article, name] = { week: ['a', 'semana anterior'], month: ['o', 'mês anterior'], year: ['o', 'ano anterior'] }[grain];
  if (diff === 0) return `Igual ${article === 'a' ? 'à' : 'ao'} ${name}`;
  return `${Math.abs(diff)} a ${diff > 0 ? 'mais' : 'menos'} que n${article} ${name}`;
}

/**
 * A série de downloads de um pacote para o gráfico pequeno: as quatro semanas até o fim do período
 * (na semana) ou o período inteiro (no mês e no ano). O ano vira semanas, para não ter 365 barras.
 * `inPeriod` marca o que é do período: na marca; o resto é contexto, em cinza.
 */
export function sparkOf(snapshot: Snapshot, pkg: string, [start, end]: [string, string], grain: Grain) {
  const series = snapshot.downloads[pkg] ?? {};
  const from = grain === 'week' ? dayOf(new Date(utc(end).getTime() - 27 * 86_400_000)) : start;
  const days = Object.keys(series)
    .filter((day) => day >= from && day <= end)
    .sort()
    .map((day) => ({ day, value: series[day], inPeriod: day >= start }));
  if (grain !== 'year') return days;
  const weeks: typeof days = [];
  for (let index = 0; index < days.length; index += 7) {
    const slice = days.slice(index, index + 7);
    weeks.push({ day: slice[0].day, value: slice.reduce((sum, item) => sum + item.value, 0), inPeriod: true });
  }
  return weeks;
}
