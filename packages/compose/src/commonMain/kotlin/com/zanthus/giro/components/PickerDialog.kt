package com.zanthus.giro.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextAlign
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_cancel
import com.zanthus.giro.resources.giro_save
import com.zanthus.giro.tokens.GiroDialogSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/** A caixa dos seletores de data e hora: o que se escolhe nela só vale depois de Salvar. */
@Composable
internal fun PickerDialog(
    title: String,
    onDismiss: () -> Unit,
    onSave: () -> Unit,
    canSave: Boolean,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
) = DialogBox(
    title = title,
    onDismiss = onDismiss,
    width = GiroDialogSpec.widthCompact,
    titleAlign = TextAlign.Center,
    gap = GiroTokens.spaceStackLg,
    modifier = modifier,
    actions = {
        GiroButton(stringResource(Res.string.giro_cancel), onDismiss, Modifier.weight(1f), GiroButtonVariant.Outlined)
        GiroButton(stringResource(Res.string.giro_save), onSave, Modifier.weight(1f), enabled = canSave)
    },
    actionsArrangement = Arrangement.spacedBy(GiroTokens.spaceGapXs),
) {
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally, content = content)
}
