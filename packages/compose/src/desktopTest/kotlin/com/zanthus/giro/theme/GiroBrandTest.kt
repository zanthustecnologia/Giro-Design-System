package com.zanthus.giro.theme

import androidx.compose.ui.graphics.Color
import com.zanthus.giro.tokens.GiroBrand
import com.zanthus.giro.tokens.GiroBrandDark
import com.zanthus.giro.tokens.GiroColorScheme
import com.zanthus.giro.tokens.GiroPalette
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class GiroBrandTest {
    @Test
    fun `sem marca do produto a paleta é a do Giro nos dois temas`() {
        // Inclui os tons calculados: a conta dá o mesmo hex dos tokens.
        assertEquals(GiroPalette(), GiroBrand.Giro.palette(isDark = false))
        assertEquals(GiroPalette(), GiroBrand.Giro.palette(isDark = true))
    }

    @Test
    fun `os tons que a marca não informa saem das cores dela`() {
        val palette = GiroBrand(brandPrimary100 = Color(0xFF000000), brandPrimary300 = Color(0xFF646464), brandPrimary500 = Color(0xFF0A0A0A)).palette(isDark = false)

        assertEquals(Color(0xFF323232), palette.brandPrimary200)
        assertEquals(Color(0xFF2E2E2E), palette.brandPrimary400)
    }

    @Test
    fun `o escuro troca só o que a marca define para ele`() {
        val brand = GiroBrand(brandPrimary500 = Color.Red, dark = GiroBrandDark(brandPrimary500 = Color.Green))

        assertEquals(Color.Red, brand.palette(isDark = false).brandPrimary500)
        assertEquals(Color.Green, brand.palette(isDark = true).brandPrimary500)
        assertEquals(brand.palette(isDark = false).brandPrimary600, brand.palette(isDark = true).brandPrimary600)
    }

    @Test
    fun `um tom informado no claro não vale no escuro que mudou as cores de onde ele sai`() {
        val brand = GiroBrand(brandPrimary400 = Color.Yellow, dark = GiroBrandDark(brandPrimary500 = Color.Black, brandPrimary300 = Color.Black))

        assertEquals(Color.Yellow, brand.palette(isDark = false).brandPrimary400)
        assertEquals(Color.Black, brand.palette(isDark = true).brandPrimary400)
    }

    @Test
    fun `a ação primária é o 500 no claro e o 400 no escuro`() {
        assertEquals(GiroPalette().brandPrimary500, GiroColorScheme.light().interactivePrimaryDefault)
        assertEquals(GiroPalette().brandPrimary400, GiroColorScheme.dark().interactivePrimaryDefault)
    }

    @Test
    fun `a marca Giro passa em todos os pares de contraste`() = assertEquals(emptyList(), GiroBrand.Giro.contrastIssues())

    @Test
    fun `aponta o par reprovado com o tema`() {
        val issues = GiroBrand(brandPrimaryOn = GiroPalette().brandPrimary500).contrastIssues()

        assertTrue(issues.any { it.scale == "Primária" && !it.isDark && it.ratio < GiroBrand.MIN_CONTRAST }, "$issues")
    }

    @Test
    fun `o par dos dois temas confere o escuro só quando a marca tem cores próprias para ele`() {
        val white = Color.White
        val sameOnDark = GiroBrand(brandPrimary600 = white)
        val ownOnDark = GiroBrand(dark = GiroBrandDark(brandPrimary600 = white))

        assertTrue(sameOnDark.contrastIssues().none { it.isDark && it.label.startsWith("Hover") })
        assertTrue(ownOnDark.contrastIssues().any { it.isDark && it.label.startsWith("Hover") })
    }
}
