package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.LiveRegionMode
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
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_required
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroLabelSpec
import org.jetbrains.compose.resources.stringResource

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
 */
@Composable
internal fun GiroFieldFrame(
    label: String?,
    helperText: String?,
    errorMessage: String?,
    required: Boolean,
    enabled: Boolean,
    message: GiroFieldMessageStyle,
    field: @Composable () -> Unit,
) {
    Column {
        if (label != null) FieldLabel(label, required, isError = errorMessage != null, enabled)
        field()
        val text = errorMessage ?: helperText
        if (!text.isNullOrEmpty()) {
            Text(
                text = text,
                color = when {
                    !enabled -> message.disabledColor
                    errorMessage != null -> message.errorColor
                    else -> message.color
                },
                style = GiroTheme.typography.bodySmall.copy(fontSize = message.fontSize),
                modifier = Modifier
                    .padding(top = message.paddingTop)
                    .then(if (errorMessage == null) Modifier else Modifier.semantics(mergeDescendants = true) { liveRegion = LiveRegionMode.Polite }),
            )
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
