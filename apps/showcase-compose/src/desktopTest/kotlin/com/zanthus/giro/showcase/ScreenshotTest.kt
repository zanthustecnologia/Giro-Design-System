package com.zanthus.giro.showcase

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.toAwtImage
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.SemanticsProperties
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.SemanticsMatcher
import androidx.compose.ui.test.captureToImage
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.v2.runSkikoComposeUiTest
import com.zanthus.giro.showcase.stories.stories
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens
import java.awt.image.BufferedImage
import java.io.File
import javax.imageio.ImageIO
import kotlin.math.abs
import kotlin.test.Test
import kotlin.test.assertEquals

/**
 * Compara a aba Variações de cada componente, ou a janela que ele abre, no claro e no escuro, com a imagem
 * guardada em `screenshots/`.
 *
 * Mudou o visual de propósito? Rode `pnpm --filter showcase-compose update-screenshots`, olhe as imagens e
 * faça commit delas.
 */
@OptIn(ExperimentalTestApi::class)
class ScreenshotTest {
    private val expected = File("screenshots")
    private val actual = File("build/screenshots")
    private val isUpdating = System.getProperty("screenshots") == "update"

    @Test
    fun `cada componente continua com o mesmo visual`() {
        if (isUpdating) expected.deleteRecursively()
        actual.deleteRecursively()
        val changed = stories.flatMap { story -> listOf("light", "dark").map { story to it } }.mapNotNull { (story, theme) ->
            val name = "${story.id}-$theme.png"
            val (image, texts) = draw(story, isDark = theme == "dark")
            if (isUpdating) {
                save(image, expected.resolve(name))
                return@mapNotNull null
            }
            val problem = expected.resolve(name).takeIf { it.exists() }?.let { difference(ImageIO.read(it), image, texts) } ?: "não tem imagem guardada".takeUnless { expected.resolve(name).exists() }
            problem?.let {
                save(image, actual.resolve(name))
                "$name: $it"
            }
        }

        assertEquals(emptyList(), changed, "O visual mudou. As imagens de agora estão em apps/showcase-compose/build/screenshots.")
    }

    @Test
    fun `cada imagem guardada é de um componente do showcase`() {
        val names = stories.flatMap { listOf("${it.id}-light.png", "${it.id}-dark.png") }.toSet()

        assertEquals(names, expected.list().orEmpty().toSet())
    }

    /** A imagem da aba Variações, ou da janela que o componente abre, e onde estão os textos nela. */
    private fun draw(story: Story, isDark: Boolean): Pair<BufferedImage, List<Rect>> {
        lateinit var image: BufferedImage
        lateinit var texts: List<Rect>
        runSkikoComposeUiTest(Size(WIDTH, HEIGHT)) {
            // Parado no começo, para uma animação sair sempre igual.
            mainClock.autoAdvance = false
            setContent {
                GiroTheme(isDark) {
                    Column(
                        Modifier.testTag("page").fillMaxWidth().background(GiroTheme.colors.backgroundDefault).padding(GiroTokens.spaceContainerSm),
                        Arrangement.spacedBy(GiroTokens.spaceStackLg),
                    ) { story.window?.invoke() ?: story.Variations() }
                }
            }
            val page = if (story.window == null) onNodeWithTag("page") else onNode(SemanticsMatcher.keyIsDefined(SemanticsProperties.PaneTitle))
            // A janela e o aviso aparecem aos poucos.
            if (story.window != null || story.animatesIn) mainClock.advanceTimeBy(1000)
            val origin = page.fetchSemanticsNode().boundsInRoot.topLeft
            image = page.captureToImage().toAwtImage()
            val hasText = SemanticsMatcher.keyIsDefined(SemanticsProperties.Text) or SemanticsMatcher.keyIsDefined(SemanticsProperties.EditableText)
            // O texto que o leitor de tela não lê, como o número de um dia do calendário: ele recebe a data inteira.
            val hidesText = SemanticsMatcher("esconde o texto do leitor de tela") { it.config.isClearingSemantics }
            texts = onAllNodes(hasText or hidesText, useUnmergedTree = true).fetchSemanticsNodes().map { it.boundsInRoot.translate(-origin) }
        }
        return image to texts
    }

    private fun save(image: BufferedImage, file: File) {
        file.parentFile.mkdirs()
        ImageIO.write(image, "png", file)
    }

    /**
     * Compara a cor média de cada quadrado de [BLOCK] pixels. O Windows, onde as imagens são gravadas, e o
     * Linux da CI desenham as letras com espessuras um pouco diferentes: onde há texto, a tolerância é maior.
     */
    private fun difference(before: BufferedImage, now: BufferedImage, texts: List<Rect>): String? {
        if (before.width != now.width || before.height != now.height) {
            return "era ${before.width}x${before.height} e agora é ${now.width}x${now.height}"
        }
        for (y in 0 until now.height step BLOCK) for (x in 0 until now.width step BLOCK) {
            val distance = average(before, x, y).zip(average(now, x, y)).maxOf { (a, b) -> abs(a - b) }
            val block = Rect(x.toFloat(), y.toFloat(), (x + BLOCK).toFloat(), (y + BLOCK).toFloat())
            if (distance > if (texts.any(block::overlaps)) TEXT_TOLERANCE else TOLERANCE) return "mudou perto de x=$x, y=$y (diferença de $distance em 255)"
        }
        return null
    }

    private fun average(image: BufferedImage, left: Int, top: Int): List<Int> {
        val pixels = (top until minOf(top + BLOCK, image.height)).flatMap { y -> (left until minOf(left + BLOCK, image.width)).map { image.getRGB(it, y) } }
        return listOf(16, 8, 0).map { shift -> pixels.sumOf { (it shr shift) and 0xFF } / pixels.size }
    }

    private companion object {
        const val WIDTH = 900f
        const val HEIGHT = 1200f
        const val BLOCK = 8
        const val TOLERANCE = 3
        const val TEXT_TOLERANCE = 32
    }
}
