import {
  ArrowDown16Regular,
  ArrowUp16Regular,
  Calendar16Regular,
  CheckmarkCircle16Regular,
  ChevronDown16Regular,
  ChevronRight16Regular,
  Info16Regular,
  Open16Regular,
  Warning16Regular,
} from '@fluentui/react-icons';
import { Button, Calendar, Drawer, Filter, Popover, Select, ToggleButton, type DateRange } from '@giro-ds/react';
import { useEffect, useMemo, useState, type ReactNode } from 'react';

import {
  GRAIN_LABEL,
  LAG_LABEL,
  PACKAGES,
  changeLabel,
  dateOfDay,
  downloadsIn,
  formatDate,
  formatPeriod,
  formatRange,
  isPreset,
  lagOf,
  localDay,
  otherUiOf,
  packagesOf,
  periodOfDay,
  periodRange,
  periodsIn,
  PRESET_LABEL,
  PRESETS,
  resolvePeriod,
  snapshotAt,
  projectLag,
  usedVersion,
  sparkOf,
  usesOf,
  type DayRange,
  type Grain,
  type Lag,
  type ProjectUse,
  type Snapshot,
} from './metrics';

/*
 * Painel das métricas do Giro. Responde primeiro, explica depois:
 * 1. os quatro números no fim do período, com a variação desde o começo dele, e o que pede ação;
 * 2. versões, componentes e downloads, em cards;
 * 3. os projetos numa tabela ordenável, com o detalhe de cada um num painel lateral;
 * 4. a evolução no período, por semana, mês ou ano, em gráficos pequenos ou em tabela; a saúde do
 *    Giro; e como medimos, recolhido.
 *
 * Regras do próprio Hub: até três filtros à vista e o resto num Filter combinado (Tabelas e filtros);
 * uma cor com sentido, a marca no que importa e o resto em cinza, alerta só no que é ruim, com
 * ícone e texto, uma escala por gráfico e os dados também em tabela (Visualização de dados).
 */

interface Health {
  reactComponents: string[];
  /** Componentes que o pacote usa por dentro de outro: Calendar → DatePicker. */
  usedInside: Record<string, string[]>;
  reactCount: number;
  flutterCount: number;
  bothCount: number;
  withTokens: number;
  releases: { pkg: string; version: string; date: string | null; count: number }[];
}

interface Props {
  snapshots: Snapshot[];
  health: Health;
}

interface Filters {
  /** Um ponto por semana, mês ou ano na evolução. */
  grain: Grain;
  /**
   * Um atalho (`30d`, `3m`, `ano`) ou dois dias escolhidos (`2026-11-16_2026-12-11`). Não vai
   * para a URL: a página abre sempre nos últimos 30 dias, até hoje.
   */
  period: string;
  pkg: string;
  component: string;
}

/** Os filtros do painel lateral (o Filter combinado): editados num rascunho e aplicados juntos. */
type PanelFilters = Pick<Filters, 'pkg' | 'component'>;

type SortKey = 'name' | 'lag' | 'components' | 'activity';

const ALL = 'todos';
/** Do pior para o melhor, para ordenar e para o "pede atenção". */
const LAG_WEIGHT: Record<Lag, number> = { major: 4, minor: 3, patch: 2, unknown: 1, current: 0 };
const GRAINS: Grain[] = ['week', 'month', 'year'];
const DEFAULTS: Filters = {
  grain: 'week',
  period: '30d',
  pkg: ALL,
  component: ALL,
};
const TOP_COMPONENTS = 10;

const panelOf = ({ pkg, component }: Filters): PanelFilters => ({ pkg, component });

/**
 * Os filtros vão para a URL (`?agrupar=mes&pacote=@giro-ds/react`): o link filtrado pode ser
 * compartilhado. O período não: a página abre sempre nos últimos 30 dias.
 */
const PARAMS: Record<Exclude<keyof Filters, 'period'>, string> = {
  grain: 'agrupar',
  pkg: 'pacote',
  component: 'componente',
};
const GRAIN_PARAM: Record<Grain, string> = { week: 'semana', month: 'mes', year: 'ano' };

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
const shortPkg = (pkg: string) => pkg.replace('@giro-ds/', '');
const first = (value: string | string[]) => (Array.isArray(value) ? value[0] : value) || ALL;
const number = (value: number) => value.toLocaleString('pt-BR');
const catalogCount = (project: ProjectUse, catalog: Set<string>) =>
  Object.keys(project.components).filter((name) => catalog.has(name)).length;

/**
 * O projeto entra na conta: usa o pacote e o componente escolhidos. Os filtros só recortam a
 * pergunta "quantos projetos usam o Giro"; quem precisa de ação fica em "Pede atenção".
 */
function matches(project: ProjectUse, filters: Filters) {
  const pkg = filters.pkg === ALL ? undefined : filters.pkg;
  if (pkg && !packagesOf(project).includes(pkg)) return false;
  if (filters.component !== ALL && !project.components[filters.component]) return false;
  return true;
}

/** Os números do topo, para um retrato e os filtros. */
function summarize(snapshot: Snapshot, filters: Filters, catalog: Set<string>) {
  const projects = snapshot.projects.filter((project) => matches(project, filters));
  const pkg = filters.pkg === ALL ? undefined : filters.pkg;
  const used = new Set(projects.flatMap((project) => Object.keys(project.components)).filter((name) => catalog.has(name)));
  return {
    projects,
    current: projects.filter((project) => projectLag(project, snapshot.latest, pkg) === 'current').length,
    components: used.size,
    otherUi: projects.filter((project) => otherUiOf(project).length > 0).length,
  };
}

interface Change {
  diff: number;
  text: string;
}

/** A variação desde o começo do período; sem retrato para comparar, nada (a nota abaixo dos números explica). */
const delta = (now: number, before: number | undefined, since: string): Change | undefined =>
  before === undefined ? undefined : { diff: now - before, text: changeLabel(now - before, since) };

interface Attention {
  key: string;
  tone: 'alert' | 'neutral';
  title: ReactNode;
  text: ReactNode;
  project: ProjectUse;
}

/** O que pede ação: major atrás e outra biblioteca de UI primeiro; depois menor atrás e sem versão. */
function attentionOf(projects: ProjectUse[], latest: Record<string, string>, shownPackages: string[]): Attention[] {
  const items: (Attention & { weight: number })[] = [];
  for (const project of projects) {
    for (const pkg of shownPackages) {
      usesOf(project, pkg).forEach((use, position) => {
        const version = usedVersion(use);
        const lag = lagOf(version, latest[pkg]);
        if (lag === 'major' || lag === 'minor' || lag === 'unknown') {
          items.push({
            key: `${project.path}-${pkg}-${position}`,
            tone: lag === 'major' ? 'alert' : 'neutral',
            weight: LAG_WEIGHT[lag] * 10,
            project,
            title: (
              <>
                {project.name}: {shortPkg(pkg)} {lag === 'unknown' ? 'sem versão' : LAG_LABEL[lag].toLowerCase()}
              </>
            ),
            text:
              lag === 'unknown' ? (
                <>
                  Sem lockfile e sem versão no <code>package.json</code> ({use.range || 'vazio'}).
                </>
              ) : (
                <>
                  Usa a {version}; a última é a {latest[pkg]}.
                </>
              ),
          });
        }
      });
    }
    const other = otherUiOf(project);
    if (other.length) {
      items.push({
        key: `${project.path}-other`,
        tone: 'alert',
        weight: 35,
        project,
        title: <>{project.name}: outra biblioteca de UI</>,
        text: <>Usa também {other.join(', ')}.</>,
      });
    }
  }
  return items.sort((a, b) => b.weight - a.weight).map(({ weight: _weight, ...item }) => item);
}

export default function MetricsDashboard({ snapshots, health }: Props) {
  const catalog = useMemo(() => new Set(health.reactComponents), [health.reactComponents]);
  /** O retrato mais novo: a série de downloads dele cobre o último ano inteiro. */
  const newest = useMemo(
    () => [...snapshots].sort((a, b) => b.collectedAt.localeCompare(a.collectedAt))[0],
    [snapshots],
  );
  const [filters, setFilters] = useState<Filters>(DEFAULTS);
  const [draft, setDraft] = useState<PanelFilters>(panelOf(DEFAULTS));
  const [sort, setSort] = useState<{ key: SortKey; descending: boolean }>({ key: 'lag', descending: true });
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [allComponents, setAllComponents] = useState(false);
  const [trendView, setTrendView] = useState<'chart' | 'table'>('chart');

  // Filtros vindos da URL, ao abrir.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const grain = GRAINS.find((item) => GRAIN_PARAM[item] === params.get(PARAMS.grain));
    setFilters({
      grain: grain ?? DEFAULTS.grain,
      period: DEFAULTS.period,
      pkg: params.get(PARAMS.pkg) ?? ALL,
      component: params.get(PARAMS.component) ?? ALL,
    });
  }, []);

  // E de volta para a URL, a cada mudança. O rascunho do painel acompanha o que está aplicado.
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('periodo'); // de links antigos
    (Object.keys(PARAMS) as (keyof typeof PARAMS)[]).forEach((key) => {
      const value = filters[key];
      if (value === DEFAULTS[key]) url.searchParams.delete(PARAMS[key]);
      else if (key === 'grain') url.searchParams.set(PARAMS[key], GRAIN_PARAM[value as Grain]);
      else url.searchParams.set(PARAMS[key], value === true ? '1' : String(value));
    });
    window.history.replaceState(null, '', url);
    setDraft(panelOf(filters));
  }, [filters]);

  if (!newest) {
    return (
      <div className="mdash">
        <Header />
        <HealthSection health={health} />
        <HowSection />
      </div>
    );
  }

  /** O retrato mais velho: a base da variação quando o período começa antes da coleta. */
  const oldest = [...snapshots].sort((a, b) => a.collectedAt.localeCompare(b.collectedAt))[0];
  /** O calendário começa no que houver de mais antigo: o primeiro retrato ou o primeiro dia de downloads. */
  const firstDay = [periodRange(oldest.week, 'week')[0], ...Object.values(newest.downloads).map((series) => Object.keys(series).sort()[0])]
    .filter(Boolean)
    .sort()[0];
  const range = resolvePeriod(filters.period, '30d');
  const [from, to] = range;
  /** Os números do topo: o último retrato até o fim do período. */
  const snapshot = snapshotAt(snapshots, to) ?? oldest;
  /** A comparação: o retrato do começo do período ou, se o período começa antes da coleta, o primeiro. */
  const baseline = snapshotAt(snapshots, from) ?? oldest;
  const since = snapshotAt(snapshots, from) ? from : oldest.date;
  const compared = baseline.collectedAt !== snapshot.collectedAt;

  const summary = summarize(snapshot, filters, catalog);
  const before = compared ? summarize(baseline, filters, catalog) : undefined;
  const periods = periodsIn(snapshots, filters.grain, range);
  const currentKey = periodOfDay(to, filters.grain);
  const { projects } = summary;
  const pkg = filters.pkg === ALL ? undefined : filters.pkg;
  const shownPackages = PACKAGES.filter((name) => !pkg || name === pkg);

  const componentNames = [...new Set(snapshot.projects.flatMap((project) => Object.keys(project.components)))]
    .filter((name) => catalog.has(name))
    .sort();
  const usage = componentNames
    .map((name) => {
      const using = projects.filter((project) => project.components[name]);
      return { name, projects: using.length, files: using.reduce((total, project) => total + project.components[name], 0) };
    })
    .filter((item) => item.projects > 0)
    .sort((a, b) => b.projects - a.projects || b.files - a.files || a.name.localeCompare(b.name));
  const unused = health.reactComponents.filter((name) => !usage.some((item) => item.name === name));
  const maxProjects = Math.max(1, ...usage.map((item) => item.projects));
  const shownUsage = allComponents ? usage : usage.slice(0, TOP_COMPONENTS);

  const applied = [filters.pkg !== ALL, filters.component !== ALL].filter(Boolean).length;

  const attention = attentionOf(projects, snapshot.latest, shownPackages);

  const sorted = [...projects].sort((a, b) => {
    const direction = sort.descending ? -1 : 1;
    const value = (project: ProjectUse): string | number => {
      if (sort.key === 'name') return project.name.toLowerCase();
      if (sort.key === 'lag') return LAG_WEIGHT[projectLag(project, snapshot.latest, pkg)];
      if (sort.key === 'components') return catalogCount(project, catalog);
      return project.lastActivityAt;
    };
    const [left, right] = [value(a), value(b)];
    if (left === right) return a.name.localeCompare(b.name);
    return left > right ? direction : -direction;
  });
  const toggleSort = (key: SortKey) =>
    setSort((current) => ({ key, descending: current.key === key ? !current.descending : key !== 'name' }));

  /** Downloads dos pacotes mostrados num intervalo, somados; o intervalo fica dentro do período escolhido. */
  const rangeDownloads = ([first, last]: DayRange) => {
    const clipped: DayRange = [first < from ? from : first, last > to ? to : last];
    const cut = clipped[0] !== first || clipped[1] !== last;
    const results = shownPackages.map((name) => downloadsIn(newest, name, clipped));
    const known = results.filter((item): item is NonNullable<typeof item> => item !== null);
    if (known.length === 0) return null;
    return { total: known.reduce((sum, item) => sum + item.total, 0), partial: cut || known.some((item) => item.partial) };
  };
  const downloadsText = (downloads: { total: number; partial: boolean } | null) =>
    downloads ? `${number(downloads.total)}${downloads.partial ? '*' : ''}` : '—';

  const trendRows = [...periods].reverse().map((item) => {
    const row = summarize(item.snapshot, filters, catalog);
    return {
      key: item.key,
      carried: item.carried,
      label: formatPeriod(item.key, filters.grain),
      projects: row.projects.length,
      current: row.current,
      components: row.components,
      otherUi: row.otherUi,
      downloads: rangeDownloads(periodRange(item.key, filters.grain)),
    };
  });

  const detail = snapshot.projects.find((project) => project.path === openProject);

  return (
    <div className="mdash">
      <Header>
        <div className="mbar" role="search" aria-label="Filtros das métricas">
          <PeriodPicker
            value={filters.period}
            range={range}
            min={firstDay}
            onChange={(period) => setFilters((current) => ({ ...current, period }))}
          />
          <Filter
            mode="combined"
            buttonText="Filtros"
            title="Filtrar as métricas"
            appliedFilterCount={applied}
            onApply={() => setFilters((current) => ({ ...current, ...draft }))}
            onClear={() => setFilters((current) => ({ ...current, ...panelOf(DEFAULTS) }))}
          >
            <div className="mpanel">
              <Select
                label="Pacote"
                variant="text"
                value={draft.pkg}
                items={[{ value: ALL, text: 'Todos os pacotes' }, ...PACKAGES.map((name) => ({ value: name, text: name }))]}
                onValueChange={(value) => setDraft((current) => ({ ...current, pkg: first(value) }))}
              />
              <Select
                label="Componente"
                variant="text"
                search
                value={draft.component}
                items={[{ value: ALL, text: 'Todos os componentes' }, ...componentNames.map((name) => ({ value: name, text: name }))]}
                onValueChange={(value) => setDraft((current) => ({ ...current, component: first(value) }))}
              />
            </div>
          </Filter>
        </div>
      </Header>

      <p className="msource">
        <span className="msource__period">{formatRange(range)}</span>
        <span>
          {snapshot.date < from
            ? `Sem retrato no período: vale o de ${formatDate(snapshot.collectedAt)}`
            : `Último retrato do período: ${formatDate(snapshot.collectedAt)}`}
        </span>
        <span>
          {plural(snapshot.projectsScanned, 'projeto varrido', 'projetos varridos')} no grupo <code>{snapshot.source.group}</code>
        </span>
        {applied > 0 && (
          <button
            type="button"
            className="msource__clear"
            onClick={() => setFilters((current) => ({ ...current, ...panelOf(DEFAULTS) }))}
          >
            {plural(applied, 'filtro aplicado', 'filtros aplicados')} · limpar
          </button>
        )}
      </p>

      <section className="mstats" aria-label="Resumo do período">
        <Stat
          label="Projetos com o Giro"
          value={projects.length}
          of={applied ? `de ${snapshot.projects.length}` : `de ${snapshot.projectsScanned} varridos`}
          change={delta(projects.length, before?.projects.length, since)}
        />
        <Stat
          label={pkg ? `Na última versão do ${shortPkg(pkg)}` : 'Na última versão'}
          value={summary.current}
          of={`de ${projects.length}`}
          change={delta(summary.current, before?.current, since)}
        />
        <Stat
          label="Componentes em uso"
          value={summary.components}
          of={`de ${health.reactCount}`}
          change={delta(summary.components, before?.components, since)}
        />
        <Stat
          label="Com outra biblioteca de UI"
          value={summary.otherUi}
          of={`de ${projects.length}`}
          change={delta(summary.otherUi, before?.otherUi, since)}
        />
      </section>
      <p className="mnote">
        <Info16Regular aria-hidden="true" />
        {before
          ? `A variação compara o fim do período com ${since === from ? 'o começo dele' : 'o primeiro retrato, já que o período começa antes da coleta'}, com os mesmos filtros. Sem cor de sucesso ou alerta: subir nem sempre é bom.`
          : 'Um retrato só até o fim do período: a variação aparece quando houver outro.'}
      </p>

      <div className="mgrid">
        <Card
          id="atencao"
          className="mgrid__wide"
          title="Pede atenção"
          caption={
            attention.length
              ? `${plural(attention.length, 'item', 'itens')}, do mais urgente para o menos`
              : 'Nada fora do lugar nos filtros'
          }
        >
          {attention.length === 0 ? (
            <p className="mok">
              <CheckmarkCircle16Regular aria-hidden="true" />
              Todos os projetos estão na última versão, ou a uma correção dela, e nenhum usa outra biblioteca de UI.
            </p>
          ) : (
            <ul className="mattention">
              {attention.map((item) => (
                <li key={item.key}>
                  <button type="button" className="mattention__item" onClick={() => setOpenProject(item.project.path)}>
                    <span className={item.tone === 'alert' ? 'mattention__icon mattention__icon--alert' : 'mattention__icon'}>
                      {item.tone === 'alert' ? <Warning16Regular aria-hidden="true" /> : <Info16Regular aria-hidden="true" />}
                    </span>
                    <span className="mattention__body">
                      <span className="mattention__title">{item.title}</span>
                      <span className="mattention__text">{item.text}</span>
                    </span>
                    <ChevronRight16Regular aria-hidden="true" className="mattention__chevron" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card id="versoes" className="mgrid__narrow mgrid__stretch" title="Versões" caption="Projetos na última versão publicada de cada pacote">
          <ul className="mmeters">
            {shownPackages.map((name) => {
              const using = projects.filter((project) => usesOf(project, name).length > 0);
              const current = using.filter((project) => projectLag(project, snapshot.latest, name) === 'current').length;
              const major = using.filter((project) => projectLag(project, snapshot.latest, name) === 'major').length;
              return (
                <li className="mmeter" key={name}>
                  <span className="mmeter__head">
                    <code className="mmeter__pkg">{name}</code>
                    <span className="mmeter__latest">{snapshot.latest[name] ?? '—'}</span>
                  </span>
                  <span className="mmeter__track" aria-hidden="true">
                    {using.length > 0 && <span className="mmeter__bar" style={{ width: `${(current / using.length) * 100}%` }} />}
                  </span>
                  <span className="mmeter__text">
                    {using.length === 0 ? (
                      'Nenhum projeto com versão'
                    ) : (
                      <>
                        <span>
                          <strong>{current}</strong> de {using.length} na última
                        </span>
                        {major > 0 && (
                          <span className="mmeter__alert">
                            <Warning16Regular aria-hidden="true" />
                            {plural(major, 'major atrás', 'majors atrás')}
                          </span>
                        )}
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>

        <Card
          id="componentes"
          className="mgrid__wide mgrid__stretch"
          title="Componentes mais usados"
          caption={
            filters.component !== ALL
              ? `Projetos que importam cada componente. O ${filters.component} na cor da marca.`
              : 'Em quantos projetos cada componente do React é importado'
          }
          action={
            usage.length > TOP_COMPONENTS && (
              <Button variant="text" size="sm" onClick={() => setAllComponents((value) => !value)}>
                {allComponents ? `Só os ${TOP_COMPONENTS} primeiros` : `Ver todos (${usage.length})`}
              </Button>
            )
          }
        >
          {usage.length === 0 ? (
            <p className="mempty">Nenhum componente importado nos filtros.</p>
          ) : (
            <ul className="mbars">
              {shownUsage.map((item) => {
                const muted = filters.component !== ALL && item.name !== filters.component;
                return (
                  <li className="mbars__row" key={item.name}>
                    <span className="mbars__name">{item.name}</span>
                    <span className="mbars__track" aria-hidden="true">
                      <span
                        className={muted ? 'mbars__bar mbars__bar--muted' : 'mbars__bar'}
                        style={{ width: `${(item.projects / maxProjects) * 100}%` }}
                      />
                    </span>
                    <span className="mbars__value">{item.projects}</span>
                    <span className="mbars__files">{plural(item.files, 'arquivo', 'arquivos')}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        <div className="mgrid__narrow mstack">
          <Card
            id="sem-uso"
            title="Sem uso"
            caption={`${plural(unused.length, 'componente do React', 'componentes do React')} que nenhum projeto ${applied ? 'nos filtros ' : ''}importa`}
          >
            {unused.length === 0 ? (
              <p className="mok">
                <CheckmarkCircle16Regular aria-hidden="true" />
                Todos os componentes são usados.
              </p>
            ) : (
              <ul className="mtags">
                {unused.map((name) => {
                  const inside = (health.usedInside[name] ?? []).filter((parent) => usage.some((item) => item.name === parent));
                  return (
                    <li className="mtag" key={name}>
                      {name}
                      {inside.length > 0 && <span className="mtag__note">dentro do {inside.join(' e do ')}</span>}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card id="downloads" title="Downloads no npm" caption="Total do período; o gráfico, dia a dia (semana a semana acima de 3 meses). Com CI e npx: vale como tendência">
            <ul className="mdownloads">
              {shownPackages.map((name) => {
                const total = downloadsIn(newest, name, range);
                const days = sparkOf(newest, name, range);
                const max = Math.max(1, ...days.map((day) => day.value));
                return (
                  <li className="mdownload" key={name}>
                    <span className="mdownload__name">{shortPkg(name)}</span>
                    <span className="mdownload__spark" aria-hidden="true">
                      {days.map((day) => (
                        <span
                          key={day.day}
                          style={{ height: `${Math.max(6, (day.value / max) * 100)}%` }}
                          title={`${formatDate(day.day)}: ${day.value}`}
                        />
                      ))}
                    </span>
                    <span className="mdownload__value">{downloadsText(total)}</span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>

        <Card
          id="projetos"
          className="mgrid__full"
          title="Projetos"
          caption={projects.length ? `${plural(projects.length, 'projeto usa', 'projetos usam')} o Giro. Clique para ver o detalhe.` : 'Nenhum projeto nos filtros'}
        >
          {projects.length > 0 && (
            <div className="mscroll">
              <table className="mtable">
                <thead>
                  <tr>
                    <SortHeader label="Projeto" column="name" sort={sort} onSort={toggleSort} />
                    <SortHeader label={pkg ? `Versão do ${shortPkg(pkg)}` : 'Versões'} column="lag" sort={sort} onSort={toggleSort} />
                    <SortHeader label="Componentes" column="components" sort={sort} onSort={toggleSort} numeric />
                    <th scope="col">Outra biblioteca de UI</th>
                    <th scope="col">MCP</th>
                    <SortHeader label="Atividade" column="activity" sort={sort} onSort={toggleSort} numeric />
                    <th scope="col" className="mtable__action">
                      <span className="sr-only">Detalhe</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((project) => (
                    <tr key={project.path} className="mtable__row" onClick={() => setOpenProject(project.path)}>
                      <th scope="row">
                        <button type="button" className="mtable__open" onClick={() => setOpenProject(project.path)}>
                          {project.name}
                        </button>
                        <span className="mtable__sub">{project.path}</span>
                      </th>
                      <td>
                        <Versions project={project} packages={shownPackages} latest={snapshot.latest} />
                      </td>
                      <td className="mtable__num mtable__strong">{catalogCount(project, catalog)}</td>
                      <td>{otherUiOf(project).length ? otherUiOf(project).join(', ') : <Dash />}</td>
                      <td>{project.mcp ? 'Sim' : <Dash />}</td>
                      <td className="mtable__num">{formatDate(project.lastActivityAt)}</td>
                      <td className="mtable__action">
                        <ChevronRight16Regular aria-hidden="true" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card
          id="evolucao"
          className="mgrid__full"
          title={`Evolução por ${GRAIN_LABEL[filters.grain].toLowerCase()}`}
          caption={`O último retrato de cada ${GRAIN_LABEL[filters.grain].toLowerCase()} de ${formatRange(range)}, com os mesmos filtros`}
          action={
            <div className="mcard__actions">
              {/* O ToggleButton não acompanha um value que muda depois de montado (o da URL): a key o remonta. */}
              <ToggleButton
                key={filters.grain}
                mode="combined"
                selectionType="single"
                requireSelection
                aria-label="Um ponto por"
                items={GRAINS.map((grain) => ({ value: grain, label: GRAIN_LABEL[grain] }))}
                value={filters.grain}
                onValueChange={(value) => value && setFilters((current) => ({ ...current, grain: value as Grain }))}
              />
              <ToggleButton
              mode="combined"
              selectionType="single"
              requireSelection
              aria-label="Ver a evolução como"
              items={[
                { value: 'chart', label: 'Gráfico' },
                { value: 'table', label: 'Tabela' },
              ]}
              value={trendView}
              onValueChange={(value) => value && setTrendView(value as 'chart' | 'table')}
            />
            </div>
          }
        >
          {trendView === 'chart' ? (
            trendRows.filter((row) => !row.carried).length > 1 ? (
              <Trends rows={trendRows} />
            ) : (
              <div className="mwaiting">
                <p className="mwaiting__title">Um ponto só, por enquanto</p>
                <p className="mwaiting__text">
                  A evolução aparece quando o período tiver {filters.grain === 'week' ? 'duas semanas' : `dois ${filters.grain === 'month' ? 'meses' : 'anos'}`} com
                  retrato. Cada <code>pnpm reports generate</code> numa semana nova acrescenta um ponto; um período maior também ajuda.
                </p>
              </div>
            )
          ) : (
            <div className="mscroll">
              <table className="mtable">
                <thead>
                  <tr>
                    <th scope="col">{GRAIN_LABEL[filters.grain]}</th>
                    <th scope="col" className="mtable__num">Projetos</th>
                    <th scope="col" className="mtable__num">Na última versão</th>
                    <th scope="col" className="mtable__num">Componentes</th>
                    <th scope="col" className="mtable__num">Com outra UI</th>
                    <th scope="col" className="mtable__num">Downloads{pkg ? ` (${shortPkg(pkg)})` : ''}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...trendRows].reverse().map((row) => (
                    <tr key={row.key} aria-current={row.key === currentKey ? 'true' : undefined}>
                      <th scope="row">
                        {row.label}
                        {row.carried && <span className="mtable__note">sem retrato, repete o anterior</span>}
                      </th>
                      <td className="mtable__num">{row.projects}</td>
                      <td className="mtable__num">{row.current}</td>
                      <td className="mtable__num">{row.components}</td>
                      <td className="mtable__num">{row.otherUi}</td>
                      <td className="mtable__num">{downloadsText(row.downloads)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <HealthSection health={health} />
      <HowSection />

      <Drawer
        isOpen={Boolean(detail)}
        onClose={() => setOpenProject(null)}
        title={detail?.name ?? ''}
        customWidth="480px"
        footer={
          detail && (
            <Button variant="outlined" href={detail.url} external target="_blank" rel="noreferrer" icon={<Open16Regular />} iconPosition="right">
              Abrir no GitLab
            </Button>
          )
        }
      >
        {detail && <ProjectDetail project={detail} latest={snapshot.latest} catalog={catalog} />}
      </Drawer>
    </div>
  );
}

/** Título da página e, ao lado, os controles. */
function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="mhead">
      <div className="mhead__text">
        <h1 className="doc-title">Métricas</h1>
        <p className="mhead__lead">Onde o Giro é usado, em que versão, quais componentes e o que divide espaço com ele.</p>
      </div>
      {children}
    </header>
  );
}

/**
 * O período: um atalho ou dois dias no calendário do Giro em modo intervalo. O Filter de
 * calendário escolhe um dia só; aqui o Calendar (`mode="range"`, dois meses) vai num Popover,
 * com o mesmo botão e o mesmo rodapé (Limpar e Aplicar) do Filter. Limpar volta ao padrão.
 */
function PeriodPicker({
  value,
  range,
  min,
  onChange,
}: {
  value: string;
  range: DayRange;
  min: string;
  onChange: (period: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>();
  const choose = (period: string) => {
    onChange(period);
    setOpen(false);
  };
  const toggle = (next: boolean) => {
    if (next) setDraft({ from: dateOfDay(range[0]), to: dateOfDay(range[1]) });
    setOpen(next);
  };
  const chosen: DayRange | null = draft?.from ? [localDay(draft.from), localDay(draft.to ?? draft.from)] : null;
  const lastMonth = dateOfDay(range[1]);
  const firstShown = new Date(lastMonth.getFullYear(), lastMonth.getMonth() - 1, 1);

  return (
    <Popover
      open={open}
      onOpenChange={toggle}
      side="bottom"
      align="start"
      onOpenAutoFocus={(event) => event.preventDefault()}
      trigger={
        <Button variant="outlined" size="lg" icon={<Calendar16Regular />} iconPosition="right" aria-label={`Período: ${formatRange(range)}`}>
          {isPreset(value) ? PRESET_LABEL[value] : formatRange(range)}
        </Button>
      }
      content={
        <div className="mrange">
          <div className="mrange__body">
            <ul className="mrange__presets" aria-label="Atalhos de período">
              {PRESETS.map((preset) => (
                <li key={preset}>
                  <Button variant={value === preset ? 'outlined' : 'text'} fullWidth aria-pressed={value === preset} onClick={() => choose(preset)}>
                    {PRESET_LABEL[preset]}
                  </Button>
                </li>
              ))}
            </ul>
            <Calendar
              mode="range"
              numberOfMonths={2}
              defaultMonth={firstShown}
              selectedRange={draft ?? null}
              onRangeSelect={setDraft}
              minDate={dateOfDay(min)}
              maxDate={new Date()}
              locale="pt-br"
              aria-label="Escolher o primeiro e o último dia do período"
            />
          </div>
          <div className="mrange__footer">
            <span className="mrange__chosen" aria-live="polite">
              {chosen ? formatRange(chosen) : 'Escolha o primeiro e o último dia'}
            </span>
            <Button variant="outlined" onClick={() => choose(DEFAULTS.period)}>
              Limpar
            </Button>
            <Button disabled={!chosen} onClick={() => chosen && choose(`${chosen[0]}_${chosen[1]}`)}>
              Aplicar
            </Button>
          </div>
        </div>
      }
    />
  );
}

function Card({
  id,
  title,
  caption,
  action,
  className,
  children,
}: {
  id: string;
  title: string;
  caption?: ReactNode;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={className ? `mcard ${className}` : 'mcard'} aria-labelledby={`${id}-titulo`} id={id}>
      <header className="mcard__head">
        <div>
          <h2 className="mcard__title" id={`${id}-titulo`}>
            {title}
          </h2>
          {caption && <p className="mcard__caption">{caption}</p>}
        </div>
        {action && <div className="mcard__action">{action}</div>}
      </header>
      {children}
    </section>
  );
}

/** Número em destaque: rótulo, valor (com a base ao lado) e a variação com seta e texto. */
function Stat({ label, value, of, change }: { label: string; value: number; of?: string; change?: Change }) {
  return (
    <div className="mstat">
      <span className="mstat__label">{label}</span>
      <span className="mstat__value">
        {number(value)}
        {of && <span className="mstat__of">{of}</span>}
      </span>
      {change && (
        <span className="mstat__delta">
          {change.diff > 0 && <ArrowUp16Regular aria-hidden="true" />}
          {change.diff < 0 && <ArrowDown16Regular aria-hidden="true" />}
          {change.text}
        </span>
      )}
    </div>
  );
}

function SortHeader({
  label,
  column,
  sort,
  onSort,
  numeric,
}: {
  label: string;
  column: SortKey;
  sort: { key: SortKey; descending: boolean };
  onSort: (key: SortKey) => void;
  numeric?: boolean;
}) {
  const active = sort.key === column;
  return (
    <th
      scope="col"
      className={numeric ? 'mtable__num' : undefined}
      aria-sort={active ? (sort.descending ? 'descending' : 'ascending') : undefined}
    >
      <button type="button" className={active ? 'msort msort--active' : 'msort'} onClick={() => onSort(column)}>
        {label}
        {active && (sort.descending ? <ArrowDown16Regular aria-hidden="true" /> : <ArrowUp16Regular aria-hidden="true" />)}
      </button>
    </th>
  );
}

/** As versões de um projeto, uma por linha: o pacote, a versão e o atraso. */
function Versions({ project, packages, latest }: { project: ProjectUse; packages: string[]; latest: Record<string, string> }) {
  return (
    <ul className="mversions">
      {packages.flatMap((name) =>
        usesOf(project, name).map((use, position) => {
          const version = usedVersion(use);
          return (
            <li key={`${name}-${position}`}>
              <span className="mversions__pkg">{shortPkg(name)}</span>
              <span className="mversions__version">{version ?? use.range}</span>
              <LagTag lag={lagOf(version, latest[name])} />
            </li>
          );
        }),
      )}
    </ul>
  );
}

/** O atraso de uma versão. Major atrás é o único com cor (alerta), sempre com ícone e texto. */
function LagTag({ lag }: { lag: Lag }) {
  if (lag === 'current') return <span className="mversions__ok">{LAG_LABEL[lag]}</span>;
  return (
    <span className={lag === 'major' ? 'mtag mtag--alert' : 'mtag'}>
      {lag === 'major' && <Warning16Regular aria-hidden="true" />}
      {LAG_LABEL[lag]}
    </span>
  );
}

/** O detalhe de um projeto, no painel lateral. */
function ProjectDetail({ project, latest, catalog }: { project: ProjectUse; latest: Record<string, string>; catalog: Set<string> }) {
  const components = Object.entries(project.components)
    .filter(([name]) => catalog.has(name))
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const max = Math.max(1, ...components.map(([, files]) => files));
  const other = otherUiOf(project);
  return (
    <div className="mdetail">
      <p className="mdetail__path">{project.path}</p>
      <dl className="mdetail__facts">
        <div>
          <dt>Última atividade</dt>
          <dd>{formatDate(project.lastActivityAt)}</dd>
        </div>
        <div>
          <dt>Branch lida</dt>
          <dd>
            <code>{project.defaultBranch}</code>
          </dd>
        </div>
        <div>
          <dt>MCP do Giro</dt>
          <dd>{project.mcp ? 'Configurado' : 'Não'}</dd>
        </div>
      </dl>

      <h3 className="mdetail__title">Versões</h3>
      <Versions project={project} packages={PACKAGES} latest={latest} />

      {other.length > 0 && (
        <>
          <h3 className="mdetail__title">Outra biblioteca de UI</h3>
          <p className="mdetail__alert">
            <Warning16Regular aria-hidden="true" />
            {other.join(', ')}
          </p>
        </>
      )}

      <h3 className="mdetail__title">
        Componentes <span className="mdetail__count">{components.length}</span>
      </h3>
      {components.length === 0 ? (
        <p className="mempty">Nenhum componente do React importado.</p>
      ) : (
        <ul className="mbars mbars--compact">
          {components.map(([name, files]) => (
            <li className="mbars__row" key={name}>
              <span className="mbars__name">{name}</span>
              <span className="mbars__track" aria-hidden="true">
                <span className="mbars__bar" style={{ width: `${(files / max) * 100}%` }} />
              </span>
              <span className="mbars__value">{files}</span>
              <span className="mbars__files">{files === 1 ? 'arquivo' : 'arquivos'}</span>
            </li>
          ))}
        </ul>
      )}

      {project.manifests.length > 0 && (
        <>
          <h3 className="mdetail__title">Onde o Giro aparece</h3>
          <ul className="mdetail__files">
            {project.manifests.map((manifest) => (
              <li key={manifest.path}>
                <code>{manifest.path}</code>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

interface TrendRow {
  key: string;
  /** Período sem retrato: repete o anterior. */
  carried: boolean;
  label: string;
  projects: number;
  current: number;
  components: number;
  otherUi: number;
  downloads: { total: number; partial: boolean } | null;
}

const TRENDS: { label: string; value: (row: TrendRow) => number }[] = [
  { label: 'Projetos com o Giro', value: (row) => row.projects },
  { label: 'Na última versão', value: (row) => row.current },
  { label: 'Componentes em uso', value: (row) => row.components },
  { label: 'Downloads', value: (row) => row.downloads?.total ?? 0 },
];

/** Gráficos pequenos, um por medida, cada um com a sua escala (Visualização de dados: uma escala por gráfico). */
function Trends({ rows }: { rows: TrendRow[] }) {
  const width = 240;
  const height = 80;
  return (
    <div className="mtrends">
      {TRENDS.map(({ label, value }) => {
        const values = rows.map(value);
        const max = Math.max(1, ...values);
        const points = values.map((item, position) => ({
          x: 6 + (position * (width - 12)) / Math.max(1, values.length - 1),
          y: height - 6 - (item / max) * (height - 12),
        }));
        const last = points[points.length - 1];
        const change = values[values.length - 1] - values[values.length - 2];
        return (
          <figure className="mtrend" key={label}>
            <figcaption className="mtrend__head">
              <span className="mtrend__label">{label}</span>
              <span className="mtrend__value">{number(values[values.length - 1])}</span>
              <span className="mtrend__delta">
                {change > 0 && <ArrowUp16Regular aria-hidden="true" />}
                {change < 0 && <ArrowDown16Regular aria-hidden="true" />}
                {change === 0 ? 'igual ao anterior' : `${number(Math.abs(change))} ${change > 0 ? 'a mais' : 'a menos'}`}
              </span>
            </figcaption>
            <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${label}: ${values.join(', ')}`}>
              <line className="mtrend__grid" x1="6" x2={width - 6} y1={height - 6} y2={height - 6} />
              <polyline className="mtrend__line" points={points.map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`).join(' ')} />
              <circle className="mtrend__dot" cx={last.x} cy={last.y} r="4" />
            </svg>
            <span className="mtrend__axis">
              <span>{rows[0].label}</span>
              <span>{rows[rows.length - 1].label}</span>
            </span>
          </figure>
        );
      })}
    </div>
  );
}

function Dash() {
  return (
    <span className="mtable__dash" aria-label="nenhum">
      —
    </span>
  );
}

/** A saúde do design system, tirada do próprio monorepo no build: não depende dos retratos. */
/** Uma barra de cobertura: a parte sobre o total, com o texto embaixo. */
function Coverage({ label, part, total, note }: { label: string; part: number; total: number; note?: ReactNode }) {
  return (
    <li className="mmeter">
      <span className="mmeter__head">
        <span className="mmeter__label">{label}</span>
        <span className="mmeter__latest">{total > 0 ? `${Math.round((part / total) * 100)}%` : '—'}</span>
      </span>
      <span className="mmeter__track" aria-hidden="true">
        {total > 0 && <span className="mmeter__bar" style={{ width: `${(part / total) * 100}%` }} />}
      </span>
      <span className="mmeter__text">
        <span>
          <strong>{part}</strong> de {total} componentes do React
        </span>
        {note}
      </span>
    </li>
  );
}

function HealthSection({ health }: { health: Health }) {
  const flutterOnly = health.flutterCount - health.bothCount;
  return (
    <section className="mhealth" aria-labelledby="saude-titulo" id="saude">
      <header className="msection__head">
        <h2 className="msection__title" id="saude-titulo">
          Saúde do Giro
        </h2>
        <p className="mcard__caption">Do próprio monorepo, não dos projetos: catálogo, tokens de componente e changelog</p>
      </header>
      <div className="mgrid">
        <Card
          id="cobertura"
          className="mgrid__narrow"
          title="Cobertura do catálogo"
          caption={`Os ${health.reactCount} componentes do React, que é a referência`}
        >
          <ul className="mmeters">
            <Coverage label="Com tokens de componente" part={health.withTokens} total={health.reactCount} />
            <Coverage
              label="Também no Flutter"
              part={health.bothCount}
              total={health.reactCount}
              note={
                flutterOnly > 0 && <span className="mmeter__extra">e mais {flutterOnly} só no Flutter</span>
              }
            />
          </ul>
        </Card>

        <Card id="publicadas" className="mgrid__wide" title="Versões publicadas" caption="A última versão de cada pacote, pelo changelog">
          <div className="mscroll">
            <table className="mtable">
              <thead>
                <tr>
                  <th scope="col">Pacote</th>
                  <th scope="col" className="mtable__num">
                    Versão
                  </th>
                  <th scope="col" className="mtable__num">
                    Publicada em
                  </th>
                  <th scope="col" className="mtable__num">
                    Versões no changelog
                  </th>
                </tr>
              </thead>
              <tbody>
                {health.releases.map((release) => (
                  <tr key={release.pkg}>
                    <th scope="row">
                      <code className="mtable__code">{release.pkg}</code>
                    </th>
                    <td className="mtable__num mtable__strong">{release.version}</td>
                    <td className="mtable__num">{release.date ? formatDate(release.date) : <Dash />}</td>
                    <td className="mtable__num">{release.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}

const HOW: [string, ReactNode][] = [
  [
    'De onde vem',
    <>
      A cada <code>pnpm reports generate</code>, o script busca <code>@giro-ds</code> no código de cada projeto do grupo
      e grava um retrato na pasta das métricas. Lê a branch padrão; se ela não tem o Giro e uma branch de integração
      (<code>developer</code>, <code>develop</code>, <code>staging</code>…) é mais nova, lê essa.
    </>,
  ],
  [
    'Como conferir',
    <>
      <code>pnpm reports check</code> confere o último retrato por outro caminho: procura o Giro em todas as branches com
      commit no último ano dos projetos que ficaram de fora, e clona os que usam para recalcular os números com{' '}
      <code>git grep</code>. Avisa se algum projeto com o Giro faltou ou se algum número não bate com o código.
    </>,
  ],
  [
    'Período e evolução',
    'Cada retrato vale para a semana em que foi gerado; gerar de novo na mesma semana o substitui. Os números do topo são o último retrato até o fim do período, com a variação desde o começo dele, porque o retrato é um estado (quem usa, em que versão), não uma soma. Os downloads, sim, se somam dia a dia no período. A evolução mostra o último retrato de cada semana, mês ou ano do período; sem retrato, repete o anterior, com aviso, até o próximo generate.',
  ],
  [
    'Usa o Giro',
    <>
      Tem um pacote do Giro num <code>package.json</code> ou importa o <code>@giro-ds/react</code> no código.
    </>,
  ],
  [
    'Versões',
    <>
      A versão vem do lockfile; sem ele, da faixa do <code>package.json</code>. O MCP conta também quem só o configurou no
      editor: esses entram no total, não nas versões.
    </>,
  ],
  [
    'Componentes',
    <>
      Contam os <code>import</code> do <code>@giro-ds/react</code>, sem os tipos, pelo componente de onde cada nome vem no
      pacote: <code>useToast</code> e <code>ToastProvider</code> contam como Toast, <code>createTableColumnHelper</code> como
      Table, e um arquivo conta uma vez por componente. Os hooks não são componentes e ficam de fora. Um componente que só
      outro usa por dentro (o Calendar no DatePicker) aparece em “Sem uso” com essa nota. Um componente importado e não
      usado conta igual.
    </>,
  ],
  [
    'Outra biblioteca de UI',
    <>
      MUI, Ant Design, Chakra, Mantine, PrimeReact, Bootstrap e outras no mesmo <code>package.json</code> que o Giro.
    </>,
  ],
  ['Downloads', 'Soma dos dias do período no npm, com CI e npx: tendência, não pessoas. * Período incompleto.'],
  ['Fora da conta', 'Branches de feature, projetos de outros grupos e o Flutter, por enquanto.'],
];

function HowSection() {
  return (
    <details className="mcard mhow" id="como-medimos">
      <summary className="mhow__summary">
        <span>
          <span className="mcard__title">Como medimos</span>
          <span className="mcard__caption">O que cada número conta, e o que fica de fora</span>
        </span>
        <ChevronDown16Regular className="mhow__chevron" aria-hidden="true" />
      </summary>
      <dl className="mhow__list">
        {HOW.map(([term, text]) => (
          <div className="mhow__row" key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
