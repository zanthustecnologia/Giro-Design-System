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

/** `Date` local → `AAAA-MM-DD` (o dia que a pessoa vê no calendário). */
export const localDay = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** `AAAA-MM-DD` → `Date` local, à meia-noite, para o calendário. */
export const dateOfDay = (day: string) => {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date);
};

/** O período que contém o dia: a semana ISO, o mês ou o ano. */
export const periodOfDay = (day: string, grain: Grain) =>
  grain === 'week' ? weekOfDay(day) : grain === 'month' ? day.slice(0, 7) : day.slice(0, 4);

/** Um intervalo de dias, `AAAA-MM-DD`, com os dois extremos. */
export type DayRange = [string, string];

/** Os atalhos de período; o valor é o que vai para a URL. */
export const PRESETS = ['30d', '3m', 'ano'] as const;
export type Preset = (typeof PRESETS)[number];
export const PRESET_LABEL: Record<Preset, string> = { '30d': 'Últimos 30 dias', '3m': 'Últimos 3 meses', ano: 'Este ano' };
export const isPreset = (value: string): value is Preset => (PRESETS as readonly string[]).includes(value);

/**
 * O intervalo de um período: um atalho (`30d`), que termina hoje, ou dois dias
 * escolhidos (`2026-11-16_2026-12-11`). Qualquer outra coisa vale como `fallback`.
 */
export function resolvePeriod(value: string, fallback: Preset, today = new Date()): DayRange {
  const last = localDay(today);
  const preset = isPreset(value) ? value : /^\d{4}-\d{2}-\d{2}_\d{4}-\d{2}-\d{2}$/.test(value) ? null : fallback;
  if (!preset) {
    const [start, end] = value.split('_');
    return start <= end ? [start, end] : [end, start];
  }
  if (preset === 'ano') return [`${today.getFullYear()}-01-01`, last];
  const first = new Date(today);
  if (preset === '30d') first.setDate(first.getDate() - 29);
  else {
    first.setMonth(first.getMonth() - 3);
    first.setDate(first.getDate() + 1);
  }
  return [localDay(first), last];
}

/** O último retrato até o fim do dia `day`, ou `undefined` se não há nenhum até lá. */
export function snapshotAt(snapshots: Snapshot[], day: string) {
  return [...snapshots].filter((snapshot) => snapshot.date <= day).sort((a, b) => b.collectedAt.localeCompare(a.collectedAt))[0];
}

/** Os períodos (semana, mês ou ano) que tocam o intervalo, do mais novo para o mais velho. */
export function periodsIn(snapshots: Snapshot[], grain: Grain, [start, end]: DayRange) {
  return lastPerPeriod(snapshots, grain).filter((period) => {
    const [first, last] = periodRange(period.key, grain);
    return last >= start && first <= end;
  });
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
  const todayKey = periodOfDay(localDay(today), grain);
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

/** `2026-W50` → `7 a 13 dez 2026`; `2026-12` → `dez 2026`; `2026` → `2026`. */
export function formatPeriod(key: string, grain: Grain) {
  if (grain === 'year') return key;
  if (grain === 'month') {
    const [year, month] = key.split('-');
    return `${MONTHS[Number(month) - 1]} ${year}`;
  }
  return formatRange(periodRange(key, grain));
}

/** `[2026-11-16, 2026-12-11]` → `16 nov a 11 dez 2026`; o mesmo dia → `11 dez 2026`. */
export function formatRange([first, last]: DayRange) {
  if (first === last) return formatDate(first);
  const [start, end] = [utc(first), utc(last)];
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const startText =
    sameYear && start.getUTCMonth() === end.getUTCMonth()
      ? `${start.getUTCDate()}`
      : `${start.getUTCDate()} ${MONTHS[start.getUTCMonth()]}${sameYear ? '' : ` ${start.getUTCFullYear()}`}`;
  return `${startText} a ${formatDate(last)}`;
}

/**
 * A variação contra o começo do período, como no "Número em destaque" de Visualização de dados:
 * "Sem mudança desde 16 nov", "2 a mais desde 16 nov". A seta vem do sinal da diferença.
 */
export function changeLabel(diff: number, since: string) {
  const day = formatDate(since).replace(/ \d{4}$/, '');
  if (diff === 0) return `Sem mudança desde ${day}`;
  return `${Math.abs(diff)} a ${diff > 0 ? 'mais' : 'menos'} desde ${day}`;
}

/**
 * A série de downloads de um pacote no período, para o gráfico pequeno: dia a dia; acima de três
 * meses, somada semana a semana, para não virar uma faixa de traços.
 */
export function sparkOf(snapshot: Snapshot, pkg: string, [start, end]: DayRange) {
  const series = snapshot.downloads[pkg] ?? {};
  const days = Object.keys(series)
    .filter((day) => day >= start && day <= end)
    .sort()
    .map((day) => ({ day, value: series[day] }));
  if (days.length <= 92) return days;
  const weeks: typeof days = [];
  for (let index = 0; index < days.length; index += 7) {
    const slice = days.slice(index, index + 7);
    weeks.push({ day: slice[0].day, value: slice.reduce((sum, item) => sum + item.value, 0) });
  }
  return weeks;
}
