package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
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
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusDirection
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_no_results
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroSelectSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** Uma opção do [GiroSelect]. O [icon] é um `Icon` sem descrição: o Select dá o tamanho e a cor. */
public class GiroSelectItem<T>(
    public val value: T,
    public val label: String,
    public val subtext: String? = null,
    public val icon: (@Composable () -> Unit)? = null,
    public val enabled: Boolean = true,
)

/**
 * Um campo para escolher uma opção de uma lista.
 *
 * ```kotlin
 * var papel by remember { mutableStateOf<Papel?>(null) }
 * GiroSelect(
 *     items = Papel.entries.map { GiroSelectItem(it, it.nome) },
 *     selected = papel,
 *     onSelectedChange = { papel = it },
 *     label = "Papel",
 *     placeholder = "Escolha o papel",
 * )
 * ```
 *
 * A lista abre numa [GiroBottomSheet], com itens grandes para o dedo. Em janelas largas, com [anchored], abre presa
 * ao campo. Escolher fecha a lista. Para escolher várias, passe um conjunto em [selected]. Para uma lista grande, em
 * que se sabe o que procurar, use o [GiroAutocomplete].
 *
 * @param selected o valor escolhido. Sem ele, o campo mostra o [placeholder].
 * @param errorMessage a mensagem de erro. Com ela, o campo fica inválido, e ela toma o lugar da ajuda.
 * @param required mostra o asterisco no rótulo. Quem valida é o app.
 */
@Composable
public fun <T> GiroSelect(
    items: List<GiroSelectItem<T>>,
    selected: T?,
    onSelectedChange: (T) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    helperText: String? = null,
    errorMessage: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    anchored: Boolean = false,
) {
    val text = items.firstOrNull { it.value == selected }?.label
    SelectField(text, modifier, label, placeholder, helperText, errorMessage, required, enabled, anchored) { list, close ->
        Options(items, list, isMultiple = false, isSelected = { it == selected }) {
            close()
            onSelectedChange(it)
        }
    }
}

/**
 * Um campo para escolher várias opções de uma lista.
 *
 * ```kotlin
 * var papeis by remember { mutableStateOf(emptySet<Papel>()) }
 * GiroSelect(
 *     items = Papel.entries.map { GiroSelectItem(it, it.nome) },
 *     selected = papeis,
 *     onSelectedChange = { papeis = it },
 *     label = "Papéis",
 * )
 * ```
 *
 * Cada opção tem uma caixa, e a lista continua aberta. O campo mostra as escolhidas, na ordem da lista.
 *
 * @param selected os valores escolhidos. Vazio, o campo mostra o [placeholder].
 * @param errorMessage a mensagem de erro. Com ela, o campo fica inválido, e ela toma o lugar da ajuda.
 * @param required mostra o asterisco no rótulo. Quem valida é o app.
 */
@Composable
public fun <T> GiroSelect(
    items: List<GiroSelectItem<T>>,
    selected: Set<T>,
    onSelectedChange: (Set<T>) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    helperText: String? = null,
    errorMessage: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    anchored: Boolean = false,
) {
    val text = items.filter { it.value in selected }.joinToString { it.label }.ifEmpty { null }
    SelectField(text, modifier, label, placeholder, helperText, errorMessage, required, enabled, anchored) { list, _ ->
        Options(items, list, isMultiple = true, isSelected = { it in selected }) {
            onSelectedChange(if (it in selected) selected - it else selected + it)
        }
    }
}

/** O campo, que abre a lista. O [text] é o que está escolhido. */
@Composable
private fun SelectField(
    text: String?,
    modifier: Modifier,
    label: String?,
    placeholder: String?,
    helperText: String?,
    errorMessage: String?,
    required: Boolean,
    enabled: Boolean,
    anchored: Boolean,
    options: @Composable (modifier: Modifier, close: () -> Unit) -> Unit,
) {
    val spec = GiroSelectSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isError = errorMessage != null
    var isOpen by remember { mutableStateOf(false) }
    val close = { isOpen = false }
    val box = GiroFieldBoxStyle(
        background = spec.background,
        border = spec.borderDefault,
        borderHover = spec.borderHover,
        borderFocus = spec.borderFocus,
        borderError = spec.borderError,
        borderDisabled = spec.borderDisabled,
        borderWidth = GiroSelectSpec.borderWidthDefault,
        borderWidthFocus = GiroSelectSpec.borderWidthFocus,
        radius = GiroSelectSpec.radius,
    )

    Box(
        modifier
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, enabled = enabled, role = Role.DropdownList) { isOpen = true }
            .semantics { if (errorMessage != null) error(errorMessage) },
    ) {
        GiroFieldFrame(
            label = label,
            helperText = helperText,
            errorMessage = errorMessage,
            required = required,
            enabled = enabled,
            message = GiroFieldMessageStyle(
                color = spec.helperColor,
                errorColor = spec.errorColor,
                disabledColor = spec.colorDisabled,
                fontSize = GiroSelectSpec.helperFontSize,
                paddingTop = GiroSelectSpec.helperPaddingTop,
            ),
        ) {
            Box {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        // Mínima: com o texto do sistema aumentado, a linha cabe.
                        .heightIn(min = GiroSelectSpec.height)
                        .fieldBox(box, enabled, isError, isFocused = isOpen || interaction.isFocusVisible(), isHovered)
                        .padding(horizontal = GiroSelectSpec.borderWidthDefault + GiroSelectSpec.triggerPadding),
                    horizontalArrangement = Arrangement.spacedBy(GiroSelectSpec.iconGap),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        text = text ?: placeholder.orEmpty(),
                        color = when {
                            !enabled -> spec.colorDisabled
                            text == null -> spec.colorPlaceholder
                            else -> spec.colorDefault
                        },
                        style = GiroTheme.typography.bodyLarge.copy(fontSize = GiroSelectSpec.fontSize, fontWeight = GiroSelectSpec.fontWeight),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f),
                    )
                    Icon(
                        imageVector = if (isOpen) GiroIcons.ChevronUp16Regular else GiroIcons.ChevronDown16Regular,
                        contentDescription = null,
                        tint = when {
                            !enabled -> spec.iconColorDisabled
                            isError -> spec.iconColorError
                            else -> spec.iconColor
                        },
                        modifier = Modifier.size(GiroTokens.sizeIconSm),
                    )
                }
                if (anchored) OptionsPopup(isOpen, close, takesFocus = true) { width -> options(width.heightIn(max = MAX_HEIGHT.dp), close) }
            }
        }
        if (!anchored) GiroBottomSheet(isOpen, close, title = label, scrollable = false) { options(Modifier, close) }
    }
}

@Composable
private fun <T> Options(items: List<GiroSelectItem<T>>, modifier: Modifier, isMultiple: Boolean, isSelected: (T) -> Boolean, onPick: (T) -> Unit) {
    val spec = GiroSelectSpec(GiroTheme.colors)
    if (items.isEmpty()) {
        val text = GiroTheme.typography.bodyLarge.copy(fontSize = GiroSelectSpec.fontSize)
        Text(stringResource(Res.string.giro_no_results), modifier.padding(GiroSelectSpec.contentPadding), spec.feedbackColor, style = text)
        return
    }

    // A lista abre na opção escolhida, já pronta para as setas.
    val start = remember { items.indexOfFirst { it.enabled && isSelected(it.value) }.takeIf { it >= 0 } ?: items.indexOfFirst { it.enabled } }
    val startFocus = remember { FocusRequester() }
    var isReady by remember { mutableStateOf(false) }
    val list = rememberLazyListState(start.coerceAtLeast(0))
    val focus = LocalFocusManager.current
    val inputMode = LocalInputModeManager.current

    LazyColumn(
        modifier = modifier
            .then(if (isMultiple) Modifier else Modifier.selectableGroup())
            .onKeyEvent { event ->
                val direction = when (event.key) {
                    Key.DirectionDown -> FocusDirection.Down
                    Key.DirectionUp -> FocusDirection.Up
                    else -> return@onKeyEvent false
                }
                if (event.type == KeyEventType.KeyDown) {
                    // Depois de um clique, a seta sozinha não volta a mostrar o foco.
                    inputMode.requestInputMode(InputMode.Keyboard)
                    focus.moveFocus(direction)
                }
                true
            },
        state = list,
        contentPadding = PaddingValues(GiroSelectSpec.contentPadding),
        verticalArrangement = Arrangement.spacedBy(GiroSelectSpec.itemSpacing),
        // Sem o que rolar, o arrastar é da folha.
        userScrollEnabled = list.canScrollForward || list.canScrollBackward,
    ) {
        itemsIndexed(items) { index, item ->
            Option(item, isSelected(item.value), isMultiple, if (index == start) Modifier.focusRequester(startFocus) else Modifier) { onPick(item.value) }
            if (index == start && !isReady) LaunchedEffect(Unit) {
                startFocus.requestFocus()
                isReady = true
            }
        }
    }
}

@Composable
private fun <T> Option(item: GiroSelectItem<T>, isSelected: Boolean, isMultiple: Boolean, modifier: Modifier, onPick: () -> Unit) {
    val spec = GiroSelectSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    val isActive = item.enabled && (isHovered || interaction.isFocusVisible())
    val color = if (item.enabled) spec.colorDefault else spec.colorDisabled
    val input = if (isMultiple) {
        Modifier.toggleable(isSelected, interaction, indication = null, enabled = item.enabled, role = Role.Checkbox) { onPick() }
    } else {
        Modifier.selectable(isSelected, interaction, indication = null, enabled = item.enabled, role = Role.RadioButton, onClick = onPick)
    }

    Row(
        modifier = modifier
            .leavesKeyboardOnTouch()
            .fillMaxWidth()
            .heightIn(min = GiroSelectSpec.height)
            .background(if (isActive || isSelected && !isMultiple) spec.itemBackgroundHover else Color.Transparent, RoundedCornerShape(GiroSelectSpec.radius))
            .then(input)
            .padding(horizontal = GiroSelectSpec.itemPaddingInline),
        horizontalArrangement = Arrangement.spacedBy(GiroSelectSpec.itemGap),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (isMultiple) CheckboxBox(ToggleableState(isSelected), item.enabled, halo = Color.Transparent)
        if (item.icon != null) {
            CompositionLocalProvider(LocalContentColor provides if (item.enabled) spec.iconColor else spec.iconColorDisabled) {
                IconSlot(GiroTokens.sizeIconMd, icon = item.icon)
            }
        }
        Column(verticalArrangement = Arrangement.spacedBy(GiroSelectSpec.itemTextGap)) {
            val style = GiroTheme.typography.bodyLarge.copy(fontWeight = GiroSelectSpec.fontWeight)
            Text(item.label, color = color, style = style.copy(fontSize = GiroSelectSpec.fontSize))
            if (item.subtext != null) {
                val subtextColor = if (item.enabled) spec.subtitleColor else spec.colorDisabled
                Text(item.subtext, color = subtextColor, style = GiroTheme.typography.bodySmall.copy(fontSize = GiroSelectSpec.subtitleFontSize))
            }
        }
    }
}

private const val MAX_HEIGHT = 300
