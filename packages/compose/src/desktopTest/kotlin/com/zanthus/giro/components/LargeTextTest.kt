package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.dp
import kotlin.test.Test
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class LargeTextTest {
    @Test
    fun `com o texto do sistema a 200 por cento nada corta na altura`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                // Em duas colunas, para tudo caber na altura da janela do teste.
                Row {
                    Column(Modifier.width(400.dp)) {
                        GiroAvatar(text = "Ág")
                        GiroAvatar(text = "Ág", size = GiroAvatarSize.Sm)
                        GiroBadge(count = 100)
                        GiroButton("Salvar", onClick = {})
                        GiroButton("Salvar", onClick = {}, size = GiroButtonSize.Sm)
                        GiroChips("Ágil", onRemove = {})
                        GiroListItem("Ágil", subtext = "Segunda linha")
                        GiroAppBar("Ágil")
                        GiroNavigationBar(listOf(navigationItem("Ágil")), 0, {})
                    }
                    Column(Modifier.width(400.dp)) {
                        GiroTabBar(listOf("Ágil"), 0, {})
                        GiroToggleButton("Ágil", pressed = true, onPressedChange = {}, size = GiroToggleButtonSize.Sm)
                        GiroCheckbox(false, {}, label = "Aceito os termos")
                        GiroRadioGroup(listOf(GiroRadioItem(1, "Mensal")), 1, {})
                        GiroTextField("Ágil", {}, label = "Nome", helperText = "Ajuda")
                        GiroTextField("", {}, placeholder = "Nome", errorMessage = "Erro")
                    }
                }
            }
        }

        val texts = onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsActions.GetTextLayoutResult), useUnmergedTree = true).fetchSemanticsNodes()
        assertTrue(texts.size >= 19)
        for (node in texts) {
            val layout = mutableListOf<TextLayoutResult>().also { node.config[SemanticsActions.GetTextLayoutResult].action!!(it) }.first()
            val name = layout.layoutInput.text.text
            assertTrue(layout.size.height + 1 >= layout.multiParagraph.height, name)
            assertTrue(node.parent!!.boundsInRoot.height >= layout.size.height, "$name não cabe em ${node.parent!!.boundsInRoot}")
        }
    }
}
