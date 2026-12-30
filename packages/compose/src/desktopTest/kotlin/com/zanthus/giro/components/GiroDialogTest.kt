package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.material3.Text
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.click
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.isDialog
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performMouseInput
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroDialogSpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroDialogTest {
    private val events = mutableListOf<String>()

    @Test
    fun `mostra o título, o texto e as duas ações, com o nome da janela`() = runComposeUiTest {
        giroContent { GiroDialog("Excluir?", "Excluir", {}, {}, text = "Não dá para desfazer.", secondaryAction = "Cancelar") }

        onNodeWithText("Excluir?").assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.Heading))
        onNode(SemanticsMatcher.expectValue(SemanticsProperties.PaneTitle, "Excluir?")).assertExists()
        onNodeWithText("Não dá para desfazer.").assertIsDisplayed()
        val cancel = onNodeWithText("Cancelar").getUnclippedBoundsInRoot()
        val delete = onNodeWithText("Excluir").getUnclippedBoundsInRoot()
        assertEquals(GiroDialogSpec.gap, delete.left - cancel.right)
    }

    @Test
    fun `cada botão chama a ação dele e, sem uma própria, o segundo fecha`() = runComposeUiTest {
        giroContent { GiroDialog("Excluir?", "Excluir", { events += "excluir" }, { events += "fechar" }, secondaryAction = "Cancelar") }

        onNodeWithText("Excluir").performClick()
        onNodeWithText("Cancelar").performClick()

        assertEquals(listOf("excluir", "fechar"), events)
    }

    @Test
    fun `sem segunda ação há um botão só`() = runComposeUiTest {
        giroContent { GiroDialog("Pronto", "Entendi", {}, {}, onSecondaryAction = { events += "outra" }) }

        onNodeWithText("Entendi").assertExists()
        onAllNodes(SemanticsMatcher.keyIsDefined(SemanticsProperties.Role)).fetchSemanticsNodes().let { assertEquals(1, it.size) }
    }

    @Test
    fun `o toque fora avisa o app`() = runComposeUiTest {
        giroContent { GiroDialog("Pronto", "Entendi", {}, { events += "fechar" }) }

        onNode(isDialog()).performMouseInput { click(Offset(20f, 20f)) }

        assertEquals(listOf("fechar"), events)
    }

    @Test
    fun `na janela compacta tem a largura do token, com o recuo e a borda por fora`() = runComposeUiTest {
        giroContent { GiroDialog("Pronto", "Entendi", {}, {}, Modifier.testTag("box")) }

        onNodeWithTag("box").assertWidthIsEqualTo(GiroDialogSpec.widthCompact + (GiroDialogSpec.padding + GiroDialogSpec.borderWidth) * 2)
        assertTrue(onNodeWithTag("box").shows(light.borderDefault))
    }

    @Test
    fun `o conteúdo longo rola e os botões continuam à vista`() = runComposeUiTest {
        giroContent {
            GiroDialog("Termos", "Aceitar", {}, {}, text = "Leia tudo") {
                Text("Começo")
                Box(Modifier.size(20.dp, 3000.dp))
                Text("Fim")
            }
        }

        onNodeWithText("Começo").assertIsDisplayed()
        onNodeWithText("Aceitar").assertIsDisplayed()
    }
}
