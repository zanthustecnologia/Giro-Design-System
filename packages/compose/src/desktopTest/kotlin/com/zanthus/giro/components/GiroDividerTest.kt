package com.zanthus.giro.components

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.test.ExperimentalTestApi
import androidx.compose.ui.test.assertHeightIsEqualTo
import androidx.compose.ui.test.assertWidthIsEqualTo
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.v2.runComposeUiTest
import androidx.compose.ui.unit.dp
import com.zanthus.giro.tokens.GiroDividerSpec
import kotlin.test.Test
import kotlin.test.assertTrue

@OptIn(ExperimentalTestApi::class)
class GiroDividerTest {
    private val spec = GiroDividerSpec(light)
    private val line = Modifier.testTag("line")

    @Test
    fun `deitada ocupa a largura e o espaço do token`() = runComposeUiTest {
        giroContent { Column(Modifier.width(100.dp)) { GiroDivider(line) } }

        onNodeWithTag("line").assertWidthIsEqualTo(100.dp).assertHeightIsEqualTo(GiroDividerSpec.space)
        assertTrue(onNodeWithTag("line").shows(spec.color))
    }

    @Test
    fun `em pé ocupa a altura do conteúdo ao lado`() = runComposeUiTest {
        giroContent {
            Row(Modifier.height(IntrinsicSize.Min)) {
                Box(Modifier.size(40.dp))
                GiroDivider(line, GiroOrientation.Vertical)
            }
        }

        onNodeWithTag("line").assertHeightIsEqualTo(40.dp).assertWidthIsEqualTo(GiroDividerSpec.space)
        assertTrue(onNodeWithTag("line").shows(spec.color))
    }

    @Test
    fun `sem espaço continua com a espessura da linha`() = runComposeUiTest {
        giroContent { Column(Modifier.width(100.dp)) { GiroDivider(line, space = 0.dp) } }

        onNodeWithTag("line").assertHeightIsEqualTo(GiroDividerSpec.thickness)
        assertTrue(onNodeWithTag("line").shows(spec.color))
    }
}
