package com.zanthus.giro.showcase

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.zanthus.giro.components.GiroCheckbox
import com.zanthus.giro.components.GiroTextField
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroCheckboxSpec
import com.zanthus.giro.tokens.GiroTokens

/** Os controles do playground, um por parâmetro, feitos com os componentes do Giro. */
@Composable
internal fun Controls(story: Story, modifier: Modifier = Modifier) = Column(modifier, Arrangement.spacedBy(GiroTokens.spaceStackLg)) {
    story.controls.forEach { control ->
        when (control) {
            is Control.Text -> GiroTextField(control.state.value, { control.state.value = it }, label = control.label, helperText = control.description)

            is Control.Toggle -> Column {
                GiroCheckbox(control.state.value, { control.state.value = it }, label = control.label)
                Description(control, Modifier.padding(start = GiroCheckboxSpec.wrapperSize + GiroCheckboxSpec.gap))
            }

            is Control.Options -> Column(verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackXs)) {
                Text(control.label, style = GiroTheme.typography.labelLarge)
                Options(control.names, control.selected.value) { control.selected.value = it }
                Description(control)
            }
        }
    }
}

@Composable
private fun Description(control: Control, modifier: Modifier = Modifier) =
    Text(control.description, modifier, style = GiroTheme.typography.bodySmall, color = GiroTheme.colors.textSecondary)
