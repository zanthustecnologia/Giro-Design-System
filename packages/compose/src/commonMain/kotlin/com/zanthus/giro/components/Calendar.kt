package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.LayoutDirection
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.date.GiroDateRange
import com.zanthus.giro.date.Month
import com.zanthus.giro.date.asMonth
import com.zanthus.giro.date.plusDays
import com.zanthus.giro.date.plusMonths
import com.zanthus.giro.date.weekday
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_choose_year
import com.zanthus.giro.resources.giro_date_long
import com.zanthus.giro.resources.giro_months
import com.zanthus.giro.resources.giro_months_short
import com.zanthus.giro.resources.giro_next_month
import com.zanthus.giro.resources.giro_next_years
import com.zanthus.giro.resources.giro_previous_month
import com.zanthus.giro.resources.giro_previous_years
import com.zanthus.giro.resources.giro_today
import com.zanthus.giro.resources.giro_weekdays
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCalendarSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringArrayResource
import org.jetbrains.compose.resources.stringResource

private enum class CalendarView { Days, Months, Years }

/** O calendário de um mês, com a troca de mês e de ano no alto. */
@Composable
internal fun Calendar(selected: GiroDateRange?, onSelect: (GiroDate) -> Unit, limits: ClosedRange<GiroDate>, today: GiroDate = remember { GiroDate.today() }) {
    // O dia que as setas movem, sempre num mês à vista. Só ele recebe o Tab.
    var current by remember { mutableStateOf((selected?.start ?: today).coerceIn(limits)) }
    var view by remember { mutableStateOf(CalendarView.Days) }
    var years by remember { mutableIntStateOf(0) }
    val month = current.asMonth
    val first = limits.start.asMonth
    val last = limits.endInclusive.asMonth
    val show = { months: Int -> current = current.plusMonths(months).coerceIn(limits) }

    Column(Modifier.fillMaxWidth(), Arrangement.spacedBy(GiroCalendarSpec.gapSm)) {
        when (view) {
            CalendarView.Days -> {
                Header(
                    month = month,
                    isOpen = false,
                    onYearClick = {
                        years = (month.year - YEARS / 2).coerceAtLeast(first.year)
                        view = CalendarView.Years
                    },
                    previous = Step(stringResource(Res.string.giro_previous_month), month > first) { show(-1) },
                    next = Step(stringResource(Res.string.giro_next_month), month < last) { show(1) },
                )
                Days(month, current, { current = it.coerceIn(limits) }, selected, onSelect, limits, today)
            }
            CalendarView.Months -> {
                Header(month, isOpen = true, onYearClick = { view = CalendarView.Days })
                val names = stringArrayResource(Res.array.giro_months_short)
                Options(
                    options = (1..MONTHS).toList(),
                    current = month.month,
                    text = { names.getOrElse(it - 1) { "" } },
                    isEnabled = { Month(month.year, it) in first..last },
                ) {
                    show(it - month.month)
                    view = CalendarView.Days
                }
            }
            CalendarView.Years -> {
                Header(
                    month = month,
                    isOpen = true,
                    onYearClick = { view = CalendarView.Days },
                    previous = Step(stringResource(Res.string.giro_previous_years), years > first.year) { years = (years - YEARS).coerceAtLeast(first.year) },
                    next = Step(stringResource(Res.string.giro_next_years), years + YEARS <= last.year) { years += YEARS },
                )
                Options(
                    options = (years..minOf(years + YEARS - 1, last.year)).toList(),
                    current = month.year,
                    text = Int::toString,
                    isEnabled = { true },
                ) {
                    show((it - month.year) * MONTHS)
                    view = CalendarView.Months
                }
            }
        }
    }
}

/** Uma seta do alto do calendário. */
private class Step(val name: String, val enabled: Boolean, val onClick: () -> Unit)

@Composable
private fun Header(month: Month, isOpen: Boolean, onYearClick: () -> Unit, previous: Step? = null, next: Step? = null) {
    val spec = GiroCalendarSpec(GiroTheme.colors)
    val style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroCalendarSpec.captionFontSize, fontWeight = GiroCalendarSpec.fontWeight)
    val interaction = remember { MutableInteractionSource() }
    val shape = RoundedCornerShape(GiroTokens.radiusXs)
    val chooseYear = stringResource(Res.string.giro_choose_year)

    // Com a letra grande do sistema, o ano e as setas passam para a linha de baixo.
    FlowRow(Modifier.fillMaxWidth(), itemVerticalAlignment = Alignment.CenterVertically) {
        Text(
            text = stringArrayResource(Res.array.giro_months).getOrElse(month.month - 1) { "" }.replaceFirstChar(Char::uppercase),
            modifier = Modifier.padding(end = GiroCalendarSpec.gapXs).semantics { liveRegion = LiveRegionMode.Polite },
            color = spec.color,
            style = style,
        )
        Row(
            modifier = Modifier
                .outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthDefault, shape)
                .clip(shape)
                .background(interaction.pick(true, Color.Transparent, spec.hoverBackground, spec.hoverBackground, Color.Transparent))
                .leavesKeyboardOnTouch()
                .clickable(interaction, indication = null, onClickLabel = chooseYear, role = Role.Button, onClick = onYearClick)
                .heightIn(min = GiroTokens.sizeComponentSm)
                .padding(horizontal = GiroCalendarSpec.gapXs),
            horizontalArrangement = Arrangement.spacedBy(GiroCalendarSpec.gapXs),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(month.year.toString(), color = spec.color, style = style)
            Icon(GiroIcons.ChevronDown16Regular, null, Modifier.size(GiroCalendarSpec.navSize).rotate(if (isOpen) HALF_TURN else 0f), spec.color)
        }
        Row(Modifier.weight(1f), Arrangement.End) {
            previous?.let { SmallIconButton(GiroIcons.ChevronLeft16Regular, it.name, it.onClick, it.enabled) }
            next?.let { SmallIconButton(GiroIcons.ChevronRight16Regular, it.name, it.onClick, it.enabled) }
        }
    }
}

@Composable
private fun Days(
    month: Month,
    current: GiroDate,
    onMove: (GiroDate) -> Unit,
    selected: GiroDateRange?,
    onSelect: (GiroDate) -> Unit,
    limits: ClosedRange<GiroDate>,
    today: GiroDate,
) {
    val spec = GiroCalendarSpec(GiroTheme.colors)
    val inputMode = LocalInputModeManager.current
    val isLtr = LocalLayoutDirection.current == LayoutDirection.Ltr
    val focus = remember { FocusRequester() }
    // Ao abrir, ao voltar dos anos e a cada dia novo, o foco vai para ele.
    var moves by remember { mutableIntStateOf(0) }
    LaunchedEffect(moves) { focus.requestFocus() }
    val move = { date: GiroDate ->
        onMove(date)
        moves++
    }

    Column(
        Modifier.selectableGroup().onKeyEvent { event ->
            val next = when (event.key) {
                Key.DirectionLeft -> current.plusDays(if (isLtr) -1 else 1)
                Key.DirectionRight -> current.plusDays(if (isLtr) 1 else -1)
                Key.DirectionUp -> current.plusDays(-WEEK)
                Key.DirectionDown -> current.plusDays(WEEK)
                Key.PageUp -> current.plusMonths(-1)
                Key.PageDown -> current.plusMonths(1)
                Key.MoveHome -> current.plusDays(-current.weekday)
                Key.MoveEnd -> current.plusDays(WEEK - 1 - current.weekday)
                else -> return@onKeyEvent false
            }
            if (event.type == KeyEventType.KeyDown) {
                inputMode.requestInputMode(InputMode.Keyboard)
                move(next)
            }
            true
        },
    ) {
        Row(Modifier.clearAndSetSemantics {}) {
            // Uma letra só, como no Material: com a letra grande do sistema, a abreviação não caberia.
            stringArrayResource(Res.array.giro_weekdays).forEach {
                Text(
                    text = it,
                    modifier = Modifier.weight(1f).padding(vertical = GiroCalendarSpec.gapSm),
                    color = GiroTheme.colors.textSecondary,
                    textAlign = TextAlign.Center,
                    maxLines = 1,
                    style = GiroTheme.typography.labelSmall.copy(fontSize = GiroCalendarSpec.weekdayFontSize, fontWeight = GiroCalendarSpec.weekdayFontWeight),
                )
            }
        }
        // Sempre seis semanas, para a caixa não mudar de altura de um mês para o outro.
        repeat(WEEKS) { week ->
            Row(Modifier.heightIn(min = GiroCalendarSpec.daySize), verticalAlignment = Alignment.CenterVertically) {
                repeat(WEEK) { weekday ->
                    val day = week * WEEK + weekday - month.firstWeekday + 1
                    Box(Modifier.weight(1f), Alignment.Center) {
                        if (day in 1..month.length) {
                            val date = month.date(day)
                            Day(
                                date = date,
                                range = selected,
                                onClick = {
                                    move(date)
                                    onSelect(date)
                                },
                                enabled = date in limits,
                                isToday = date == today,
                                spec = spec,
                                modifier = Modifier.focusProperties { canFocus = date == current }.then(if (date == current) Modifier.focusRequester(focus) else Modifier),
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun Day(date: GiroDate, range: GiroDateRange?, onClick: () -> Unit, enabled: Boolean, isToday: Boolean, spec: GiroCalendarSpec, modifier: Modifier) {
    val interaction = remember { MutableInteractionSource() }
    val isSelected = range != null && date in range
    val shape = RoundedCornerShape(GiroCalendarSpec.dayRadius)
    val monthName = stringArrayResource(Res.array.giro_months).getOrElse(date.month - 1) { "" }
    val name = stringResource(Res.string.giro_date_long, date.day, monthName, date.year)
    val todayText = stringResource(Res.string.giro_today)
    val background = if (isSelected) spec.selectedBackground else interaction.pick(enabled, Color.Transparent, spec.hoverBackground, spec.hoverBackground, Color.Transparent)

    Box(
        Modifier.fillMaxWidth().drawBehind {
            // A faixa que liga os dias do período: metade da altura, e só até o meio nas pontas.
            if (range == null || !isSelected || range.start == range.end) return@drawBehind
            val isLtr = layoutDirection == LayoutDirection.Ltr
            val left = if (date == (if (isLtr) range.start else range.end)) size.width / 2 else 0f
            val right = if (date == (if (isLtr) range.end else range.start)) size.width / 2 else size.width
            drawRect(spec.rangeBackground, Offset(left, size.height / 2 / 2), Size(right - left, size.height / 2))
        },
        Alignment.Center,
    ) {
        Box(
            modifier = modifier
                .size(GiroCalendarSpec.daySize)
                .outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthDefault, shape)
                .clip(shape)
                .background(background)
                .then(if (isToday && !isSelected) Modifier.border(GiroCalendarSpec.dayBorderWidth, spec.selectedBorder, shape) else Modifier)
                .leavesKeyboardOnTouch()
                .selectable(isSelected, interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onClick)
                .semantics {
                    contentDescription = name
                    if (isToday) stateDescription = todayText
                },
            contentAlignment = Alignment.Center,
        ) {
            Text(
                text = date.day.toString(),
                modifier = Modifier.clearAndSetSemantics {},
                color = when {
                    !enabled -> GiroTheme.colors.textDisabled
                    isSelected -> spec.selectedColor
                    isToday -> spec.todayColor
                    else -> spec.color
                },
                maxLines = 1,
                softWrap = false,
                style = GiroTheme.typography.labelSmall.copy(fontSize = GiroCalendarSpec.dayFontSize, fontWeight = GiroCalendarSpec.fontWeight),
            )
        }
    }
}

/** A grade de meses ou de anos. */
@Composable
private fun Options(options: List<Int>, current: Int, text: (Int) -> String, isEnabled: (Int) -> Boolean, onClick: (Int) -> Unit) {
    val spec = GiroCalendarSpec(GiroTheme.colors)
    val arrows = rememberArrowKeys(options.size, vertical = true, columns = COLUMNS, canFocus = { isEnabled(options[it]) })
    val focus = remember { FocusRequester() }
    LaunchedEffect(options) { if (current in options) focus.requestFocus() }

    Column(Modifier.selectableGroup(), Arrangement.spacedBy(GiroCalendarSpec.gapSm)) {
        options.withIndex().chunked(COLUMNS).forEach { line ->
            Row(horizontalArrangement = Arrangement.spacedBy(GiroCalendarSpec.gapSm)) {
                line.forEach { (index, option) ->
                    val interaction = remember { MutableInteractionSource() }
                    val isSelected = option == current
                    val enabled = isEnabled(option)
                    val shape = RoundedCornerShape(GiroCalendarSpec.cellRadius)
                    val background = if (isSelected) spec.selectedBackground else interaction.pick(enabled, Color.Transparent, spec.hoverBackground, spec.hoverBackground, Color.Transparent)
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .then(if (isSelected) Modifier.focusRequester(focus) else Modifier)
                            .then(arrows.item(index))
                            .outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthDefault, shape)
                            .clip(shape)
                            .background(background)
                            .leavesKeyboardOnTouch()
                            .selectable(isSelected, interaction, indication = null, enabled = enabled, role = Role.Button) { onClick(option) }
                            .heightIn(min = GiroCalendarSpec.daySize),
                        contentAlignment = Alignment.Center,
                    ) {
                        Text(
                            text = text(option),
                            color = if (!enabled) GiroTheme.colors.textDisabled else if (isSelected) spec.selectedColor else spec.color,
                            maxLines = 1,
                            style = GiroTheme.typography.labelMedium.copy(fontSize = GiroCalendarSpec.cellFontSize, fontWeight = GiroCalendarSpec.fontWeight),
                        )
                    }
                }
                repeat(COLUMNS - line.size) { Box(Modifier.weight(1f)) }
            }
        }
    }
}

/** Um botão pequeno só com ícone: as setas do calendário e da paginação. */
@Composable
internal fun SmallIconButton(icon: ImageVector, name: String, onClick: () -> Unit, enabled: Boolean) {
    val hover = GiroTheme.colors.surfaceSunken
    val interaction = remember { MutableInteractionSource() }
    val shape = RoundedCornerShape(GiroTokens.radiusXs)

    Box(
        modifier = Modifier
            .size(GiroTokens.sizeComponentSm)
            .outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthDefault, shape)
            .clip(shape)
            .background(interaction.pick(enabled, Color.Transparent, hover, hover, Color.Transparent))
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Icon(icon, name, Modifier.size(GiroTokens.sizeIconSm), if (enabled) GiroTheme.colors.textPrimary else GiroTheme.colors.iconDisabled)
    }
}

private const val WEEK = 7
private const val WEEKS = 6
private const val MONTHS = 12
private const val YEARS = 20
private const val COLUMNS = 4
private const val HALF_TURN = 180f
