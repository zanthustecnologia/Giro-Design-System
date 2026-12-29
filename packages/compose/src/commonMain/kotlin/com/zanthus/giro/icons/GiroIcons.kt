// Gerado por packages/compose/scripts/generate-icons.mjs, do @fluentui/react-icons (licença MIT).
// Não edite: mude a lista no script e rode `pnpm --filter giro_compose generate-icons`.

package com.zanthus.giro.icons

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.unit.dp

/** Os ícones que os componentes do Giro desenham por dentro. O app usa os ícones dele. */
internal object GiroIcons {
    val Checkmark12Filled: ImageVector by lazy {
        icon("Checkmark12Filled", 12, "M9.76 3.2c.3.29.32.76.04 1.06l-4.25 4.5a.75.75 0 0 1-1.08.02L2.22 6.53a.75.75 0 0 1 1.06-1.06l1.7 1.7L8.7 3.24a.75.75 0 0 1 1.06-.04Z")
    }

    val Dismiss16Regular: ImageVector by lazy {
        icon("Dismiss16Regular", 16, "m2.59 2.72.06-.07a.5.5 0 0 1 .63-.06l.07.06L8 7.29l4.65-4.64a.5.5 0 0 1 .7.7L8.71 8l4.64 4.65c.18.17.2.44.06.63l-.06.07a.5.5 0 0 1-.63.06l-.07-.06L8 8.71l-4.65 4.64a.5.5 0 0 1-.7-.7L7.29 8 2.65 3.35a.5.5 0 0 1-.06-.63l.06-.07-.06.07Z")
    }

    val SpinnerIos16Regular: ImageVector by lazy {
        icon("SpinnerIos16Regular", 16, "M2 8a6 6 0 1 1 6 6 .5.5 0 0 0 0 1 7 7 0 1 0-7-7 .5.5 0 0 0 1 0Z")
    }

    val Subtract12Filled: ImageVector by lazy {
        icon("Subtract12Filled", 12, "M2 6c0-.41.34-.75.75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 6Z")
    }
}

private fun icon(name: String, size: Int, vararg paths: String): ImageVector =
    ImageVector.Builder(name, size.dp, size.dp, size.toFloat(), size.toFloat()).apply {
        paths.forEach { addPath(addPathNodes(it), fill = SolidColor(Color.Black)) }
    }.build()
