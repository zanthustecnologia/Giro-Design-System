package com.zanthus.giro.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.shadow.Shadow
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.TextUnit
import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.fail

// Os tokens do Kotlin e o CSS saem do mesmo JSON, por geradores diferentes. Este teste lê o CSS
// gerado (packages/tokens/build/css), resolve os var() como o navegador e confere cada token: mesmo
// valor no claro, no escuro e com todas as cores da marca trocadas. É o par do tokens_css_test.dart.
class GiroTokensCssTest {
    private val core = read("core.css")
    private val semantic = read("semantic.css")
    private val components = read("components.css")
    private val dark = read("themes/dark.css")

    @Test
    fun `todo token do CSS tem um token no Kotlin e vice-versa`() {
        // A família tipográfica é da marca: no Compose vem do tema, não de um token.
        val css = (core.keys.filter { it.startsWith("--color-") } + semantic.keys + components.keys)
            .filterNot { "font-family" in it }.toSet()
        val kotlin = giroCssValues(GiroColorScheme.light()).keys

        assertEquals(emptySet(), css - kotlin, "no CSS e não no Kotlin")
        assertEquals(emptySet(), kotlin - css, "no Kotlin e não no CSS")
    }

    @Test
    fun `tema claro tem os mesmos valores do CSS`() = assertSame(GiroColorScheme.light(), resolver(isDark = false))

    @Test
    fun `tema escuro tem os mesmos valores do CSS com data-theme dark`() = assertSame(GiroColorScheme.dark(), resolver(isDark = true))

    @Test
    fun `com todas as cores da marca trocadas o Kotlin segue as referências do CSS`() {
        // Uma cor diferente para cada token core: um papel que aponte para outro tom falha.
        val brand = core.keys.filter { it.startsWith("--color-") }
            .withIndex().associate { (i, name) -> name to "#%06X".format(i + 1) }
        val palette = giroPaletteFromCss { Color(argb(brand.getValue(it))) }

        assertSame(GiroColorScheme.light(palette), resolver(isDark = false, brand))
        assertSame(GiroColorScheme.dark(palette), resolver(isDark = true, brand))
    }

    private fun read(file: String): Map<String, String> =
        Regex("""(--[a-z0-9-]+):\s*([^;]+);""").findAll(File("../tokens/build/css/$file").readText())
            .associate { it.groupValues[1] to it.groupValues[2].trim() }

    /** Os var() resolvidos no `<html>`: claro, ou escuro com `data-theme="dark"`, mais a marca. */
    private fun resolver(isDark: Boolean, brand: Map<String, String> = emptyMap()): (String) -> String {
        val vars = core + semantic + components + (if (isDark) dark else emptyMap()) + brand
        fun resolve(name: String): String {
            val value = vars[name] ?: fail("$name não existe no CSS")
            val ref = Regex("""^var\((--[a-z0-9-]+)\)$""").find(value) ?: return value
            return resolve(ref.groupValues[1])
        }
        return ::resolve
    }

    private fun assertSame(colors: GiroColorScheme, resolve: (String) -> String) =
        giroCssValues(colors).forEach { (name, value) -> assertSame(name, value, resolve(name)) }

    private fun assertSame(name: String, kotlin: Any, css: String) {
        val message = "$name: Kotlin $kotlin, CSS $css"
        when (kotlin) {
            is Color -> assertEquals(argb(css), kotlin.toArgb(), message)
            is Dp -> assertEquals(number(css), kotlin.value, message)
            is TextUnit -> {
                assertEquals(css.endsWith("em"), kotlin.isEm, message)
                assertEquals(number(css), kotlin.value, message)
            }
            is Float -> assertEquals(number(css), kotlin, message)
            is Int -> assertEquals(css, "${kotlin}ms", message)
            is FontWeight -> assertEquals(css.toInt(), kotlin.weight, message)
            is CubicBezierEasing -> assertEquals(numbers(css).let { (a, b, c, d) -> CubicBezierEasing(a, b, c, d) }, kotlin, message)
            is List<*> -> {
                val parts = css.split(",")
                assertEquals(parts.size, kotlin.size, message)
                parts.zip(kotlin.filterIsInstance<Shadow>()).forEach { (part, shadow) ->
                    val (measures, color) = part.split("#")
                    assertEquals(numbers(measures), listOf(shadow.offset.x, shadow.offset.y, shadow.radius, shadow.spread).map { it.value }, message)
                    assertEquals(argb("#${color.trim()}"), shadow.color.toArgb(), message)
                }
            }
            else -> fail("$name: tipo ${kotlin::class} sem comparação")
        }
    }

    private fun argb(css: String): Int {
        val hex = css.removePrefix("#")
        return ((if (hex.length == 8) hex.drop(6) else "FF") + hex.take(6)).toLong(16).toInt()
    }

    // 100% (redondo) vira 9999 no Kotlin: um raio maior que o lado dá círculo ou pílula.
    private fun number(css: String): Float = if (css == "100%") 9999f else css.removeSuffix("px").removeSuffix("em").toFloat()

    private fun numbers(css: String): List<Float> = Regex("""-?\d*\.?\d+""").findAll(css).map { it.value.toFloat() }.toList()
}
