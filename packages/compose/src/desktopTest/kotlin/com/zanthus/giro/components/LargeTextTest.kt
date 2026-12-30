package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.Density
import kotlin.test.Test
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class LargeTextTest {
    @Test
    fun `com o texto do sistema a 200 por cento nada corta na altura`() = runComposeUiTest {
        giroContent {
            CompositionLocalProvider(LocalDensity provides Density(1f, fontScale = 2f)) {
                Column {
                    GiroAvatar(text = "Ág")
                    GiroAvatar(text = "Ág", size = GiroAvatarSize.Sm)
                    GiroBadge(count = 100)
                    GiroButton("Salvar", onClick = {})
                    GiroButton("Salvar", onClick = {}, size = GiroButtonSize.Sm)
                    GiroCheckbox(false, {}, label = "Aceito os termos")
                    GiroRadioGroup(listOf(GiroRadioItem(1, "Mensal")), 1, {})
                    GiroTextField("Ágil", {}, label = "Nome", helperText = "Ajuda")
                    GiroTextField("", {}, placeholder = "Nome", errorMessage = "Erro")
                }
            }
        }

        val texts = onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsActions.GetTextLayoutResult), useUnmergedTree = true).fetchSemanticsNodes()
        assertTrue(texts.size >= 12)
        for (node in texts) {
            val layout = mutableListOf<TextLayoutResult>().also { node.config[SemanticsActions.GetTextLayoutResult].action!!(it) }.first()
            val name = layout.layoutInput.text.text
            assertTrue(layout.size.height + 1 >= layout.multiParagraph.height, name)
            assertTrue(node.parent!!.boundsInRoot.height >= layout.size.height, "$name não cabe em ${node.parent!!.boundsInRoot}")
        }
    }
}
