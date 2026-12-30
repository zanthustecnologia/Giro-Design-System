package com.zanthus.giro.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.width
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.test.ComposeUiTest
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertRangeInfoEquals
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroProgressIndicatorSpec
import kotlin.test.Test
import kotlin.test.assertFalse
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroProgressIndicatorTest {
    private val spec = GiroProgressIndicatorSpec(light)
    private val named = Modifier.semantics { contentDescription = "Enviando" }

    private fun ComposeUiTest.indicator() = onNodeWithContentDescription("Enviando")

    @Test
    fun `diz o andamento e o limita entre 0 e 1`() = runComposeUiTest {
        var progress by mutableStateOf<Float?>(0.4f)
        var variant by mutableStateOf(GiroProgressVariant.Linear)
        giroContent { Column(Modifier.width(100.dp)) { GiroProgressIndicator(named, progress, variant) } }

        for (each in GiroProgressVariant.entries) {
            variant = each
            for ((value, expected) in listOf(0.4f to 0.4f, 1.5f to 1f, -1f to 0f, Float.NaN to 0f)) {
                progress = value
                indicator().assertRangeInfoEquals(ProgressBarRangeInfo(expected, 0f..1f))
            }
        }
    }

    @Test
    fun `sem andamento avisa que não se sabe quanto falta`() = runComposeUiTest {
        mainClock.autoAdvance = false
        giroContent { Column(Modifier.width(100.dp)) { GiroProgressIndicator(named) } }

        indicator().assertRangeInfoEquals(ProgressBarRangeInfo.Indeterminate)
    }

    @Test
    fun `a barra enche a trilha com as cores do token`() = runComposeUiTest {
        var progress by mutableStateOf(0.5f)
        giroContent { Column(Modifier.testTag("parent").width(100.dp)) { GiroProgressIndicator(named, progress) } }

        // A altura é a do pai: o Material aumenta a área da barra para o leitor de tela, mas não o desenho.
        onNodeWithTag("parent").assertWidthIsEqualTo(100.dp).assertHeightIsEqualTo(GiroProgressIndicatorSpec.linearHeight)
        assertTrue(indicator().shows(spec.color) && indicator().shows(spec.trackColor))

        progress = 1f
        assertFalse(indicator().shows(spec.trackColor))
    }

    @Test
    fun `o círculo usa o tamanho do token`() = runComposeUiTest {
        giroContent { GiroProgressIndicator(named, 0.5f, GiroProgressVariant.Circular) }

        indicator().assertWidthIsEqualTo(GiroProgressIndicatorSpec.circularSize).assertHeightIsEqualTo(GiroProgressIndicatorSpec.circularSize)
        assertTrue(indicator().shows(spec.color) && indicator().shows(spec.trackColor))
    }
}
