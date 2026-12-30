package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxWidth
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
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.paneTitle
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_cancel
import com.zanthus.giro.resources.giro_save
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDialogSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** A janela por cima da tela, com o véu da cor [scrim]. Fecha no toque fora, no voltar do Android e com Esc. */
@Composable
internal expect fun DialogWindow(onDismiss: () -> Unit, scrim: Color, content: @Composable () -> Unit)

/** A caixa dos seletores de data e hora: o que se escolhe nela só vale depois de Salvar. */
@Composable
internal fun PickerDialog(
    title: String,
    onDismiss: () -> Unit,
    onSave: () -> Unit,
    canSave: Boolean,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
) {
    val spec = GiroDialogSpec(GiroTheme.colors)
    val shape = RoundedCornerShape(GiroDialogSpec.radius)

    DialogWindow(onDismiss, spec.overlay.copy(alpha = GiroTokens.opacityScrim)) {
        Column(
            modifier = modifier
                .width(GiroDialogSpec.widthCompact)
                .background(spec.background, shape)
                .border(GiroDialogSpec.borderWidth, spec.border, shape)
                .semantics { paneTitle = title }
                .padding(GiroDialogSpec.padding),
        ) {
            // Numa janela baixa ou com letra grande, o meio rola, e os botões continuam à vista. A folga até eles
            // fica dentro da rolagem, que cortaria o anel de foco da última linha.
            Column(
                modifier = Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState()).padding(bottom = GiroTokens.spaceStackLg),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(
                    text = title,
                    modifier = Modifier.fillMaxWidth().padding(bottom = GiroDialogSpec.titleMarginBottom).semantics { heading() },
                    color = spec.titleColor,
                    textAlign = TextAlign.Center,
                    style = GiroTheme.typography.titleLarge.copy(fontSize = GiroDialogSpec.titleFontSize, fontWeight = GiroDialogSpec.titleFontWeight),
                )
                content()
            }
            FlowRow(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapXs),
                verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapXs),
            ) {
                GiroButton(stringResource(Res.string.giro_cancel), onDismiss, Modifier.weight(1f), GiroButtonVariant.Outlined)
                GiroButton(stringResource(Res.string.giro_save), onSave, Modifier.weight(1f), enabled = canSave)
            }
        }
    }
}
