package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.style.TextAlign
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_choose
import com.zanthus.giro.resources.giro_clear_date
import com.zanthus.giro.resources.giro_filter
import com.zanthus.giro.resources.giro_filter_apply
import com.zanthus.giro.resources.giro_filter_clear
import com.zanthus.giro.resources.giro_no_results
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroButtonSpec
import com.zanthus.giro.tokens.GiroFilterSpec
import org.jetbrains.compose.resources.stringResource

/** Um item do [GiroFilter]. O [icon] é um `Icon` sem descrição: o filtro dá o tamanho e a cor. */
public class GiroFilterItem<T>(
    public val value: T,
    public val label: String,
    public val icon: (@Composable () -> Unit)? = null,
    public val enabled: Boolean = true,
)

/**
 * Um botão que filtra por uma opção de uma lista.
 *
 * ```kotlin
 * var autoria by remember { mutableStateOf<Pessoa?>(null) }
 * GiroFilter(
 *     text = "Autoria",
 *     items = pessoas.map { GiroFilterItem(it, it.nome) },
 *     selected = autoria,
 *     onApply = { autoria = it },
 * )
 * ```
 *
 * A lista abre numa [GiroBottomSheet], e a escolha só vale no Aplicar. Com algo escolhido, o botão mostra o que é.
 * Tocar de novo na opção escolhida a desmarca. Para escolher várias, passe um conjunto em `selectedValues`.
 *
 * @param text o que se filtra. É o texto do botão enquanto nada foi escolhido.
 * @param onApply a escolha, no Aplicar, ou `null`, no Limpar, que não fecha a folha.
 * @param title o título da folha.
 * @param icon um `Icon` sem descrição, antes do texto.
 * @param enableSearch mostra a busca acima da lista.
 * @param placeholder o texto da busca vazia.
 * @param onOpenChange avisa quando a folha abre e quando fecha.
 */
@Composable
public fun <T : Any> GiroFilter(
    text: String,
    items: List<GiroFilterItem<T>>,
    selected: T?,
    onApply: (T?) -> Unit,
    modifier: Modifier = Modifier,
    title: String = text,
    icon: (@Composable () -> Unit)? = null,
    variant: GiroButtonVariant = GiroButtonVariant.Outlined,
    enabled: Boolean = true,
    enableSearch: Boolean = items.size > SEARCH_FROM,
    placeholder: String? = null,
    onOpenChange: (Boolean) -> Unit = {},
) {
    val apply = { values: Set<T> -> onApply(values.firstOrNull()) }
    ListFilter(text, items, setOfNotNull(selected), isMultiple = false, apply, modifier, title, icon, variant, enabled, enableSearch, placeholder, onOpenChange)
}

/**
 * Um botão que filtra por várias opções de uma lista.
 *
 * ```kotlin
 * var etiquetas by remember { mutableStateOf(emptySet<Etiqueta>()) }
 * GiroFilter(
 *     text = "Etiquetas",
 *     items = Etiqueta.entries.map { GiroFilterItem(it, it.nome) },
 *     selectedValues = etiquetas,
 *     onApply = { etiquetas = it },
 * )
 * ```
 *
 * Cada opção tem uma caixa. O botão mostra a primeira escolhida e, num contador, quantas mais há.
 *
 * @param text o que se filtra. É o texto do botão enquanto nada foi escolhido.
 * @param onApply as escolhidas, no Aplicar, ou nenhuma, no Limpar, que não fecha a folha.
 * @param title o título da folha.
 * @param icon um `Icon` sem descrição, antes do texto.
 * @param enableSearch mostra a busca acima da lista.
 * @param placeholder o texto da busca vazia.
 * @param onOpenChange avisa quando a folha abre e quando fecha.
 */
@Composable
public fun <T : Any> GiroFilter(
    text: String,
    items: List<GiroFilterItem<T>>,
    selectedValues: Set<T>,
    onApply: (Set<T>) -> Unit,
    modifier: Modifier = Modifier,
    title: String = text,
    icon: (@Composable () -> Unit)? = null,
    variant: GiroButtonVariant = GiroButtonVariant.Outlined,
    enabled: Boolean = true,
    enableSearch: Boolean = items.size > SEARCH_FROM,
    placeholder: String? = null,
    onOpenChange: (Boolean) -> Unit = {},
) {
    ListFilter(text, items, selectedValues, isMultiple = true, onApply, modifier, title, icon, variant, enabled, enableSearch, placeholder, onOpenChange)
}

/**
 * Um botão que filtra por uma data.
 *
 * ```kotlin
 * var entrega by remember { mutableStateOf<GiroDate?>(null) }
 * GiroFilter("Entrega", selected = entrega, onSelect = { entrega = it }, onClear = { entrega = null })
 * ```
 *
 * Abre o [GiroDatePicker]. Com uma data escolhida, o botão a mostra.
 *
 * @param text o que se filtra. É o texto do botão enquanto não há data.
 * @param onSelect a data escolhida, no Salvar.
 * @param onClear tira a data. Com ele, aparece ao lado o botão que limpa.
 * @param title o título do calendário.
 * @param firstDate a primeira data que se pode escolher. Sem ela, 1900.
 * @param lastDate a última data que se pode escolher. Sem ela, 2100.
 * @param icon um `Icon` sem descrição, antes do texto.
 * @param onOpenChange avisa quando o calendário abre e quando fecha.
 */
@Composable
public fun GiroFilter(
    text: String,
    selected: GiroDate?,
    onSelect: (GiroDate) -> Unit,
    modifier: Modifier = Modifier,
    onClear: (() -> Unit)? = null,
    title: String = text,
    firstDate: GiroDate = GiroDate.first,
    lastDate: GiroDate = GiroDate.last,
    icon: (@Composable () -> Unit)? = null,
    variant: GiroButtonVariant = GiroButtonVariant.Outlined,
    enabled: Boolean = true,
    onOpenChange: (Boolean) -> Unit = {},
) {
    val open = rememberOpen(onOpenChange)
    Row(modifier, Arrangement.spacedBy(GiroButtonSpec.gap), Alignment.CenterVertically) {
        FilterButton(text, selected?.let { numeric(it) }, badge = null, icon, GiroIcons.Calendar16Regular, variant, enabled, Modifier.weight(1f, fill = false)) { open(true) }
        if (selected != null && onClear != null) {
            GiroButton(
                text = stringResource(Res.string.giro_clear_date),
                onClick = onClear,
                variant = GiroButtonVariant.Text,
                icon = { Icon(GiroIcons.Dismiss16Regular, contentDescription = null) },
                iconOnly = true,
                enabled = enabled,
            )
        }
    }
    if (open.value) {
        val select = { date: GiroDate ->
            open(false)
            onSelect(date)
        }
        GiroDatePicker(selected, select, { open(false) }, title = title, firstDate = firstDate, lastDate = lastDate)
    }
}

/**
 * Um botão que abre vários filtros juntos, com o conteúdo do app.
 *
 * ```kotlin
 * var filtros by remember { mutableStateOf(Filtros()) }
 * var rascunho by remember { mutableStateOf(filtros) }
 * GiroFilter(
 *     onApply = { filtros = rascunho },
 *     onClear = { rascunho = Filtros(); filtros = rascunho },
 *     appliedCount = filtros.quantos,
 *     onOpenChange = { aberto -> if (aberto) rascunho = filtros },
 * ) {
 *     GiroCheckbox(rascunho.soMeus, { rascunho = rascunho.copy(soMeus = it) }, label = "Só os meus")
 * }
 * ```
 *
 * A folha traz o Limpar, que não a fecha, e o Aplicar. Fechar sem aplicar deve descartar o que mudou: comece de novo
 * no [onOpenChange].
 *
 * @param text o texto do botão. Sem ele, "Filtrar".
 * @param title o título da folha. Sem ele, o [text].
 * @param appliedCount quantos filtros valem agora, no contador do botão. Com zero, não há contador.
 * @param headerContent entre o título e o fechar.
 * @param icon um `Icon` sem descrição, no lugar do ícone de filtro.
 * @param onOpenChange avisa quando a folha abre e quando fecha.
 * @param content os filtros, um embaixo do outro.
 */
@Composable
public fun GiroFilter(
    onApply: () -> Unit,
    onClear: () -> Unit,
    modifier: Modifier = Modifier,
    text: String? = null,
    title: String? = null,
    appliedCount: Int = 0,
    headerContent: (@Composable () -> Unit)? = null,
    icon: (@Composable () -> Unit)? = null,
    variant: GiroButtonVariant = GiroButtonVariant.Outlined,
    enabled: Boolean = true,
    onOpenChange: (Boolean) -> Unit = {},
    content: @Composable ColumnScope.() -> Unit,
) {
    val open = rememberOpen(onOpenChange)
    val name = text ?: stringResource(Res.string.giro_filter)
    val leading = icon ?: { Icon(GiroIcons.Filter16Regular, contentDescription = null) }
    FilterButton(name, value = null, appliedCount.takeIf { it > 0 }?.toString(), leading, trailing = null, variant, enabled, modifier) { open(true) }
    FilterSheet(open, title ?: name, onApply, onClear, headerContent) {
        Column(verticalArrangement = Arrangement.spacedBy(GiroFilterSpec.bodyGap), content = content)
    }
}

@Composable
private fun <T : Any> ListFilter(
    text: String,
    items: List<GiroFilterItem<T>>,
    selected: Set<T>,
    isMultiple: Boolean,
    onApply: (Set<T>) -> Unit,
    modifier: Modifier,
    title: String,
    icon: (@Composable () -> Unit)?,
    variant: GiroButtonVariant,
    enabled: Boolean,
    enableSearch: Boolean,
    placeholder: String?,
    onOpenChange: (Boolean) -> Unit,
) {
    val open = rememberOpen(onOpenChange)
    // O que está marcado na folha, que só vale no Aplicar.
    var draft by remember { mutableStateOf(selected) }
    var query by remember { mutableStateOf("") }
    val chosen = items.filter { it.value in selected }.map { it.label }
    val more = chosen.size - 1

    FilterButton(
        text = text,
        value = chosen.firstOrNull(),
        badge = if (more > 0) "+$more" else null,
        icon = icon,
        trailing = GiroIcons.ChevronDown16Regular,
        variant = variant,
        enabled = enabled,
        modifier = modifier,
        spoken = chosen.joinToString(),
    ) {
        draft = selected
        query = ""
        open(true)
    }
    FilterSheet(
        open = open,
        title = title,
        // Na ordem da lista, e não na da escolha.
        onApply = { onApply(items.map { it.value }.filterTo(LinkedHashSet()) { it in draft }) },
        onClear = {
            draft = emptySet()
            onApply(draft)
        },
        scrollable = false,
    ) {
        if (enableSearch) {
            GiroSearch(
                value = query,
                onValueChange = { query = it },
                placeholder = placeholder ?: stringResource(Res.string.giro_choose),
                modifier = Modifier.padding(GiroFilterSpec.padding, GiroFilterSpec.searchPaddingTop, GiroFilterSpec.padding, GiroFilterSpec.searchPadding),
            )
        }
        val visible = items.filter { query.trim().lowercase() in it.label.lowercase() }
        FilterItems(visible, draft, isMultiple, Modifier.weight(1f, fill = false)) { value ->
            draft = when {
                value in draft -> draft - value
                isMultiple -> draft + value
                else -> setOf(value)
            }
        }
    }
}

@Composable
private fun <T : Any> FilterItems(items: List<GiroFilterItem<T>>, selected: Set<T>, isMultiple: Boolean, modifier: Modifier, onPick: (T) -> Unit) {
    if (items.isEmpty()) {
        Text(
            text = stringResource(Res.string.giro_no_results),
            modifier = Modifier.fillMaxWidth().padding(GiroFilterSpec.padding, GiroFilterSpec.feedbackPaddingBlock).semantics { liveRegion = LiveRegionMode.Polite },
            color = GiroFilterSpec(GiroTheme.colors).feedbackColor,
            textAlign = TextAlign.Center,
            style = GiroTheme.typography.bodyMedium.copy(fontSize = GiroFilterSpec.feedbackFontSize, fontStyle = FontStyle.Italic),
        )
        return
    }
    val list = rememberLazyListState()
    LazyColumn(
        modifier = modifier.then(if (isMultiple) Modifier else Modifier.selectableGroup()).arrowsMoveFocus(),
        state = list,
        contentPadding = PaddingValues(start = GiroFilterSpec.padding, top = GiroFilterSpec.listGap, end = GiroFilterSpec.padding),
        // Sem o que rolar, o arrastar é da folha.
        userScrollEnabled = list.canScrollForward || list.canScrollBackward,
    ) {
        items(items) { FilterRow(it, it.value in selected, isMultiple) { onPick(it.value) } }
    }
}

@Composable
private fun FilterRow(item: GiroFilterItem<*>, isSelected: Boolean, isMultiple: Boolean, onPick: () -> Unit) {
    val spec = GiroFilterSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isActive = item.enabled && (isHovered || interaction.isFocusVisible())
    val input = if (isMultiple) {
        Modifier.toggleable(isSelected, interaction, indication = null, enabled = item.enabled, role = Role.Checkbox) { onPick() }
    } else {
        Modifier.selectable(isSelected, interaction, indication = null, enabled = item.enabled, role = Role.RadioButton, onClick = onPick)
    }

    Row(
        modifier = Modifier
            .leavesKeyboardOnTouch()
            .fillMaxWidth()
            // Mínima: com o texto do sistema aumentado, a linha cabe.
            .heightIn(min = GiroFilterSpec.itemHeight)
            .alpha(if (item.enabled) 1f else GiroFilterSpec.itemDisabledOpacity)
            .background(if (isActive) spec.itemBackgroundHover else Color.Transparent, RoundedCornerShape(GiroFilterSpec.radius))
            .then(input)
            .padding(horizontal = GiroFilterSpec.itemPaddingInline),
        horizontalArrangement = Arrangement.spacedBy(GiroFilterSpec.itemGap),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        // A opacidade da linha já mostra que o item está desabilitado.
        if (isMultiple) CheckboxBox(ToggleableState(isSelected), enabled = true, halo = Color.Transparent)
        if (item.icon != null) {
            CompositionLocalProvider(LocalContentColor provides spec.itemIconColor) { IconSlot(GiroFilterSpec.itemIconSize, icon = item.icon) }
        }
        Text(
            text = item.label,
            color = if (isSelected) spec.itemColorSelected else spec.itemColor,
            style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroFilterSpec.itemFontSize, fontWeight = GiroFilterSpec.itemFontWeight),
        )
    }
}

/** A folha do filtro, com o Limpar e o Aplicar. */
@Composable
private fun FilterSheet(
    open: Open,
    title: String,
    onApply: () -> Unit,
    onClear: () -> Unit,
    headerContent: (@Composable () -> Unit)? = null,
    scrollable: Boolean = true,
    content: @Composable ColumnScope.() -> Unit,
) = GiroBottomSheet(
    open = open.value,
    onDismiss = { open(false) },
    title = title,
    headerContent = headerContent,
    actions = {
        GiroButton(stringResource(Res.string.giro_filter_clear), onClear, Modifier.weight(1f), GiroButtonVariant.Outlined)
        val apply = {
            onApply()
            open(false)
        }
        GiroButton(stringResource(Res.string.giro_filter_apply), apply, Modifier.weight(1f))
    },
    scrollable = scrollable,
    content = content,
)

/**
 * O botão do filtro: o ícone, o texto, o contador e o ícone do fim, na caixa do [GiroButton].
 *
 * @param value o que está escolhido, que toma o lugar do [text].
 * @param spoken a escolha inteira, para o leitor de tela, que a lê depois do [text].
 */
@Composable
private fun FilterButton(
    text: String,
    value: String?,
    badge: String?,
    icon: (@Composable () -> Unit)?,
    trailing: ImageVector?,
    variant: GiroButtonVariant,
    enabled: Boolean,
    modifier: Modifier,
    spoken: String? = value,
    onClick: () -> Unit,
) {
    require(variant != GiroButtonVariant.Bar) { "GiroFilter: a variante Bar só tem lugar para um ícone." }
    ButtonBox(
        onClick = onClick,
        modifier = modifier.semantics { if (value != null) contentDescription = "$text, $spoken" },
        variant = variant,
        size = GiroButtonSize.Lg,
        isSquare = false,
        enabled = enabled,
        padding = buttonPadding(variant, GiroButtonSize.Lg, hasIcon = false, GiroIconPosition.Left),
    ) {
        Row(horizontalArrangement = Arrangement.spacedBy(GiroButtonSpec.gap), verticalAlignment = Alignment.CenterVertically) {
            if (icon != null) IconSlot(GiroButtonSpec.iconSize, icon = icon)
            ButtonText(value ?: text, Modifier.weight(1f, fill = false))
            if (badge != null) GiroBadge(badge, variant = GiroBadgeVariant.Brand)
            if (trailing != null) IconSlot(GiroButtonSpec.iconSize) { Icon(trailing, contentDescription = null) }
        }
    }
}

/** Se o filtro está aberto. Mudar avisa o app. */
private class Open(private val onChange: () -> (Boolean) -> Unit) {
    var value by mutableStateOf(false)
        private set

    operator fun invoke(open: Boolean) {
        if (value == open) return
        value = open
        onChange()(open)
    }
}

@Composable
private fun rememberOpen(onOpenChange: (Boolean) -> Unit): Open {
    val change by rememberUpdatedState(onOpenChange)
    return remember { Open { change } }
}

private const val SEARCH_FROM = 4
