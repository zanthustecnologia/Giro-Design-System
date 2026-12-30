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
        "components/Calendar.kt" to mapOf(
            "7" to "os dias da semana",
            "6" to "as semanas à vista, para a altura não mudar de um mês para o outro",
            "12" to "os meses do ano",
            "20" to "os anos à vista, como no React",
            "4" to "as colunas da grade de meses e de anos, como no React",
            "180f" to "meia volta da seta, em graus",
        ),
        "components/GiroAutocomplete.kt" to mapOf(
            "200L" to "o tempo entre o toque no teclado virtual e a letra chegar ao campo",
        ),
        "components/GiroBadge.kt" to mapOf(
            "99" to "o maior número que aparece inteiro, como no React",
            "0.3f" to "quanto do contador sai do canto: fixo no React, sem token",
        ),
        "components/GiroBottomSheet.kt" to mapOf(
            "32" to "a largura da alça: a do Material, como no Flutter",
            "4" to "a altura da alça: a do Material, como no Flutter",
        ),
        "components/GiroButton.kt" to mapOf(
            "360f" to "uma volta do spinner, em graus",
            "1000" to "o tempo de uma volta do spinner, como no Flutter",
        ),
        "components/GiroCheckbox.kt" to mapOf("18" to "o lado da caixa: fixo no React, sem token"),
        "components/GiroDialog.kt" to mapOf(
            "1024" to "a largura até onde o diálogo é o compacto: a do React",
            "1.3f" to "a entrelinha do texto: fixa no React, sem token",
        ),
        "components/GiroDrawer.kt" to mapOf(
            "768" to "a largura até onde o painel ocupa a tela inteira: a do React",
        ),
        "components/GiroFileUpload.kt" to mapOf(
            "3" to "o traço e o vão da borda, em espessuras: os do CSS nos navegadores",
            "18" to "quantas letras do nome aparecem na miniatura, como no React",
        ),
        "components/GiroFilter.kt" to mapOf("4" to "até quantos itens a lista dispensa a busca, como no React"),
        "components/GiroListItem.kt" to mapOf("180f" to "meia volta da seta, em graus"),
        "components/GiroMenu.kt" to mapOf(
            "400" to "a altura máxima do menu preso ao botão: a do React",
        ),
        "components/GiroNavigationBar.kt" to mapOf("20" to "a folga do ícone no indicador: a do Material, como no Flutter"),
        "components/GiroQuantity.kt" to mapOf(
            "10" to "a base decimal",
            "1L" to "um",
            "9" to "o último algarismo",
            "0.0" to "zero",
            "1.0" to "um",
            "9999" to "o maior número, se o app não disser outro: o do React",
        ),
        "components/GiroRadioGroup.kt" to mapOf(
            "20" to "o lado do círculo: fixo no React, sem token",
            "10" to "o lado do indicador: fixo no React, sem token",
        ),
        "components/GiroSelect.kt" to mapOf(
            "300" to "a altura máxima da lista presa ao campo: a do React",
        ),
        "components/GiroSlider.kt" to mapOf(
            "0.01f" to "o passo do teclado num valor livre, 1% da faixa",
            "10" to "quantos passos anda o Page Up",
        ),
        "components/GiroSwitch.kt" to mapOf(
            "54" to "a largura: fixa no React, sem token",
            "34" to "a altura: fixa no React, sem token",
            "22" to "o botão desligado: fixo no React, sem token",
            "26" to "o botão ligado: fixo no React, sem token",
        ),
        "components/GiroTable.kt" to mapOf("0.4f" to "a seta de uma coluna que não ordena: fixa no React, sem token"),
        "components/GiroTimePicker.kt" to mapOf(
            "24" to "as horas do dia",
            "12" to "as horas de meio dia",
            "60" to "os minutos da hora",
            "5" to "as linhas à vista, como no Figma",
            "200" to "quantas vezes a lista se repete, para parecer sem fim",
            "1.5f" to "o quanto a letra pode crescer sem as colunas passarem da caixa",
        ),
        "components/GiroToast.kt" to mapOf(
            "5000L" to "o tempo na tela, o do React",
            "5" to "quantos avisos cabem, como no React",
            "360" to "a largura até onde a tela é pequena: a do React",
            "1024" to "a largura até onde a tela é média: a do React",
            "329" to "a menor largura: fixa no React, sem token",
            "532" to "a maior largura: fixa no React, sem token",
            "50" to "o quanto arrastar para fechar: o do Radix, que o React usa",
            "1.3f" to "a entrelinha do título: fixa no React, sem token",
        ),
        "components/GiroTooltip.kt" to mapOf(
            "10" to "a folga até o elemento: fixa no React, sem token",
            "700L" to "a espera para abrir com o mouse, a do React",
            "300L" to "a espera para fechar, para dar tempo de levar o mouse até a dica",
            "1500L" to "o tempo de leitura depois de segurar, o do Material",
        ),
        "components/GiroVerificationCode.kt" to mapOf(
            "6" to "quantas caixas, se o app não disser outro número",
            "9" to "o último algarismo",
        ),
        "components/SlidingPanel.kt" to mapOf(
            "125" to "a velocidade com que o arrastar fecha, em dp por segundo: a do Material",
            "0.5f" to "metade do caminho",
        ),
    )
    // O date/ só tem conta de calendário: nada nele aparece na tela.
    private val ignored = listOf("tokens/", "icons/", "date/")

    private val number = Regex("""(?<![\w.${'$'}"%])\d+(\.\d+)?[fL]?(?![\w"%])""")
    private val color = Regex("""Color\(0x|Color\.(?!Transparent\b|Unspecified\b|Companion\b)[A-Z]\w+|\bIcons\.\w+""")

    @Test
    fun `o código escrito à mão não tem cor medida nem ícone do Material solto`() {
        val root = File("src/commonMain/kotlin/com/zanthus/giro")
        val found = root.walk().filter { it.extension == "kt" }.flatMap { file ->
            val path = file.relativeTo(root).invariantSeparatorsPath
            if (ignored.any(path::startsWith)) return@flatMap emptyList()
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
