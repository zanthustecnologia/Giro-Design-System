package com.zanthus.giro.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.material3.LocalContentColor
import androidx.compose.material3.LocalTextStyle
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import com.zanthus.giro.tokens.GiroBrand
import com.zanthus.giro.tokens.GiroColorScheme
import com.zanthus.giro.tokens.GiroTokens
import kotlin.math.abs
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroThemeTest {
    @Test
    fun `leva as cores do tema e da marca para o Giro e para o Material`() = runComposeUiTest {
        val brand = GiroBrand(brandPrimary500 = Color.Magenta)
        lateinit var colors: GiroColorScheme
        lateinit var material: ColorScheme
        var content = Color.Unspecified
        setContent {
            GiroTheme(darkTheme = false, brand = brand) {
                colors = GiroTheme.colors
                material = MaterialTheme.colorScheme
                content = LocalContentColor.current
            }
        }

        assertEquals(Color.Magenta, colors.interactivePrimaryDefault)
        assertEquals(Color.Magenta, material.primary)
        assertEquals(colors.surfaceDefault, material.surface)
        assertEquals(colors.textPrimary, content)
    }

    @Test
    fun `o tema escuro usa os papéis do escuro`() = runComposeUiTest {
        lateinit var colors: GiroColorScheme
        setContent { GiroTheme(darkTheme = true) { colors = GiroTheme.colors } }

        assertEquals(GiroColorScheme.dark(), colors)
    }

    @Test
    fun `a fonte da marca vale na tipografia e no texto solto`() = runComposeUiTest {
        lateinit var typography: Typography
        lateinit var text: TextStyle
        setContent {
            GiroTheme(brand = GiroBrand(fontFamily = FontFamily.Monospace)) {
                typography = GiroTheme.typography
                text = LocalTextStyle.current
            }
        }

        assertEquals(FontFamily.Monospace, typography.labelLarge.fontFamily)
        assertEquals(FontFamily.Monospace, text.fontFamily)
        assertEquals(GiroTokens.fontSizeBodyMd, text.fontSize)
    }

    @Test
    fun `cada papel do Material fica perto do tamanho do Material 3`() {
        val material = Typography().styles()
        giroTypography(FontFamily.Default).styles().zip(material).forEach { (giro, base) ->
            val gap = abs(giro.fontSize.value - base.fontSize.value) / base.fontSize.value
            assertTrue(gap <= 0.2f, "Giro ${giro.fontSize}, Material ${base.fontSize}")
        }
    }

    @Test
    fun `fora do GiroTheme avisa o que falta`() {
        val error = assertFailsWith<IllegalStateException> { runComposeUiTest { setContent { GiroTheme.colors } } }

        assertTrue("GiroTheme" in error.message.orEmpty())
    }

    private fun Typography.styles() = listOf(
        displayLarge, displayMedium, displaySmall, headlineLarge, headlineMedium, headlineSmall, titleLarge, titleMedium,
        titleSmall, bodyLarge, bodyMedium, bodySmall, labelLarge, labelMedium, labelSmall,
    )
}
