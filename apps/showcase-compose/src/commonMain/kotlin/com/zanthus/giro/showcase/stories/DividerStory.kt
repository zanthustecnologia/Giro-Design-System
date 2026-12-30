package com.zanthus.giro.showcase.stories

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroDivider
import com.zanthus.giro.components.GiroOrientation
import com.zanthus.giro.showcase.Example
import com.zanthus.giro.showcase.Story
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDividerSpec
import com.zanthus.giro.tokens.GiroTokens

internal object DividerStory : Story("Divider", "Uma linha fina que separa grupos de conteúdo.") {
    private val orientation by choice("orientation", "Deitada, entre linhas, ou em pé, entre colunas.", GiroOrientation.entries.reversed())
    private val space by choice(
        "space",
        "O espaço que a linha ocupa, com ela no meio.",
        mapOf("padrão" to GiroDividerSpec.space, "nenhum" to 0.dp, "lg" to GiroTokens.spaceStackLg),
    )

    @Composable
    override fun Playground() = when (orientation) {
        GiroOrientation.Horizontal -> Column {
            Label("Cores")
            GiroDivider(space = space)
            Label("Ajustes")
        }
        GiroOrientation.Vertical -> Row(Modifier.height(IntrinsicSize.Min)) {
            Label("Cores")
            GiroDivider(orientation = GiroOrientation.Vertical, space = space)
            Label("Ajustes")
        }
    }

    @Composable
    override fun Variations() {
        Example("Entre linhas") {
            Column {
                Label("Cores")
                GiroDivider()
                Label("Tipografia")
                GiroDivider(Modifier.padding(horizontal = GiroTokens.spaceInsetMd))
                Label("Recuada, com padding")
            }
        }
        Example("Entre colunas") {
            Row(Modifier.height(IntrinsicSize.Min)) {
                Label("Claro")
                GiroDivider(orientation = GiroOrientation.Vertical)
                Label("Escuro")
            }
        }
    }

    @Composable
    private fun Label(text: String) = Text(text, style = GiroTheme.typography.bodyLarge)
}
