package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalWindowInfo
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDialogSpec
import com.zanthus.giro.tokens.GiroTokens

/**
 * Uma pergunta ou um aviso que para a tela até a pessoa responder.
 *
 * ```kotlin
 * if (excluindo) {
 *     GiroDialog(
 *         title = "Excluir o artefato?",
 *         text = "Esta ação não pode ser desfeita.",
 *         primaryAction = "Excluir",
 *         onPrimaryAction = { excluir(); excluindo = false },
 *         secondaryAction = "Cancelar",
 *         onDismiss = { excluindo = false },
 *     )
 * }
 * ```
 *
 * Fica aberto enquanto estiver na tela: é o app que o tira, nas ações e no [onDismiss]. Se o [content] passar da
 * altura, ele rola, e os botões continuam à vista.
 *
 * @param primaryAction o texto do botão principal, com o que ele faz: "Excluir", e não "Sim".
 * @param onDismiss o toque fora, o voltar do Android e o Esc. Para uma resposta que não pode ser pulada, `{}`,
 * com um [onSecondaryAction] que feche.
 * @param secondaryAction o texto do segundo botão. Sem ele, há um só.
 * @param content abaixo do [text], como um campo ou uma lista de opções.
 */
@Composable
public fun GiroDialog(
    title: String,
    primaryAction: String,
    onPrimaryAction: () -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    text: String? = null,
    secondaryAction: String? = null,
    onSecondaryAction: () -> Unit = onDismiss,
    content: (@Composable ColumnScope.() -> Unit)? = null,
) {
    val spec = GiroDialogSpec(GiroTheme.colors)
    val window = LocalWindowInfo.current.containerDpSize
    // A largura e a altura são as do conteúdo: o recuo e a borda ficam por fora, como no CSS.
    val frame = (GiroDialogSpec.padding + GiroDialogSpec.borderWidth) * 2

    DialogBox(
        title = title,
        onDismiss = onDismiss,
        width = frame + if (window.width <= COMPACT_WINDOW.dp) GiroDialogSpec.widthCompact else GiroDialogSpec.width,
        maxHeight = frame + window.height / 2,
        titleAlign = TextAlign.Start,
        gap = GiroDialogSpec.descriptionMarginBottom,
        modifier = modifier,
        actions = {
            if (secondaryAction != null) GiroButton(secondaryAction, onSecondaryAction, variant = GiroButtonVariant.Outlined)
            GiroButton(primaryAction, onPrimaryAction)
        },
        actionsArrangement = Arrangement.spacedBy(GiroDialogSpec.gap, Alignment.End),
    ) {
        if (text != null) {
            Text(
                text = text,
                modifier = if (content == null) Modifier else Modifier.padding(bottom = GiroDialogSpec.descriptionMarginBottom),
                color = spec.descriptionColor,
                style = GiroTheme.typography.bodyLarge.copy(
                    fontSize = GiroDialogSpec.descriptionFontSize,
                    fontWeight = GiroDialogSpec.descriptionFontWeight,
                    lineHeight = DESCRIPTION_LINE_HEIGHT.em,
                ),
            )
        }
        content?.invoke(this)
    }
}

/** A caixa do diálogo e dos seletores de data e hora: o título, o meio, que rola, e os botões. */
@Composable
internal fun DialogBox(
    title: String,
    onDismiss: () -> Unit,
    width: Dp,
    titleAlign: TextAlign,
    gap: Dp,
    actions: @Composable RowScope.() -> Unit,
    actionsArrangement: Arrangement.Horizontal,
    modifier: Modifier = Modifier,
    maxHeight: Dp = Dp.Unspecified,
    content: @Composable ColumnScope.() -> Unit,
) {
    val spec = GiroDialogSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(GiroDialogSpec.radius)

    DialogWindow(onDismiss, spec.overlay.copy(alpha = GiroTokens.opacityScrim)) {
        Column(
            modifier = modifier
                .width(width)
                .heightIn(max = maxHeight)
                .background(spec.background, shape)
                .border(GiroDialogSpec.borderWidth, spec.border, shape)
                .semantics { paneTitle = title }
                .padding(GiroDialogSpec.padding),
        ) {
            // Numa janela baixa ou com letra grande, o meio rola, e os botões continuam à vista. A folga até eles
            // fica dentro da rolagem, que cortaria o anel de foco da última linha.
            Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()).padding(bottom = gap)) {
                Text(
                    text = title,
                    modifier = Modifier.fillMaxWidth().padding(bottom = GiroDialogSpec.titleMarginBottom).semantics { heading() },
                    color = spec.titleColor,
                    textAlign = titleAlign,
                    style = GiroTheme.typography.titleLarge.copy(fontSize = GiroDialogSpec.titleFontSize, fontWeight = GiroDialogSpec.titleFontWeight),
                )
                content()
            }
            FlowRow(Modifier.fillMaxWidth(), actionsArrangement, Arrangement.spacedBy(actionsArrangement.spacing)) { actions() }
        }
    }
}

/**
 * A janela por cima da tela, com o véu da cor [scrim]. Fecha no toque fora, no voltar do Android e com Esc.
 *
 * @param fillsScreen o conteúdo vai até as bordas da tela, por baixo das barras do sistema, e cuida do toque fora.
 */
@Composable
internal expect fun DialogWindow(onDismiss: () -> Unit, scrim: Color, fillsScreen: Boolean = false, content: @Composable () -> Unit)

private const val COMPACT_WINDOW = 1024
private const val DESCRIPTION_LINE_HEIGHT = 1.3f
