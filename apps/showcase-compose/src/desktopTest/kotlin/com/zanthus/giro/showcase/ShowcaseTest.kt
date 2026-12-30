package com.zanthus.giro.showcase

import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertIsSelected
import androidx.compose.ui.test.hasSetTextAction
import androidx.compose.ui.test.hasText
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performTextReplacement
import androidx.compose.ui.test.v2.runComposeUiTest
import com.zanthus.giro.showcase.stories.stories
import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class ShowcaseTest {
    @Test
    fun `cada componente pronto do components json tem a sua story`() {
        val json = File("../../packages/compose/components.json").readText()
        val ready = Regex(""""(\w+)":\s*\{\s*"status":\s*"giro"""").findAll(json).map { it.groupValues[1] }.toList()

        assertEquals(ready, stories.map { it.name })
    }

    @Test
    fun `toda story abre nas duas abas no claro e no escuro`() {
        for (story in stories) for (tab in StoryTab.entries) for (isDark in listOf(false, true)) runComposeUiTest {
            val location = Location().also {
                it.story = story
                it.tab = tab
                it.darkTheme = isDark
            }
            setContent { ShowcaseApp(location) }

            onNodeWithText(story.description).assertExists()
            onNode(hasText(tab.title)).assertIsSelected()
        }
    }

    @Test
    fun `o controle muda o componente e o botão de tema troca o tema`() = runComposeUiTest {
        val location = Location().also { it.path = "button/playground" }
        setContent { ShowcaseApp(location) }

        onNode(hasText("text") and hasSetTextAction()).performTextReplacement("Publicar")
        onNode(hasText("Publicar") and !hasSetTextAction()).assertExists()

        onNodeWithContentDescription("Usar o tema escuro").performClick()
        assertTrue(location.darkTheme)
    }

    @Test
    fun `o endereço leva ao componente à aba e ao tema`() {
        val location = Location()
        location.path = "text-field/variacoes?theme=dark"

        assertEquals("TextField", location.story.name)
        assertEquals(StoryTab.Variations, location.tab)
        assertEquals("text-field/variacoes?theme=dark", location.path)
    }

    @Test
    fun `um endereço vazio ou que não existe abre a primeira story`() {
        for (path in listOf("", "nada", "nada/nada?x=1")) {
            val location = Location().also { it.path = path }

            assertEquals("${stories.first().id}/playground", location.path)
        }
    }
}
