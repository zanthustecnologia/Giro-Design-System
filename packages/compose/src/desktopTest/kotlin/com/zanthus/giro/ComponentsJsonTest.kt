package com.zanthus.giro

import java.io.File
import kotlin.test.Test
import kotlin.test.assertEquals

// O components.json diz a situação de cada componente do Giro no Compose: `giro` (pronto) ou
// `missing` (falta). Este teste confere que ele bate com o código.
class ComponentsJsonTest {
    @Test
    fun `os componentes prontos são os que o pacote exporta`() {
        val json = File("components.json").readText()
        val ready = Regex(""""status":\s*"giro",\s*"composable":\s*"(\w+)"""").findAll(json).map { it.groupValues[1] }.toSet()
        val exported = File("src/commonMain/kotlin/com/zanthus/giro/components").walk().filter { it.extension == "kt" }
            .flatMap { Regex("""@Composable\s+public fun (?:<\w+> )?(Giro\w+)""").findAll(it.readText()) }.map { it.groupValues[1] }.toSet()

        assertEquals(exported, ready)
    }

    @Test
    fun `cada componente tem uma situação conhecida`() {
        val statuses = Regex(""""status":\s*"(\w+)"""").findAll(File("components.json").readText()).map { it.groupValues[1] }.toSet()

        assertEquals(setOf("giro", "missing"), statuses)
    }
}
