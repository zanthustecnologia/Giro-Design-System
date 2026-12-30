package com.zanthus.giro.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_loading
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroButtonSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** A ênfase do [GiroButton]. */
public enum class GiroButtonVariant {
    /** A ação principal da tela: a cor da marca. */
    Filled,

    /** A ação secundária: fundo da superfície e borda. */
    Outlined,

    /** A ação de menor ênfase: sem fundo até o hover. */
    Text,

    /** Só o ícone, na cor do conteúdo em volta: as ações de uma barra, como a [GiroAppBar]. */
    Bar,
}

/** O tamanho do [GiroButton]. */
public enum class GiroButtonSize { Lg, Sm }

/** O lado do ícone em relação ao texto. */
public enum class GiroIconPosition { Left, Right }

/**
 * O botão do Giro.
 *
 * ```kotlin
 * GiroButton(text = "Salvar", onClick = ::salvar)
 * ```
 *
 * @param text o texto do botão. Com [iconOnly], não aparece: é o nome que o leitor de tela lê.
 * @param icon um `Icon` sem descrição. O botão dá o tamanho e a cor.
 * @param iconOnly mostra só o [icon], num botão quadrado. O [GiroButtonVariant.Bar] é sempre assim.
 * @param fullWidth ocupa a largura disponível.
 * @param loading troca o conteúdo pelo spinner e ignora o toque. O botão mantém a largura, as cores e o foco.
 */
@Composable
public fun GiroButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: GiroButtonVariant = GiroButtonVariant.Filled,
    size: GiroButtonSize = GiroButtonSize.Lg,
    icon: (@Composable () -> Unit)? = null,
    iconPosition: GiroIconPosition = GiroIconPosition.Left,
    iconOnly: Boolean = false,
    fullWidth: Boolean = false,
    enabled: Boolean = true,
    loading: Boolean = false,
) {
    val isBar = variant == GiroButtonVariant.Bar
    val isSquare = iconOnly || isBar
    require(!isSquare || icon != null) { "GiroButton: iconOnly e a variante Bar precisam do icon." }

    val busy = loading && enabled
    val loadingText = stringResource(Res.string.giro_loading)

    ButtonBox(
        // Carregando, o botão continua focável e só ignora o toque: quem usa o teclado não perde o lugar.
        onClick = { if (!busy) onClick() },
        modifier = modifier
            .then(if (fullWidth) Modifier.fillMaxWidth() else Modifier)
            .semantics { if (busy) stateDescription = loadingText },
        variant = variant,
        size = size,
        isSquare = isSquare,
        enabled = enabled,
        padding = if (isSquare) PaddingValues(0.dp) else buttonPadding(variant, size, icon != null, iconPosition),
    ) {
        Row(
            // Invisível, mas no lugar: segura a largura e o nome do botão enquanto o spinner roda.
            modifier = Modifier.alpha(if (busy) 0f else 1f),
            horizontalArrangement = Arrangement.spacedBy(GiroButtonSpec.gap),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (isSquare) {
                IconSlot(if (isBar) GiroTokens.sizeIconLg else GiroButtonSpec.iconSize, Modifier.semantics { contentDescription = text }) { icon?.invoke() }
            } else {
                if (icon != null && iconPosition == GiroIconPosition.Left) IconSlot(GiroButtonSpec.iconSize, icon = icon)
                ButtonText(text, Modifier.weight(1f, fill = false))
                if (icon != null && iconPosition == GiroIconPosition.Right) IconSlot(GiroButtonSpec.iconSize, icon = icon)
            }
        }
        if (busy) Spinner()
    }
}

/** A caixa do botão: as cores, a borda, o foco e o toque de cada variante, em volta do [content]. */
@Composable
internal fun ButtonBox(
    onClick: () -> Unit,
    modifier: Modifier,
    variant: GiroButtonVariant,
    size: GiroButtonSize,
    isSquare: Boolean,
    enabled: Boolean,
    padding: PaddingValues,
    content: @Composable () -> Unit,
) {
    val spec = GiroButtonSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val shape = RoundedCornerShape(GiroButtonSpec.radius)
    val color = when (variant) {
        GiroButtonVariant.Filled -> if (enabled) spec.filledColorDefault else spec.filledColorDisabled
        GiroButtonVariant.Outlined -> if (enabled) spec.outlinedColorDefault else spec.outlinedColorDisabled
        GiroButtonVariant.Text -> if (enabled) spec.textColorDefault else spec.textColorDisabled
        GiroButtonVariant.Bar -> if (enabled) LocalContentColor.current else spec.textColorDisabled
    }
    val border = if (enabled) spec.outlinedBorderDefault else spec.outlinedBorderDisabled
    val isLg = size == GiroButtonSize.Lg

    Box(
        modifier = modifier
            .then(
                if (isSquare) {
                    Modifier.size(if (isLg) GiroButtonSpec.lgIconSize else GiroButtonSpec.smIconSize)
                } else {
                    Modifier
                        .height(if (isLg) GiroButtonSpec.lgHeight else GiroButtonSpec.smHeight)
                        .widthIn(min = if (isLg) GiroButtonSpec.lgMinWidth else GiroButtonSpec.smMinWidth)
                },
            )
            .outline(
                visible = interaction.isFocusVisible(),
                color = spec.focusOutlineColor,
                width = GiroButtonSpec.focusOutlineWidth,
                offset = GiroButtonSpec.focusOutlineOffset,
                shape = shape,
            )
            .clip(shape)
            .background(interaction.background(variant, spec, enabled))
            .then(if (variant == GiroButtonVariant.Outlined) Modifier.border(GiroButtonSpec.outlinedBorderWidth, border, shape) else Modifier)
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onClick)
            .padding(padding),
        contentAlignment = Alignment.Center,
    ) { CompositionLocalProvider(LocalContentColor provides color, content) }
}

@Composable
internal fun ButtonText(text: String, modifier: Modifier) = Text(
    text = text,
    style = GiroTheme.typography.labelLarge.copy(fontSize = GiroButtonSpec.fontSize, fontWeight = GiroButtonSpec.fontWeight),
    maxLines = 1,
    overflow = TextOverflow.Ellipsis,
    modifier = modifier,
)

@Composable
private fun MutableInteractionSource.background(variant: GiroButtonVariant, spec: GiroButtonSpec, enabled: Boolean): Color = when (variant) {
    GiroButtonVariant.Filled ->
        pick(enabled, spec.filledBackgroundDefault, spec.filledBackgroundHover, spec.filledBackgroundPressed, spec.filledBackgroundDisabled)
    GiroButtonVariant.Outlined ->
        pick(enabled, spec.outlinedBackgroundDefault, spec.outlinedBackgroundHover, spec.outlinedBackgroundPressed, spec.outlinedBackgroundDisabled)
    GiroButtonVariant.Text, GiroButtonVariant.Bar ->
        pick(enabled, Color.Transparent, spec.textBackgroundHover, spec.textBackgroundPressed, Color.Transparent)
}

/** O espaço interno de cada lado. Com ícone, o lado dele é menor. */
internal fun buttonPadding(variant: GiroButtonVariant, size: GiroButtonSize, hasIcon: Boolean, position: GiroIconPosition): PaddingValues {
    val isLg = size == GiroButtonSize.Lg
    val isText = variant == GiroButtonVariant.Text
    val side: Dp = when {
        isText && isLg -> GiroButtonSpec.textLgPaddingInline
        isText -> GiroButtonSpec.textSmPaddingInline
        isLg -> GiroButtonSpec.lgPaddingInline
        else -> GiroButtonSpec.smPaddingInline
    }
    val iconSide: Dp = when {
        !hasIcon || (isText && isLg) -> side
        isText -> GiroButtonSpec.textSmPaddingInlineIcon
        isLg -> GiroButtonSpec.lgPaddingInlineIcon
        else -> GiroButtonSpec.smPaddingInlineIcon
    }
    return if (position == GiroIconPosition.Left) PaddingValues(start = iconSide, end = side) else PaddingValues(start = side, end = iconSide)
}

/** O spinner do Fluent, uma volta por segundo. Com as animações do sistema desligadas, fica parado. */
@Composable
private fun Spinner() {
    val turn by rememberInfiniteTransition().animateFloat(
        initialValue = 0f,
        targetValue = FULL_TURN,
        animationSpec = infiniteRepeatable(tween(SPINNER_TURN_MILLIS, easing = LinearEasing)),
    )
    Icon(
        imageVector = GiroIcons.SpinnerIos16Regular,
        contentDescription = null,
        modifier = Modifier
            .size(GiroButtonSpec.iconSize)
            .graphicsLayer { rotationZ = turn }
            .clearAndSetSemantics {},
    )
}

private const val FULL_TURN = 360f
private const val SPINNER_TURN_MILLIS = 1000
