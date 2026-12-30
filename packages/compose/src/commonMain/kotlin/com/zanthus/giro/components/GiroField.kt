package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsHoveredAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.text
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_clear
import com.zanthus.giro.resources.giro_required
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroLabelSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** As cores e medidas da caixa de um campo, do Spec dele. */
internal class GiroFieldBoxStyle(
    val background: Color,
    val border: Color,
    val borderHover: Color,
    val borderFocus: Color,
    val borderError: Color,
    val borderDisabled: Color,
    val borderWidth: Dp,
    val borderWidthFocus: Dp,
    val radius: Dp,
)

/** O fundo e a borda da caixa de um campo, no estado dele. */
internal fun Modifier.fieldBox(style: GiroFieldBoxStyle, enabled: Boolean, isError: Boolean, isFocused: Boolean, isHovered: Boolean): Modifier {
    val shape = RoundedCornerShape(style.radius)
    val color = when {
        !enabled -> style.borderDisabled
        isError -> style.borderError
        isFocused -> style.borderFocus
        isHovered -> style.borderHover
        else -> style.border
    }
    return background(style.background, shape).border(if (isFocused) style.borderWidthFocus else style.borderWidth, color, shape)
}

/** O limpar. Não recebe o foco, como no React: o cursor continua no campo, e no teclado basta apagar o texto. */
@Composable
internal fun FieldClearButton(size: Dp, iconSize: Dp, radius: Dp, backgroundHover: Color, onClick: () -> Unit) {
    val interaction = remember { MutableInteractionSource() }
    val isHovered by interaction.collectIsHoveredAsState()
    Box(
        modifier = Modifier
            .focusProperties { canFocus = false }
            .clickable(interaction, indication = null, role = Role.Button, onClick = onClick)
            .background(if (isHovered) backgroundHover else Color.Transparent, RoundedCornerShape(radius))
            .size(size),
        contentAlignment = Alignment.Center,
    ) { Icon(GiroIcons.Dismiss16Regular, contentDescription = stringResource(Res.string.giro_clear), Modifier.size(iconSize)) }
}

/** As cores e medidas da ajuda e do erro, do Spec de cada campo. */
internal class GiroFieldMessageStyle(
    val color: Color,
    val errorColor: Color,
    val disabledColor: Color,
    val fontSize: TextUnit,
    val paddingTop: Dp,
)

/**
 * A moldura de todo campo do Giro: o rótulo, o campo e, abaixo, o erro ou a ajuda.
 *
 * Fica dentro do nó do campo (a `decorationBox`), para o leitor de tela ler o rótulo e a ajuda junto com
 * ele. O erro é um nó à parte, anunciado quando aparece.
 *
 * @param counter o contador de caracteres, à direita da ajuda.
 */
@Composable
internal fun GiroFieldFrame(
    label: String?,
    helperText: String?,
    errorMessage: String?,
    required: Boolean,
    enabled: Boolean,
    message: GiroFieldMessageStyle,
    counter: String? = null,
    field: @Composable () -> Unit,
) {
    Column {
        if (label != null) FieldLabel(label, required, isError = errorMessage != null, enabled)
        field()
        val text = errorMessage ?: helperText
        if (text.isNullOrEmpty() && counter == null) return@Column
        val style = GiroTheme.typography.bodySmall.copy(fontSize = message.fontSize)
        Row(Modifier.fillMaxWidth().padding(top = message.paddingTop), Arrangement.spacedBy(GiroTokens.spaceGapXs, Alignment.End)) {
            if (!text.isNullOrEmpty()) {
                Text(
                    text = text,
                    color = when {
                        !enabled -> message.disabledColor
                        errorMessage != null -> message.errorColor
                        else -> message.color
                    },
                    style = style,
                    modifier = Modifier
                        .weight(1f)
                        .then(if (errorMessage == null) Modifier else Modifier.semantics(mergeDescendants = true) { liveRegion = LiveRegionMode.Polite }),
                )
            }
            if (counter != null) Text(counter, color = if (enabled) message.color else message.disabledColor, style = style)
        }
    }
}

@Composable
private fun FieldLabel(label: String, required: Boolean, isError: Boolean, enabled: Boolean) {
    val spec = GiroLabelSpec(GiroTheme.colors)
    val color = when {
        !enabled -> spec.colorDisabled
        isError -> spec.colorError
        else -> spec.colorDefault
    }
    val spoken = if (required) stringResource(Res.string.giro_required, label) else label
    Text(
        text = buildAnnotatedString {
            append(label)
            if (required) withStyle(SpanStyle(if (enabled && !isError) spec.colorRequired else color)) { append(" *") }
        },
        color = color,
        style = GiroTheme.typography.labelLarge.copy(fontSize = GiroLabelSpec.fontSize, fontWeight = GiroLabelSpec.fontWeight),
        // O asterisco vira a palavra "obrigatório" para o leitor de tela.
        modifier = Modifier.padding(bottom = GiroLabelSpec.marginBottom).clearAndSetSemantics { text = AnnotatedString(spoken) },
    )
}
