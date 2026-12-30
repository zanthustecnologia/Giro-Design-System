package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.getUnclippedBoundsInRoot
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroAppBarSpec
import com.zanthus.giro.tokens.GiroColorScheme
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroAppBarTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val back = if (isEnglish) "Back" else "Voltar"
    private val menu = if (isEnglish) "Open menu" else "Abrir menu"

    private fun ComposeUiTest.bar(isDark: Boolean = false, content: @Composable () -> Unit) = giroContent(isDark) {
        Box(Modifier.testTag("bar").width(360.dp)) { content() }
    }

    @Test
    fun `tem a altura o fundo e a linha do token no claro e no escuro`() {
        for (isDark in listOf(false, true)) runComposeUiTest {
            val spec = GiroAppBarSpec(if (isDark) GiroColorScheme.dark() else light)
            bar(isDark) { GiroAppBar("Cores") }

            onNodeWithTag("bar").assertHeightIsEqualTo(GiroAppBarSpec.height)
            assertTrue(onNodeWithTag("bar").shows(spec.background))
            assertTrue(onNodeWithTag("bar").shows(spec.border))
        }
    }

    @Test
    fun `o título é um cabeçalho recuado pelo token`() = runComposeUiTest {
        bar { GiroAppBar("Cores") }

        val title = onNodeWithText("Cores").assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.Heading))
        val left = title.getUnclippedBoundsInRoot().left - onNodeWithTag("bar").getUnclippedBoundsInRoot().left
        // O nó inclui o recuo: o texto começa a um paddingInline da borda.
        assertTrue(left <= GiroAppBarSpec.paddingInline)
    }

    @Test
    fun `o voltar e o menu têm nome e chamam a ação`() {
        val calls = mutableListOf<String>()
        runComposeUiTest {
            bar { GiroAppBar("Cores", onBack = { calls += "voltar" }) }
            onNodeWithContentDescription(back).performClick()
        }
        runComposeUiTest {
            bar { GiroAppBar("Cores", onMenu = { calls += "menu" }) }
            onNodeWithContentDescription(menu).performClick()
        }

        assertEquals(listOf("voltar", "menu"), calls)
    }

    @Test
    fun `não aceita voltar e menu juntos`() {
        assertFailsWith<IllegalArgumentException> { runComposeUiTest { bar { GiroAppBar("Cores", onBack = {}, onMenu = {}) } } }
    }

    @Test
    fun `um título longo não empurra as ações para fora`() = runComposeUiTest {
        bar { GiroAppBar("Um título longo demais para caber numa barra de celular", onBack = {}) { GiroButton("Buscar", {}, variant = GiroButtonVariant.Bar, icon = {}) } }

        val end = onNodeWithTag("bar").getUnclippedBoundsInRoot().right
        assertTrue(onNodeWithContentDescription("Buscar").getUnclippedBoundsInRoot().right < end)
        onNodeWithTag("bar").assertHeightIsEqualTo(GiroAppBarSpec.height)
    }
}
