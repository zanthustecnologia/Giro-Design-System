package com.zanthus.giro

import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals

// Cor e medida vêm dos tokens (tokens/, gerados). Este teste acusa valor solto no código escrito à mão:
// cor literal, ícone do Material e número. Comentários ficam de fora. É o par do no_loose_values_test.dart.
class NoLooseValuesTest {
    // Zero e um (nada, um, proporção inteira) e dois (metade) valem em qualquer lugar. Outras exceções
    // ficam aqui, cada uma com o motivo.
    private val allowed = setOf("0", "0f", "1", "1f", "2")
    private val exceptions = mapOf(
        "theme/GiroBrandContrast.kt" to mapOf("0.05f" to "constante da fórmula de contraste da WCAG 2.x"),
        "components/GiroButton.kt" to mapOf(
            "360f" to "uma volta do spinner, em graus",
            "1000" to "o tempo de uma volta do spinner, como no Flutter",
        ),
        "components/GiroCheckbox.kt" to mapOf("18" to "o lado da caixa: fixo no React, sem token"),
    )
    private val generated = listOf("tokens/", "icons/")

    private val number = Regex("""(?<![\w.${'$'}"%])\d+(\.\d+)?f?(?![\w"%])""")
    private val color = Regex("""Color\(0x|Color\.(?!Transparent\b|Unspecified\b|Companion\b)[A-Z]\w+|\bIcons\.\w+""")

    @Test
    fun `o código escrito à mão não tem cor medida nem ícone do Material solto`() {
        val root = File("src/commonMain/kotlin/com/zanthus/giro")
        val found = root.walk().filter { it.extension == "kt" }.flatMap { file ->
            val path = file.relativeTo(root).invariantSeparatorsPath
            if (generated.any(path::startsWith)) return@flatMap emptyList()
            val known = exceptions[path].orEmpty().keys + allowed
            file.readText().replace(Regex("""/\*.*?\*/""", RegexOption.DOT_MATCHES_ALL)) { "\n".repeat(it.value.count { c -> c == '\n' }) }
                .lines().flatMapIndexed { i, line ->
                    val code = line.substringBefore("//").takeUnless { it.startsWith("import") }.orEmpty()
                    (color.findAll(code) + number.findAll(code)).map { it.value }.filter { it !in known }.map { "$path:${i + 1}: $it" }
                }
        }.toList()

        assertEquals(emptyList(), found, "Use um token, ou registre a exceção com o motivo.")
    }
}
