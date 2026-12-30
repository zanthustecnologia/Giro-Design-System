package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.assert
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.assertIsNotEnabled
import androidx.compose.ui.test.hasStateDescription
import androidx.compose.ui.test.isRoot
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performKeyInput
import androidx.compose.ui.test.performTouchInput
import androidx.compose.ui.test.pressKey
import androidx.compose.ui.test.topRight
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.geometry.Offset
import com.zanthus.giro.tokens.GiroFileUploadSpec
import java.util.Locale
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroFileUploadTest {
    private val isEnglish = Locale.getDefault().language == "en"
    private val spec = GiroFileUploadSpec(light)
    private val sketch = GiroFile("esboco.png", size = 10)
    private val notes = GiroFile("notas.pdf", size = 10)
    private var picks = 0

    private fun ComposeUiTest.upload(state: GiroFileUploadState, helperText: String? = null, errorMessage: String? = null, enabled: Boolean = true) = giroContent {
        GiroFileUpload(state, { picks++ }, "Escolher arquivos", Modifier.testTag("envio"), helperText, errorMessage, enabled = enabled)
    }

    private val ComposeUiTest.zone get() = onNodeWithContentDescription("Escolher arquivos", substring = true)

    private fun remove(name: String) = if (isEnglish) "Remove $name" else "Remover $name"

    @Test
    fun `o tipo vem do app ou da extensão`() {
        assertEquals("image/jpeg", GiroFile("Foto.JPG").type)
        assertEquals("image/heic", GiroFile("foto.jpg", mimeType = "IMAGE/heic").type)
        assertEquals("", GiroFile("sem-extensao").type)
    }

    @Test
    fun `o nome longo perde o meio e guarda a extensão`() {
        assertEquals("curto.pdf", "curto.pdf".shortened())
        assertEquals("relatorio-men….pdf", "relatorio-mensal-dez.pdf".shortened())
        assertEquals("umnomelongosemext…", "umnomelongosemextensao".shortened())
        assertEquals(18, "relatorio-mensal-dez.pdf".shortened().length)
        assertEquals("a.extensaolonguis…", "a.extensaolonguissimademais".shortened())
    }

    @Test
    fun `sem várias um arquivo novo troca o anterior`() {
        val state = GiroFileUploadState()

        state.add(listOf(sketch, notes))
        assertEquals(listOf(sketch), state.files)
        state.add(listOf(notes))
        assertEquals(listOf(notes), state.files)
        // Quem desistiu no seletor não perde o que tinha.
        state.add(emptyList())
        assertEquals(listOf(notes), state.files)
        assertEquals(null, state.problem)
    }

    @Test
    fun `aceita por extensão, por grupo e por tipo`() {
        val gif = GiroFile("a.gif")
        fun accepted(vararg accept: String) = GiroFileUploadState(accept.toList(), multiple = true).apply { add(listOf(sketch, notes, gif)) }.files

        assertEquals(listOf(notes), accepted(" .PDF "))
        assertEquals(listOf(sketch, gif), accepted("image/*"))
        assertEquals(listOf(sketch, notes), accepted("image/png", "application/pdf"))
        assertEquals(listOf(sketch, notes, gif), accepted())
    }

    @Test
    fun `o que não segue as regras fica de fora, com o motivo`() {
        val state = GiroFileUploadState(listOf("image/*"), multiple = true, maxFileSize = 10, maxFiles = 2)
        val big = GiroFile("grande.png", size = 11)

        state.add(listOf(notes, big))
        assertEquals(GiroFileProblem.TypeAndSize, state.problem)
        state.add(listOf(notes, sketch))
        assertEquals(GiroFileProblem.Type, state.problem)
        state.add(listOf(big))
        assertEquals(GiroFileProblem.Size, state.problem)
        assertEquals(listOf(sketch), state.files)
        state.add(listOf(GiroFile("b.png"), GiroFile("c.png")))
        assertEquals(GiroFileProblem.Limit, state.problem)
        assertEquals(2, state.files.size)

        state.remove(sketch)
        assertEquals(null, state.problem)
        state.clear()
        assertEquals(emptyList(), state.files)
    }

    @Test
    fun `a área abre o seletor no clique e no teclado`() = runComposeUiTest {
        upload(GiroFileUploadState(), helperText = "Até 5 MB")

        zone.assertHeightIsEqualTo(GiroFileUploadSpec.minHeight).performClick()
        onNode(isRoot()).performKeyInput { pressKey(Key.Tab); pressKey(Key.Enter) }

        assertEquals(2, picks)
        onNodeWithText("Até 5 MB").assertIsDisplayed()
        assertTrue(screenShows(spec.focusOutlineColor))
    }

    @Test
    fun `os arquivos aparecem com o nome ou a imagem e se contam`() = runComposeUiTest {
        val state = GiroFileUploadState(multiple = true)
        upload(state)
        state.add(listOf(notes, GiroFile("cor.png") { Box(Modifier.background(Color.Magenta)) }))
        waitForIdle()

        zone.assert(hasStateDescription(if (isEnglish) "2 files selected" else "2 arquivos selecionados"))
        assertTrue(screenShows(Color.Magenta))

        onNodeWithContentDescription(remove("notas.pdf")).performClick()
        waitForIdle()
        zone.assert(hasStateDescription(if (isEnglish) "1 file selected" else "1 arquivo selecionado"))
        assertEquals(listOf("cor.png"), state.files.map { it.name })
        assertEquals(0, picks)
    }

    @Test
    fun `o canto da miniatura remove e não abre o seletor`() = runComposeUiTest {
        val state = GiroFileUploadState(files = listOf(notes))
        upload(state)

        onNodeWithContentDescription(remove("notas.pdf")).performTouchInput { down(topRight + Offset(-1f, 1f)); up() }

        assertEquals(emptyList(), state.files)
        assertEquals(0, picks)
    }

    @Test
    fun `o erro das regras aparece e o do app toma o lugar dele`() = runComposeUiTest {
        val state = GiroFileUploadState(multiple = true, maxFiles = 1)
        state.add(listOf(sketch, notes))
        upload(state, helperText = "Ajuda")

        val limit = if (isEnglish) "You can't add more than 1 file." else "Não é possível adicionar mais de 1 arquivo."
        onNodeWithText(limit).assert(SemanticsMatcher.keyIsDefined(SemanticsProperties.LiveRegion))
        onNodeWithText("Ajuda").assertDoesNotExist()
        zone.assert(SemanticsMatcher.expectValue(SemanticsProperties.Error, limit))
        assertTrue(zone.shows(spec.borderError))
    }

    @Test
    fun `com o erro do app a área vazia mostra o alerta`() = runComposeUiTest {
        upload(GiroFileUploadState(), helperText = "Ajuda", errorMessage = "Sem conexão")

        onNodeWithText("Sem conexão").assertIsDisplayed()
        assertTrue(zone.shows(spec.alertIconBackground))
    }

    @Test
    fun `desabilitada não abre nem remove`() = runComposeUiTest {
        val state = GiroFileUploadState(files = listOf(notes))
        upload(state, enabled = false)

        zone.assertIsNotEnabled().performClick()
        onNodeWithContentDescription(remove("notas.pdf")).assertIsNotEnabled().performClick()

        assertEquals(0, picks)
        assertEquals(listOf(notes), state.files)
    }
}
