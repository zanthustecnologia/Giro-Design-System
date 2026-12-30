package com.zanthus.giro.components

import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsFocusedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onPreviewKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.TextRange
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.TextFieldValue
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_decrease
import com.zanthus.giro.resources.giro_increase
import com.zanthus.giro.resources.giro_quantity
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroQuantitySpec
import org.jetbrains.compose.resources.stringResource
import kotlin.math.abs
import kotlin.math.roundToInt
import kotlin.math.roundToLong

/** O tamanho do Quantity: o dos botões, do número e do espaço entre eles. */
public enum class GiroQuantitySize { Lg, Sm }

/**
 * Um número inteiro, que muda nos botões de menos e mais ou digitando.
 *
 * ```kotlin
 * var copias by remember { mutableStateOf(1) }
 * GiroQuantity(copias, { copias = it }, min = 1, max = 10, label = "Cópias")
 * ```
 *
 * No teclado, as setas para cima e para baixo somam e tiram o [step], o Home vai ao [min], o End ao [max] e o Esc volta
 * ao número de antes.
 *
 * @param inputSize a largura do campo, em algarismos. Sem ela, o campo acompanha o número.
 * @param label o nome do campo para o leitor de tela. Os botões usam o mesmo nome.
 */
@Composable
public fun GiroQuantity(
    value: Int,
    onValueChange: (Int) -> Unit,
    modifier: Modifier = Modifier,
    min: Int = 0,
    max: Int = MAX_VALUE,
    step: Int = 1,
    size: GiroQuantitySize = GiroQuantitySize.Lg,
    inputSize: Int? = null,
    enabled: Boolean = true,
    label: String = stringResource(Res.string.giro_quantity),
) {
    val number = QuantityNumber(min.toDouble(), max.toDouble(), decimalPlaces = 0, separator = ',')
    QuantityRow(value.toDouble(), { onValueChange(it.roundToInt()) }, modifier, number, step.toDouble(), size, inputSize, enabled, label)
}

/**
 * Um número com casas decimais, como um peso ou uma medida.
 *
 * ```kotlin
 * var escala by remember { mutableStateOf(1.0) }
 * GiroQuantity(escala, { escala = it }, step = 0.25, label = "Escala")
 * ```
 *
 * Igual ao de número inteiro, menos no End, que fica com o cursor.
 *
 * @param decimalPlaces quantas casas aparecem. O valor é arredondado nelas.
 * @param decimalSeparator a vírgula ou o ponto.
 */
@Composable
public fun GiroQuantity(
    value: Double,
    onValueChange: (Double) -> Unit,
    modifier: Modifier = Modifier,
    min: Double = 0.0,
    max: Double = MAX_VALUE.toDouble(),
    step: Double = 1.0,
    decimalPlaces: Int = 2,
    decimalSeparator: Char = ',',
    size: GiroQuantitySize = GiroQuantitySize.Lg,
    inputSize: Int? = null,
    enabled: Boolean = true,
    label: String = stringResource(Res.string.giro_quantity),
) {
    require(decimalPlaces > 0) { "Sem casas decimais, use o GiroQuantity de número inteiro" }
    QuantityRow(value, onValueChange, modifier, QuantityNumber(min, max, decimalPlaces, decimalSeparator), step, size, inputSize, enabled, label)
}

/** Os limites e a escrita do número. */
private class QuantityNumber(val min: Double, val max: Double, val decimalPlaces: Int, val separator: Char) {
    private val scale = (1..decimalPlaces).fold(1L) { scale, _ -> scale * 10 }

    /** Põe o número no limite e arredonda nas casas que aparecem: 0,1 + 0,2 vira 0,3. */
    fun fit(number: Double): Double = (number.coerceIn(min, max) * scale).roundToLong() / scale.toDouble()

    fun format(number: Double): String {
        val units = (number * scale).roundToLong()
        val digits = abs(units).toString().padStart(decimalPlaces + 1, '0')
        val sign = if (units < 0) "-" else ""
        if (decimalPlaces == 0) return sign + digits
        return sign + digits.dropLast(decimalPlaces) + separator + digits.takeLast(decimalPlaces)
    }

    /** O que dá para escrever: algarismos, um separador e, com mínimo negativo, o sinal. Sem zeros sobrando à esquerda. */
    fun clean(text: String): String {
        val sign = if (min < 0 && text.startsWith('-')) "-" else ""
        val whole = text.substringBefore(separator).filter { it in '0'..'9' }
        if (decimalPlaces == 0 || separator !in text) return sign + trimZeros(text.filter { it in '0'..'9' })
        return sign + trimZeros(whole) + separator + text.substringAfter(separator).filter { it in '0'..'9' }
    }

    private fun trimZeros(digits: String): String = digits.trimStart('0').ifEmpty { digits.take(1) }

    /** O número do texto, no limite, ou `null` se ainda não há um número. */
    fun parse(text: String): Double? {
        if (text.none { it in '0'..'9' }) return null
        val whole = text.removePrefix("-").substringBefore(separator).ifEmpty { "0" }
        val decimals = text.substringAfter(separator, "").ifEmpty { "0" }
        val number = "$whole.$decimals".toDoubleOrNull() ?: return null
        return fit(if (text.startsWith('-')) -number else number)
    }
}

@Composable
private fun QuantityRow(
    value: Double,
    onValueChange: (Double) -> Unit,
    modifier: Modifier,
    number: QuantityNumber,
    step: Double,
    size: GiroQuantitySize,
    inputSize: Int?,
    enabled: Boolean,
    label: String,
) {
    val current = number.fit(value)
    // O que a pessoa está digitando. Fora disso, o campo mostra o valor.
    var draft by remember { mutableStateOf<TextFieldValue?>(null) }
    val change = { next: Double -> if (next != current) onValueChange(next) }
    val set = { next: Double ->
        draft = null
        change(number.fit(next))
    }
    // O app pode trocar o valor no meio da digitação: o texto dá lugar a ele.
    LaunchedEffect(current) { if (draft?.let { number.parse(it.text) } != current) draft = null }

    val isLg = size == GiroQuantitySize.Lg
    val buttonSize = if (isLg) GiroButtonSize.Lg else GiroButtonSize.Sm
    Row(
        modifier = modifier.alpha(if (enabled) 1f else GiroQuantitySpec.disabledOpacity),
        horizontalArrangement = Arrangement.spacedBy(if (isLg) GiroQuantitySpec.gapLg else GiroQuantitySpec.gapSm),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        GiroButton(
            text = stringResource(Res.string.giro_decrease, label),
            onClick = { set(current - step) },
            variant = GiroButtonVariant.Outlined,
            size = buttonSize,
            icon = { Icon(GiroIcons.Subtract16Regular, null) },
            iconOnly = true,
            enabled = enabled && current > number.min,
        )
        QuantityField(
            field = draft ?: number.format(current).let { TextFieldValue(it, TextRange(it.length)) },
            onType = { typed ->
                draft = typed
                number.parse(typed.text)?.let(change)
            },
            onCommit = { draft?.let { typed -> set(number.parse(typed.text) ?: current) } },
            onSet = set,
            current = current,
            number = number,
            step = step,
            isLg = isLg,
            inputSize = inputSize,
            enabled = enabled,
            label = label,
        )
        GiroButton(
            text = stringResource(Res.string.giro_increase, label),
            onClick = { set(current + step) },
            variant = GiroButtonVariant.Outlined,
            size = buttonSize,
            icon = { Icon(GiroIcons.Add16Regular, null) },
            iconOnly = true,
            enabled = enabled && current < number.max,
        )
    }
}

@Composable
private fun QuantityField(
    field: TextFieldValue,
    onType: (TextFieldValue) -> Unit,
    onCommit: () -> Unit,
    onSet: (Double) -> Unit,
    current: Double,
    number: QuantityNumber,
    step: Double,
    isLg: Boolean,
    inputSize: Int?,
    enabled: Boolean,
    label: String,
) {
    val spec = GiroQuantitySpec(GiroTheme.colors)
    val focus = LocalFocusManager.current
    val interaction = remember { MutableInteractionSource() }
    val isFocused by interaction.collectIsFocusedAsState()
    // O número de quando o foco entrou, para o Esc.
    var initial by remember { mutableStateOf(current) }
    val color = if (enabled) spec.inputColorDefault else spec.inputColorDisabled
    val style = GiroTheme.typography.bodyLarge.copy(
        color = color,
        fontSize = if (isLg) GiroQuantitySpec.inputFontSizeLg else GiroQuantitySpec.inputFontSizeSm,
        fontWeight = GiroQuantitySpec.inputFontWeight,
        textAlign = TextAlign.Center,
    )
    val sample = inputSize?.let("0"::repeat) ?: field.text.ifEmpty { "0" }
    val textWidth = rememberTextMeasurer().measure(sample, style, softWrap = false, maxLines = 1).size.width
    // Com a folga do cursor.
    val width = with(LocalDensity.current) { textWidth.toDp() } + 2.dp + GiroQuantitySpec.inputPaddingInline * 2

    BasicTextField(
        value = field,
        onValueChange = { typed ->
            val text = number.clean(typed.text)
            val removed = typed.text.length - text.length
            onType(if (removed == 0) typed else TextFieldValue(text, TextRange((typed.selection.end - removed).coerceAtLeast(0))))
        },
        modifier = Modifier
            .width(width)
            .onFocusChanged { if (it.isFocused) initial = current else onCommit() }
            .onPreviewKeyEvent { event ->
                val action: () -> Unit = when (event.key) {
                    Key.DirectionUp -> ({ onSet(current + step) })
                    Key.DirectionDown -> ({ onSet(current - step) })
                    Key.MoveHome -> ({ onSet(number.min) })
                    Key.MoveEnd -> if (number.decimalPlaces == 0) ({ onSet(number.max) }) else return@onPreviewKeyEvent false
                    Key.Escape -> ({ onSet(initial); focus.clearFocus() })
                    else -> return@onPreviewKeyEvent false
                }
                if (event.type == KeyEventType.KeyDown) action()
                true
            }
            .semantics { contentDescription = label },
        enabled = enabled,
        textStyle = style,
        singleLine = true,
        keyboardOptions = KeyboardOptions(
            keyboardType = if (number.decimalPlaces == 0) KeyboardType.Number else KeyboardType.Decimal,
            imeAction = ImeAction.Done,
        ),
        // Ao sair, o campo acerta o número.
        keyboardActions = KeyboardActions(onDone = { focus.clearFocus() }),
        interactionSource = interaction,
        cursorBrush = SolidColor(color),
    ) { innerTextField ->
        Box(
            Modifier
                .fillMaxWidth()
                .outline(
                    visible = isFocused,
                    color = spec.focusOutlineColor,
                    width = GiroQuantitySpec.focusOutlineWidth,
                    offset = GiroQuantitySpec.focusOutlineOffset,
                    shape = RoundedCornerShape(GiroQuantitySpec.focusRadius),
                )
                .padding(horizontal = GiroQuantitySpec.inputPaddingInline),
            propagateMinConstraints = true,
        ) { innerTextField() }
    }
}

private const val MAX_VALUE = 9999
