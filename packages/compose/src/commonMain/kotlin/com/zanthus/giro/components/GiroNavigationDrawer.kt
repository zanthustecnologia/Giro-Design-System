package com.zanthus.giro.components

import androidx.compose.foundation.border
import androidx.compose.foundation.focusGroup
import androidx.compose.foundation.focusable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.DrawerValue
import androidx.compose.material3.ModalDrawerSheet
import androidx.compose.material3.ModalNavigationDrawer
import androidx.compose.material3.Text
import androidx.compose.material3.rememberDrawerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusProperties
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.RectangleShape
import androidx.compose.ui.input.key.Key
import androidx.compose.ui.input.key.KeyEventType
import androidx.compose.ui.input.key.key
import androidx.compose.ui.input.key.onKeyEvent
import androidx.compose.ui.input.key.type
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroDrawerSpec
import com.zanthus.giro.tokens.GiroNavigationDrawerSpec
import com.zanthus.giro.tokens.GiroTokens
import kotlinx.coroutines.flow.drop

/** Um grupo de destinos do [GiroNavigationDrawer], com um título opcional. Uma linha separa um grupo do outro. */
public class GiroNavigationGroup(public val items: List<GiroNavigationItem>, public val title: String? = null)

/**
 * A gaveta com todas as seções do app, para quando não cabem na [GiroNavigationBar]. Abre pela esquerda, por
 * cima do [content].
 *
 * ```kotlin
 * var aberta by remember { mutableStateOf(false) }
 * GiroNavigationDrawer(
 *     open = aberta,
 *     onDismiss = { aberta = false },
 *     groups = listOf(GiroNavigationGroup(secoes), GiroNavigationGroup(ajustes, title = "Mais")),
 *     selectedIndex = atual,
 *     onSelect = { atual = it },
 * ) {
 *     Scaffold(topBar = { GiroAppBar("Cores", onMenu = { aberta = true }) }) { folga -> Secao(atual, Modifier.padding(folga)) }
 * }
 * ```
 *
 * Fecha ao escolher um destino, ao tocar fora, ao arrastar para a esquerda, no voltar do Android e com Esc.
 * Aberta, segura o foco do teclado; ao fechar, devolve a quem o tinha.
 *
 * @param onDismiss pede para fechar: mude o [open]. Também é chamado depois do [onSelect].
 * @param selectedIndex conta os destinos em sequência, de um grupo para o outro. `null` numa tela que não é de
 * nenhum deles.
 * @param header acima dos destinos, como a marca do app.
 */
@Composable
public fun GiroNavigationDrawer(
    open: Boolean,
    onDismiss: () -> Unit,
    groups: List<GiroNavigationGroup>,
    selectedIndex: Int?,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier,
    header: (@Composable () -> Unit)? = null,
    content: @Composable () -> Unit,
) {
    val box = GiroDrawerSpec(GiroTheme.colors)
    val state = rememberDrawerState(if (open) DrawerValue.Open else DrawerValue.Closed)
    val sheetFocus = remember { FocusRequester() }
    val contentFocus = remember { FocusRequester() }
    val isOpen by rememberUpdatedState(open)
    val dismiss by rememberUpdatedState(onDismiss)
    // Fechada, a gaveta fica vazia: o Material só a tira da tela, e o Tab ainda pararia nos destinos.
    val isShown = open || state.isOpen || state.isAnimationRunning

    LaunchedEffect(open) {
        if (open) {
            contentFocus.saveFocusedChild()
            sheetFocus.requestFocus()
            state.open()
        } else {
            if (state.isOpen || state.isAnimationRunning) contentFocus.restoreFocusedChild()
            state.close()
        }
    }
    // O toque fora, o arrastar e o voltar fecham a gaveta por dentro do Material. Aqui o app fica sabendo.
    LaunchedEffect(state) {
        snapshotFlow { state.isOpen }.drop(1).collect { if (!it && isOpen) dismiss() }
    }

    ModalNavigationDrawer(
        drawerContent = {
            ModalDrawerSheet(
                drawerState = state,
                modifier = Modifier
                    .width(GiroNavigationDrawerSpec.width)
                    .border(GiroDrawerSpec.borderWidth, box.border)
                    .focusRequester(sheetFocus)
                    // O Material atende o voltar do Android, mas não o Esc.
                    .onKeyEvent { event ->
                        val isEsc = open && event.key == Key.Escape && event.type == KeyEventType.KeyDown
                        if (isEsc) onDismiss()
                        isEsc
                    }
                    .focusProperties { onExit = { if (isOpen) cancelFocusChange() } }
                    .focusable(isShown),
                drawerShape = RectangleShape,
                drawerContainerColor = box.background,
                drawerContentColor = box.contentColor,
                drawerTonalElevation = 0.dp,
            ) {
                if (isShown) {
                    Destinations(groups, selectedIndex, header) { index ->
                        onSelect(index)
                        onDismiss()
                    }
                }
            }
        },
        modifier = modifier,
        drawerState = state,
        // Fechada, o arrastar é do conteúdo e do voltar do Android.
        gesturesEnabled = state.isOpen,
        scrimColor = box.overlay.copy(alpha = GiroTokens.opacityScrim),
    ) {
        // Atrás da gaveta, o conteúdo some para o leitor de tela.
        Box(Modifier.focusRequester(contentFocus).focusGroup().then(if (open) Modifier.clearAndSetSemantics {} else Modifier)) { content() }
    }
}

@Composable
private fun Destinations(groups: List<GiroNavigationGroup>, selectedIndex: Int?, header: (@Composable () -> Unit)?, onClick: (Int) -> Unit) {
    val spec = GiroNavigationDrawerSpec(GiroTheme.colors)
    val colors = NavigationColors(
        indicator = spec.indicatorBackground,
        icon = spec.iconColor,
        iconSelected = spec.iconColorSelected,
        iconDisabled = spec.iconColorDisabled,
        label = spec.labelColor,
        labelSelected = spec.labelColorSelected,
        labelDisabled = spec.labelColorDisabled,
    )
    val all = groups.flatMap { it.items }
    val arrows = rememberArrowKeys(all.size, vertical = true, canFocus = { all[it].enabled })
    val firsts = groups.runningFold(0) { first, group -> first + group.items.size }

    Column(Modifier.verticalScroll(rememberScrollState()).padding(GiroTokens.spaceInsetSm).selectableGroup()) {
        header?.invoke()
        groups.forEachIndexed { position, group ->
            if (position > 0) GiroDivider(Modifier.padding(horizontal = GiroTokens.spaceInsetMd))
            if (group.title != null) {
                Text(
                    text = group.title,
                    modifier = Modifier.padding(horizontal = GiroTokens.spaceInsetMd, vertical = GiroTokens.spaceStackXs).semantics { heading() },
                    style = GiroTheme.typography.titleSmall,
                )
            }
            group.items.forEachIndexed { offset, item ->
                val index = firsts[position] + offset
                Destination(item, index == selectedIndex, { onClick(index) }, colors, arrows.item(index))
            }
        }
    }
}

@Composable
private fun Destination(item: GiroNavigationItem, isSelected: Boolean, onClick: () -> Unit, colors: NavigationColors, modifier: Modifier) {
    val interaction = remember { MutableInteractionSource() }

    Row(
        modifier = modifier
            .fillMaxWidth()
            .heightIn(min = GiroNavigationDrawerSpec.itemHeight)
            .indicator(interaction, isSelected, item.enabled, colors.indicator, GiroNavigationDrawerSpec.indicatorRadius)
            .destination(item, isSelected, interaction, onClick)
            .padding(horizontal = GiroTokens.spaceInsetMd),
        horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapSm),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        NavigationIcon(item, isSelected, GiroNavigationDrawerSpec.iconSize, colors)
        Text(
            text = item.label,
            modifier = Modifier.weight(1f),
            color = colors.label(isSelected, item.enabled),
            style = GiroTheme.typography.labelLarge.copy(fontSize = GiroNavigationDrawerSpec.labelFontSize, fontWeight = GiroNavigationDrawerSpec.labelFontWeight),
        )
    }
}
