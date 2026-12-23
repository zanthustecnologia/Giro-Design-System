import {
  ChevronDown16Regular,
  ChevronLeft16Regular,
  ChevronRight16Regular,
  ChevronUp16Regular,
} from "@fluentui/react-icons";
import clsx from "clsx";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { enUS, ptBR } from "react-day-picker/locale";

import styles from "./Calendar.module.scss";
import { getCalendarFocusTarget } from "./calendarFocus";

import type { CalendarProps } from "./Calendar.types";
import type { DateRange, MonthCaptionProps } from "react-day-picker";

type ChevronOrientation = "up" | "down" | "left" | "right";

const FLUENT_CHEVRON_MAP: Record<ChevronOrientation, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  down: ChevronDown16Regular,
  up: ChevronUp16Regular,
  left: ChevronLeft16Regular,
  right: ChevronRight16Regular,
};

const CustomChevron = ({
  orientation = "left",
  className,
}: {
  className?: string;
  size?: number;
  disabled?: boolean;
  orientation?: ChevronOrientation;
}) => {
  const Icon = FLUENT_CHEVRON_MAP[orientation];
  return <span className={styles.chevron_wrapper}><Icon className={className} aria-hidden /></span>;
};

type GridView = "days" | "months" | "years";

interface GridPickerContext {
  view: GridView;
  intlLocale: string;
  onYearLabelClick: () => void;
  yearButtonRef: React.RefObject<HTMLButtonElement | null>;
}

/** Para onde mover o foco depois que a visão (dias/meses/anos) for renderizada. */
type PendingFocus = "overlay" | "days" | "caption" | { overlayIndex: number };

/** Procura, a partir de `start`, a próxima célula habilitada andando de `step` em `step`. */
const findEnabledCell = (cells: HTMLButtonElement[], start: number, step: number) => {
  for (let i = start; i >= 0 && i < cells.length; i += step) {
    if (!cells[i].disabled) return cells[i];
  }
  return undefined;
};

const GridCtx = createContext<GridPickerContext | null>(null);

const GridMonthCaption = ({ calendarMonth, displayIndex, ...divProps }: MonthCaptionProps) => {
  const ctx = useContext(GridCtx);
  const { view, intlLocale, onYearLabelClick, yearButtonRef } = ctx ?? ({} as GridPickerContext);
  const date = calendarMonth.date;
  const monthLabel = new Intl.DateTimeFormat(intlLocale, { month: "long" }).format(date);
  const yearLabel = String(date.getFullYear());

  return (
    <div {...divProps}>
      <span className={styles.caption_grid_label}>
        {monthLabel}
      </span>
      <button
        // Só o primeiro mês exibido recebe a ref: é para ele que o foco volta ao fechar a grade
        ref={displayIndex === 0 ? yearButtonRef : undefined}
        type="button"
        className={styles.caption_grid_btn}
        data-calendar-year-button=""
        aria-pressed={view === "years"}
        onClick={onYearLabelClick}
      >
        {yearLabel}
        {view !== "days" ? (
          <span className={styles.chevron_wrapper}>
                      <ChevronUp16Regular className={styles.caption_year_chevron} aria-hidden /></span>
        ) : (
          <span className={styles.chevron_wrapper}><ChevronDown16Regular className={styles.caption_year_chevron} aria-hidden /></span>
        )}
      </button>
    </div>
  );
};

const YEARS_PER_PAGE = 20;

const Calendar = ({
  mode = "single",
  selected,
  selectedRange,
  currentDate,
  defaultMonth,
  startMonth,
  endMonth,
  onDaySelect,
  onRangeSelect,
  onDateChange,
  onClear,
  minDate,
  maxDate,
  disabled,
  format: _format,
  locale = "pt-br",
  autoFocus,
  numberOfMonths,
  className,
  style,
  scale = 1,
  id,
  "aria-label": ariaLabel,
  ...rest
}: CalendarProps) => {
  const animate = true;

  const [internalSelected, setInternalSelected] = useState<Date | undefined>(
    selected ?? undefined
  );

  const [internalRange, setInternalRange] = useState<DateRange | undefined>(
    selectedRange ?? undefined
  );

  const [internalDisplayMonth, setInternalDisplayMonth] = useState<Date>(
    () => currentDate ?? defaultMonth ?? new Date()
  );

  const [gridView, setGridView] = useState<GridView>("days");
  const [yearPageStart, setYearPageStart] = useState<number>(
    () => (currentDate ?? defaultMonth ?? new Date()).getFullYear() - 9
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const dayPickerRef = useRef<HTMLDivElement>(null);
  const gridCellsRef = useRef<HTMLDivElement>(null);
  const yearButtonRef = useRef<HTMLButtonElement | null>(null);
  const pendingFocusRef = useRef<PendingFocus | null>(null);

  // Só move o foco se ele já estiver dentro do calendário, para não roubar o foco de outro lugar
  const requestFocus = (target: PendingFocus) => {
    if (wrapperRef.current?.contains(document.activeElement)) {
      pendingFocusRef.current = target;
    }
  };

  // Com a grade de mês/ano aberta (aria-modal), os dias por baixo ficam inertes:
  // fora da ordem de Tab e da árvore de acessibilidade. Precisa rodar antes do efeito de foco.
  useEffect(() => {
    dayPickerRef.current?.toggleAttribute("inert", gridView !== "days");
  }, [gridView]);

  // Aplica o foco pendente depois que a nova visão foi renderizada
  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    pendingFocusRef.current = null;

    if (target === "caption") {
      yearButtonRef.current?.focus();
      return;
    }
    if (target === "days") {
      getCalendarFocusTarget(wrapperRef.current)?.focus();
      return;
    }
    const cells = Array.from(gridCellsRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
    const cell =
      target === "overlay"
        ? (cells.find((c) => c.tabIndex === 0) ?? findEnabledCell(cells, 0, 1))
        : (findEnabledCell(cells, Math.min(target.overlayIndex, cells.length - 1), -1) ??
          findEnabledCell(cells, 0, 1));
    cell?.focus();
  });

  const resolvedSelected =
    selected !== undefined
      ? (selected ?? undefined)
      : internalSelected;

  const resolvedRange =
    selectedRange !== undefined
      ? (selectedRange ?? undefined)
      : internalRange;

  const resolvedLocale = locale === "pt-br" ? ptBR : enUS;
  const intlLocale = locale === "pt-br" ? "pt-BR" : "en-US";

  const disabledMatchers = [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
    ...(disabled ? (Array.isArray(disabled) ? disabled : [disabled]) : []),
  ];

  const handleSelect = (date: Date | undefined) => {
    setInternalSelected(date);
    if (date) {
      onDaySelect?.(date);
    } else {
      onClear?.();
    }
  };

  const handleRangeSelect = (range: DateRange | undefined, selectedDay: Date) => {
    const current = resolvedRange;

    // Desselecionar: apenas um dia marcado (to ausente ou to = from) e o usuário clicou nele
    const isSingleDaySelected =
      current?.from != null &&
      (current.to == null || current.from.getTime() === current.to.getTime());

    if (isSingleDaySelected && current?.from?.getTime() === selectedDay.getTime()) {
      setInternalRange(undefined);
      onRangeSelect?.(undefined);
      onClear?.();
      return;
    }

    // Range completo (from ≠ to): reinicia a seleção com o dia clicado
    const isComplete =
      current?.from != null &&
      current?.to != null &&
      current.from.getTime() !== current.to.getTime();

    if (isComplete) {
      const fresh: DateRange = { from: selectedDay, to: undefined };
      setInternalRange(fresh);
      onRangeSelect?.(fresh);
      return;
    }

    setInternalRange(range);
    onRangeSelect?.(range);
  };

  const handleMonthChange = (date: Date) => {
    setInternalDisplayMonth(date);
    onDateChange?.(date);
  };

  const resolvedDisplayMonth = currentDate ?? internalDisplayMonth;
  const displayedMonthIndex = resolvedDisplayMonth.getMonth();
  const displayedYear = resolvedDisplayMonth.getFullYear();

  const startYear = startMonth?.getFullYear() ?? 1900;
  const endYear = endMonth?.getFullYear() ?? 2100;

  const handleGridMonthSelect = (monthIndex: number) => {
    const newDate = new Date(displayedYear, monthIndex, 1);
    setInternalDisplayMonth(newDate);
    onDateChange?.(newDate);
    requestFocus("days");
    setGridView("days");
  };

  const handleGridYearSelect = (year: number) => {
    const newDate = new Date(year, displayedMonthIndex, 1);
    setInternalDisplayMonth(newDate);
    onDateChange?.(newDate);
    requestFocus("overlay");
    setGridView("months");
  };

  const handleYearLabelClick = () => {
    setYearPageStart(displayedYear - 9);
    const next: GridView = gridView === "years" ? "days" : "years";
    requestFocus(next === "years" ? "overlay" : "caption");
    setGridView(next);
  };

  const closeGridView = () => {
    requestFocus("caption");
    setGridView("days");
  };

  const clampedYearPageStart = Math.max(startYear, yearPageStart);
  const yearsInPage = Array.from({ length: YEARS_PER_PAGE }, (_, i) => clampedYearPageStart + i).filter(
    (y) => y <= endYear
  );

  const canGoPrevYears = clampedYearPageStart - YEARS_PER_PAGE >= startYear;
  const canGoNextYears = clampedYearPageStart + YEARS_PER_PAGE <= endYear;

  // Escape na grade de mês/ano fecha só a grade e devolve o foco ao botão do ano
  const handleOverlayKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    closeGridView();
  };

  // Setas, Home/End e (na grade de anos) PageUp/PageDown, no padrão de grid da WAI-ARIA
  const handleGridCellsKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const cells = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const current = cells.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;

    const columns =
      getComputedStyle(event.currentTarget).gridTemplateColumns.split(" ").filter(Boolean).length || 4;

    let next: HTMLButtonElement | undefined;
    switch (event.key) {
      case "ArrowLeft":
        next = findEnabledCell(cells, current - 1, -1);
        break;
      case "ArrowRight":
        next = findEnabledCell(cells, current + 1, 1);
        break;
      case "ArrowUp":
        next = findEnabledCell(cells, current - columns, -columns);
        break;
      case "ArrowDown":
        next = findEnabledCell(cells, current + columns, columns);
        break;
      case "Home":
        next = findEnabledCell(cells, 0, 1);
        break;
      case "End":
        next = findEnabledCell(cells, cells.length - 1, -1);
        break;
      case "PageUp":
      case "PageDown": {
        if (gridView !== "years") return;
        event.preventDefault();
        const forward = event.key === "PageDown";
        if (forward ? !canGoNextYears : !canGoPrevYears) return;
        pendingFocusRef.current = { overlayIndex: current };
        setYearPageStart(clampedYearPageStart + (forward ? YEARS_PER_PAGE : -YEARS_PER_PAGE));
        return;
      }
      default:
        return;
    }
    event.preventDefault();
    next?.focus();
  };

  const monthsGrid = Array.from({ length: 12 }, (_, i) => ({
    index: i,
    label: new Intl.DateTimeFormat(intlLocale, { month: "short" }).format(new Date(2000, i, 1)),
    disabled:
      (startMonth != null &&
        new Date(displayedYear, i, 1) < new Date(startMonth.getFullYear(), startMonth.getMonth(), 1)) ||
      (endMonth != null &&
        new Date(displayedYear, i, 1) > new Date(endMonth.getFullYear(), endMonth.getMonth(), 1)),
  }));

  // Roving tabindex nas grades: só a célula ativa (ou a primeira habilitada) entra na ordem de Tab
  const tabbableMonthIndex =
    monthsGrid.find((m) => m.index === displayedMonthIndex && !m.disabled)?.index ??
    monthsGrid.find((m) => !m.disabled)?.index;
  const tabbableYear = yearsInPage.includes(displayedYear) ? displayedYear : yearsInPage[0];

  const gridCtxValue: GridPickerContext = {
    view: gridView,
    intlLocale,
    onYearLabelClick: handleYearLabelClick,
    yearButtonRef,
  };

  const sharedDayPickerProps = {
    classNames: styles,
    animate,
    startMonth,
    endMonth,
    disabled: disabledMatchers.length > 0 ? disabledMatchers : undefined,
    locale: resolvedLocale,
    autoFocus,
    "aria-label": ariaLabel,
    captionLayout: "label" as const,
    numberOfMonths,
    month: resolvedDisplayMonth,
    onMonthChange: handleMonthChange,
    components: { MonthCaption: GridMonthCaption, Chevron: CustomChevron },
  };

  const containerStyle = { '--giro-scale': scale } as React.CSSProperties;

  return (
    <GridCtx.Provider value={gridCtxValue}>
      <div ref={wrapperRef} className={clsx(styles.calendar_grid_wrapper, className)} style={{ ...containerStyle, ...style }}>
        {/* O wrapper existe só para receber `inert`; a classe o tira do layout */}
        <div ref={dayPickerRef} className={styles.day_picker_inert_wrapper}>
        {mode === "range" ? (
          <DayPicker
            id={id}
            {...sharedDayPickerProps}
            {...(rest as object)}
            mode="range"
            selected={resolvedRange}
            onSelect={handleRangeSelect}
          />
        ) : (
          <DayPicker
            id={id}
            {...sharedDayPickerProps}
            {...(rest as object)}
            mode="single"
            selected={resolvedSelected}
            onSelect={handleSelect}
          />
        )}
        </div>
        {gridView !== "days" && (
          // Escape é tratado aqui por delegação: o foco está sempre em um dos botões do overlay
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <div
            className={`${styles.gridOverlay}${gridView === "years" ? ` ${styles.gridOverlayYears}` : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label={gridView === "months" ? "Selecione o mês" : "Selecione o ano"}
            data-calendar-overlay=""
            onKeyDown={handleOverlayKeyDown}
          >
            {gridView === "months" && (
              <>
                <div className={styles.gridOverlayCaption}>
                  <span className={styles.caption_grid_label}>
                    {new Intl.DateTimeFormat(intlLocale, { month: "long" }).format(resolvedDisplayMonth)}
                  </span>
                  <button
                    type="button"
                    className={styles.caption_grid_btn}
                    onClick={closeGridView}
                    aria-label="Fechar seleção de mês"
                  >
                    {displayedYear}
                    <span className={styles.chevron_wrapper}>
                      <ChevronUp16Regular
                      className={styles.caption_year_chevron}
                      aria-hidden
                      />
                    </span>
                  </button>
                </div>
                {/* Delegação das setas para os botões (roving tabindex); o container não recebe foco */}
                {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
                <div ref={gridCellsRef} className={styles.gridCells} onKeyDown={handleGridCellsKeyDown}>
                  {monthsGrid.map(({ index, label, disabled: monthDisabled }) => (
                    <button
                      key={index}
                      type="button"
                      disabled={monthDisabled}
                      tabIndex={index === tabbableMonthIndex ? 0 : -1}
                      className={`${styles.gridCell}${displayedMonthIndex === index ? ` ${styles.gridCellActive}` : ""}`}
                      onClick={() => handleGridMonthSelect(index)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
            {gridView === "years" && (
              <>
                <div className={styles.gridOverlayCaption}>
                  <span className={styles.caption_grid_label}>
                    {new Intl.DateTimeFormat(intlLocale, { month: "long" }).format(resolvedDisplayMonth)}
                  </span>
                  <button
                    type="button"
                    className={styles.caption_grid_btn}
                    onClick={closeGridView}
                    aria-label="Fechar seleção de ano"
                  >
                    {displayedYear}
                    <span className={styles.chevron_wrapper}>
                      <ChevronUp16Regular
                      className={styles.caption_year_chevron}
                      aria-hidden
                      />
                    </span>
                  </button>
                  <div className={styles.gridOverlayYearsNav}>
                    <button
                      type="button"
                      className={styles.gridNavBtn}
                      disabled={!canGoPrevYears}
                      onClick={() => setYearPageStart((s) => s - YEARS_PER_PAGE)}
                      aria-label="Anos anteriores"
                    >
                      <span className={styles.chevron_wrapper}><ChevronLeft16Regular className={styles.chevronNavBtnPrev} aria-hidden /></span>
                    </button>
                    <button
                      type="button"
                      className={styles.gridNavBtn}
                      disabled={!canGoNextYears}
                      onClick={() => setYearPageStart((s) => s + YEARS_PER_PAGE)}
                      aria-label="Próximos anos"
                    >
                      <span className={styles.chevron_wrapper}><ChevronRight16Regular className={styles.chevronNavBtnNext} aria-hidden /></span>
                    </button>
                  </div>
                </div>
                {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
                <div
                  ref={gridCellsRef}
                  className={`${styles.gridCells} ${styles.gridCellsYears}`}
                  onKeyDown={handleGridCellsKeyDown}
                >
                  {yearsInPage.map((year) => (
                    <button
                      key={year}
                      type="button"
                      tabIndex={year === tabbableYear ? 0 : -1}
                      className={`${styles.gridCell}${displayedYear === year ? ` ${styles.gridCellActive}` : ""}`}
                      onClick={() => handleGridYearSelect(year)}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </GridCtx.Provider>
  );
};

export default Calendar;
