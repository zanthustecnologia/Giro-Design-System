package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.focusable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.snapping.rememberSnapFlingBehavior
import androidx.compose.foundation.hoverable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.InputMode
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalInputModeManager
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.unit.Dp
import com.zanthus.giro.date.GiroTime
import com.zanthus.giro.date.currentTime
import com.zanthus.giro.date.padded
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_hours
import com.zanthus.giro.resources.giro_minutes
import com.zanthus.giro.resources.giro_period
import com.zanthus.giro.resources.giro_time_title
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch
import org.jetbrains.compose.resources.stringResource
import kotlin.math.abs
import kotlin.math.roundToInt

/**
 * O seletor de hora, numa caixa por cima da tela. Aparece enquanto estiver na composição.
 *
 * ```kotlin
 * var aberto by remember { mutableStateOf(false) }
 * GiroButton("Escolher horário", onClick = { aberto = true })
 * if (aberto) {
 *     GiroTimePicker(
 *         selected = inicio,
 *         onSelect = {
 *             inicio = it
 *             aberto = false
 *         },
 *         onDismiss = { aberto = false },
 *         title = "Início da reunião",
 *     )
 * }
 * ```
 *
 * Cada coluna rola com o dedo ou com a roda do mouse, e um toque leva o número ao meio. No teclado, as setas
 * mudam o valor, o Tab troca de coluna e o Enter salva.
 *
 * @param selected a hora marcada ao abrir. Sem ela, a hora de agora.
 * @param onSelect a hora escolhida, no Salvar.
 * @param onDismiss o Cancelar, o toque fora, o voltar do Android e o Esc: nada muda.
 * @param title diga qual hora se escolhe.
 * @param is24Hour `false` mostra as horas de 1 a 12, com AM e PM. O [GiroTime] é sempre de 24 horas.
 */
@Composable
public fun GiroTimePicker(
    selected: GiroTime?,
    onSelect: (GiroTime) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    is24Hour: Boolean = true,
) {
    var time by remember { mutableStateOf(selected ?: currentTime()) }
    val save = { onSelect(time) }
    val hours = if (is24Hour) DAY_HOURS else HALF_DAY
    // A letra já é grande: crescer mais que isto faria as três colunas passarem da caixa.
    val density = LocalDensity.current
    val style = GiroTheme.typography.headlineLarge.let {
        val scale = minOf(density.fontScale, MAX_FONT_SCALE) / density.fontScale
        it.copy(fontSize = GiroTokens.fontSizeHeadingMd * scale, lineHeight = it.lineHeight * scale, fontWeight = GiroTokens.fontWeightBody)
    }
    val rowHeight = maxOf(GiroTokens.sizeComponentXl, with(density) { style.lineHeight.toDp() })
    val focus = remember { FocusRequester() }
    LaunchedEffect(Unit) { focus.requestFocus() }

    PickerDialog(title ?: stringResource(Res.string.giro_time_title), onDismiss, save, canSave = true, modifier) {
        Box(
            Modifier.fillMaxWidth().onKeyEvent { event ->
                val isEnter = event.key == Key.Enter || event.key == Key.NumPadEnter
                if (isEnter && event.type == KeyEventType.KeyDown) save()
                isEnter
            },
            Alignment.Center,
        ) {
            val band = RoundedCornerShape(GiroTokens.radiusMd)
            Box(
                Modifier
                    .fillMaxWidth()
                    .height(rowHeight)
                    .background(GiroTheme.colors.surfaceSubtle, band)
                    .border(GiroTokens.borderWidthDefault, GiroTheme.colors.borderSubtle, band),
            )
            Row(horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapMd), verticalAlignment = Alignment.CenterVertically) {
                // Em 12 horas, o 0 aparece como 12: a primeira hora da manhã e da tarde.
                Wheel(
                    name = stringResource(Res.string.giro_hours),
                    texts = List(hours) { (if (is24Hour || it > 0) it else HALF_DAY).padded() },
                    initial = time.hour % hours,
                    onChange = { time = time.copy(hour = it + time.hour / hours * hours) },
                    style = style,
                    rowHeight = rowHeight,
                    modifier = Modifier.focusRequester(focus),
                )
                Text(":", Modifier.clearAndSetSemantics {}, GiroTheme.colors.textPlaceholder, style = style)
                Wheel(
                    name = stringResource(Res.string.giro_minutes),
                    texts = List(HOUR_MINUTES) { it.padded() },
                    initial = time.minute,
                    onChange = { time = time.copy(minute = it) },
                    style = style,
                    rowHeight = rowHeight,
                )
                if (!is24Hour) {
                    Wheel(
                        name = stringResource(Res.string.giro_period),
                        texts = listOf("AM", "PM"),
                        initial = time.hour / HALF_DAY,
                        onChange = { time = time.copy(hour = time.hour % HALF_DAY + it * HALF_DAY) },
                        style = style,
                        rowHeight = rowHeight,
                        loops = false,
                    )
                }
            }
        }
    }
}

/** Uma coluna que rola, com o valor na linha do meio. [loops] volta ao começo depois do último. */
@Composable
private fun Wheel(
    name: String,
    texts: List<String>,
    initial: Int,
    onChange: (Int) -> Unit,
    style: TextStyle,
    rowHeight: Dp,
    modifier: Modifier = Modifier,
    loops: Boolean = true,
) {
    val inputMode = LocalInputModeManager.current
    val interaction = remember { MutableInteractionSource() }
    val requester = remember { FocusRequester() }
    val rowPx = with(LocalDensity.current) { rowHeight.toPx() }
    val count = if (loops) texts.size * LAPS else texts.size
    val list = rememberLazyListState(if (loops) count / 2 + initial else initial)
    val scope = rememberCoroutineScope()
    val wheel = remember { WheelState(list, scope) }
    val value = wheel.index(rowPx).mod(texts.size)
    val change by rememberUpdatedState(onChange)
    LaunchedEffect(wheel, rowPx) { snapshotFlow { wheel.index(rowPx).mod(texts.size) }.collect { change(it) } }

    val goTo = { index: Int -> wheel.goTo(index.coerceIn(0, count - 1)) }
    val shape = RoundedCornerShape(GiroTokens.radiusMd)
    Box(
        modifier = modifier
            .focusRequester(requester)
            .height(rowHeight * ROWS)
            .outline(interaction.isFocusVisible(), GiroTheme.colors.focusRingDefault, GiroTokens.borderWidthFocus, GiroTokens.borderWidthDefault, shape)
            .leavesKeyboardOnTouch()
            .onKeyEvent { event ->
                val index = wheel.index(rowPx)
                val next = when (event.key) {
                    Key.DirectionUp -> index - 1
                    Key.DirectionDown -> index + 1
                    Key.MoveHome -> index - value
                    Key.MoveEnd -> index - value + texts.lastIndex
                    else -> return@onKeyEvent false
                }
                if (event.type == KeyEventType.KeyDown) {
                    inputMode.requestInputMode(InputMode.Keyboard)
                    goTo(next)
                }
                true
            }
            .focusable(interactionSource = interaction)
            .clearAndSetSemantics {
                contentDescription = name
                stateDescription = texts[value]
                progressBarRangeInfo = ProgressBarRangeInfo(value.toFloat(), 0f..texts.lastIndex.toFloat(), texts.size - 2)
                setProgress { target -> true.also { goTo(wheel.index(rowPx) + target.roundToInt().coerceIn(texts.indices) - value) } }
            }
            .pointerInput(rowPx, count) {
                detectTapGestures {
                    requester.requestFocus()
                    goTo(wheel.index(rowPx) + (it.y / rowPx).toInt() - ROWS / 2)
                }
            },
    ) {
        // Dá a largura da coluna, que assim não muda enquanto ela rola.
        Text(texts.first(), Modifier.alpha(0f).padding(horizontal = GiroTokens.spaceInsetXs), maxLines = 1, softWrap = false, style = style)
        LazyColumn(
            modifier = Modifier.matchParentSize().clip(shape),
            state = list,
            contentPadding = PaddingValues(vertical = rowHeight * (ROWS / 2)),
            flingBehavior = rememberSnapFlingBehavior(list),
        ) {
            items(count) { index ->
                val row = remember { MutableInteractionSource() }
                val isHovered by row.collectIsHoveredAsState()
                val distance = abs(index - wheel.index(rowPx))
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(rowHeight)
                        .hoverable(row)
                        .background(if (isHovered && distance > 0) GiroTheme.colors.surfaceSunken else Color.Transparent, shape),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(
                        text = texts[index % texts.size],
                        color = when (distance) {
                            0 -> GiroTheme.colors.textPrimary
                            1 -> GiroTheme.colors.textSecondary
                            else -> GiroTheme.colors.textDisabled
                        },
                        maxLines = 1,
                        softWrap = false,
                        style = style,
                    )
                }
            }
        }
    }
}

/** Qual linha está no meio. Numa ida pelo teclado ou por um toque, já é a de destino, antes de a rolagem acabar. */
private class WheelState(private val list: LazyListState, private val scope: CoroutineScope) {
    private var goal by mutableIntStateOf(NONE)

    fun index(rowPx: Float): Int = if (goal != NONE) goal else list.firstVisibleItemIndex + (list.firstVisibleItemScrollOffset / rowPx).roundToInt()

    fun goTo(index: Int) {
        goal = index
        scope.launch {
            try {
                list.animateScrollToItem(index)
            } finally {
                // Outra ida pode ter começado no meio desta.
                if (goal == index) goal = NONE
            }
        }
    }

    private companion object {
        const val NONE = -1
    }
}

private const val DAY_HOURS = 24
private const val HALF_DAY = 12
private const val HOUR_MINUTES = 60

/** Quantas linhas aparecem: a do meio e duas de cada lado. */
private const val ROWS = 5

/** Quantas vezes a lista se repete, para parecer sem fim. */
private const val LAPS = 200
private const val MAX_FONT_SCALE = 1.5f
