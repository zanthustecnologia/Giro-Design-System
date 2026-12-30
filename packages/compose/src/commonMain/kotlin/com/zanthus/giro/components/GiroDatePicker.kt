package com.zanthus.giro.components

import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextAlign
import com.zanthus.giro.date.GiroDate
import com.zanthus.giro.date.GiroDateRange
import com.zanthus.giro.date.padded
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_date_numeric
import com.zanthus.giro.resources.giro_date_range
import com.zanthus.giro.resources.giro_date_range_empty
import com.zanthus.giro.resources.giro_date_range_title
import com.zanthus.giro.resources.giro_date_title
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDialogSpec
import com.zanthus.giro.tokens.GiroTokens
import org.jetbrains.compose.resources.stringResource

/**
 * O seletor de data, numa caixa por cima da tela. Aparece enquanto estiver na composição.
 *
 * ```kotlin
 * var aberto by remember { mutableStateOf(false) }
 * GiroButton("Escolher data", onClick = { aberto = true })
 * if (aberto) {
 *     GiroDatePicker(
 *         selected = entrega,
 *         onSelect = {
 *             entrega = it
 *             aberto = false
 *         },
 *         onDismiss = { aberto = false },
 *         title = "Data de entrega",
 *         firstDate = GiroDate.today(),
 *     )
 * }
 * ```
 *
 * O ano, no alto, leva a qualquer mês. No teclado, as setas andam pelos dias, o Page Up e o Page Down pelos meses.
 *
 * @param selected a data marcada ao abrir.
 * @param onSelect a data escolhida, no Salvar.
 * @param onDismiss o Cancelar, o toque fora, o voltar do Android e o Esc: nada muda.
 * @param title diga qual data se escolhe.
 * @param firstDate a primeira data que se pode escolher. Sem ela, 1900.
 * @param lastDate a última data que se pode escolher. Sem ela, 2100.
 */
@Composable
public fun GiroDatePicker(
    selected: GiroDate?,
    onSelect: (GiroDate) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    firstDate: GiroDate = GiroDate.first,
    lastDate: GiroDate = GiroDate.last,
) {
    var date by remember { mutableStateOf(selected?.takeIf { it in firstDate..lastDate }) }

    PickerDialog(title ?: stringResource(Res.string.giro_date_title), onDismiss, { date?.let(onSelect) }, canSave = date != null, modifier) {
        Calendar(date?.let { GiroDateRange(it, it) }, { date = it }, firstDate..lastDate)
    }
}

/**
 * O seletor de um período, com início e fim.
 *
 * ```kotlin
 * GiroDatePicker(
 *     selected = periodo,
 *     onSelectRange = { periodo = it },
 *     onDismiss = { aberto = false },
 *     title = "Período do relatório",
 * )
 * ```
 *
 * O primeiro toque marca o início e o segundo, o fim. Outro toque começa de novo. Um dia só também vale.
 *
 * @param selected o período marcado ao abrir.
 * @param onSelectRange o período escolhido, no Salvar.
 */
@Composable
public fun GiroDatePicker(
    selected: GiroDateRange?,
    onSelectRange: (GiroDateRange) -> Unit,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    firstDate: GiroDate = GiroDate.first,
    lastDate: GiroDate = GiroDate.last,
) {
    var range by remember { mutableStateOf(selected?.takeIf { it.start >= firstDate && it.end <= lastDate }) }

    PickerDialog(title ?: stringResource(Res.string.giro_date_range_title), onDismiss, { range?.let(onSelectRange) }, canSave = range != null, modifier) {
        // O início e o fim podem ficar em meses diferentes, e o calendário só mostra um.
        Text(
            text = range?.let { stringResource(Res.string.giro_date_range, numeric(it.start), numeric(it.end)) } ?: stringResource(Res.string.giro_date_range_empty),
            modifier = Modifier.fillMaxWidth().padding(bottom = GiroTokens.spaceStackMd).semantics { liveRegion = LiveRegionMode.Polite },
            color = GiroDialogSpec(GiroTheme.colors).descriptionColor,
            textAlign = TextAlign.Center,
            style = GiroTheme.typography.bodyMedium,
        )
        Calendar(range, { range = range.next(it) }, firstDate..lastDate)
    }
}

@Composable
internal fun numeric(date: GiroDate): String = stringResource(Res.string.giro_date_numeric, date.day.padded(), date.month.padded(), date.year.toString())

/** O período depois de tocar em [date]. */
internal fun GiroDateRange?.next(date: GiroDate): GiroDateRange? = when {
    // Nada marcado ou um período já completo: começa de novo.
    this == null || start != end -> GiroDateRange(date, date)
    date == start -> null
    else -> GiroDateRange(minOf(date, start), maxOf(date, start))
}
