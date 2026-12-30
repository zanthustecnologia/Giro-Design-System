package com.zanthus.giro.showcase

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.key
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.zanthus.giro.components.GiroButton
import com.zanthus.giro.components.GiroButtonSize
import com.zanthus.giro.components.GiroButtonVariant
import com.zanthus.giro.components.GiroTabBar
import com.zanthus.giro.showcase.stories.stories
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroTokens

// As larguras são do layout deste catálogo. A quebra é o breakpoint de 1024 do Giro.
private val WideLayout = 1024.dp
private val NavWidth = 220.dp
private val ControlsWidth = 340.dp

/** O catálogo do Giro para Compose. */
@Composable
internal fun ShowcaseApp(location: Location) = GiroTheme(location.darkTheme) {
    BoxWithConstraints(Modifier.fillMaxSize().background(GiroTheme.colors.backgroundDefault).safeDrawingPadding()) {
        if (maxWidth >= WideLayout) {
            Row {
                Column(
                    Modifier
                        .width(NavWidth)
                        .fillMaxHeight()
                        .background(GiroTheme.colors.surfaceSubtle)
                        .verticalScroll(rememberScrollState())
                        .padding(GiroTokens.spaceContainerSm),
                    Arrangement.spacedBy(GiroTokens.spaceStackMd),
                ) {
                    Brand()
                    Column(Modifier.selectableGroup(), Arrangement.spacedBy(GiroTokens.spaceStack2xs)) {
                        stories.forEach { NavItem(it, location, Modifier.fillMaxWidth()) }
                    }
                }
                Page(location, isWide = true, Modifier.weight(1f))
            }
        } else {
            Column(Modifier.fillMaxSize()) {
                Column(
                    Modifier.fillMaxWidth().background(GiroTheme.colors.surfaceSubtle).padding(GiroTokens.spaceContainerSm),
                    Arrangement.spacedBy(GiroTokens.spaceStackXs),
                ) {
                    Brand()
                    FlowRow(Modifier.selectableGroup(), Arrangement.spacedBy(GiroTokens.spaceGap2xs)) {
                        stories.forEach { NavItem(it, location) }
                    }
                }
                Page(location, isWide = false, Modifier.weight(1f))
            }
        }
    }
}

@Composable
private fun Brand() = Text("Giro Compose", style = GiroTheme.typography.titleMedium)

@Composable
private fun NavItem(story: Story, location: Location, modifier: Modifier = Modifier) {
    val isSelected = story == location.story
    Text(
        text = story.name,
        style = GiroTheme.typography.labelLarge,
        color = if (isSelected) GiroTheme.colors.textBrand else GiroTheme.colors.textSecondary,
        modifier = modifier
            .clip(RoundedCornerShape(GiroTokens.radiusSm))
            .background(if (isSelected) GiroTheme.colors.surfaceBrandSubtle else GiroTheme.colors.surfaceSubtle)
            .selectable(isSelected, role = Role.Tab) { location.story = story }
            .padding(horizontal = GiroTokens.spaceInsetSm, vertical = GiroTokens.spaceInsetXs),
    )
}

@Composable
private fun Page(location: Location, isWide: Boolean, modifier: Modifier) = key(location.story) {
    val story = location.story
    Column(
        modifier.fillMaxHeight().verticalScroll(rememberScrollState()).padding(if (isWide) GiroTokens.spaceContainerLg else GiroTokens.spaceContainerSm),
        Arrangement.spacedBy(GiroTokens.spaceStackLg),
    ) {
        Row(horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapMd)) {
            Column(Modifier.weight(1f), Arrangement.spacedBy(GiroTokens.spaceStack2xs)) {
                Text(story.name, Modifier.semantics { heading() }, style = GiroTheme.typography.headlineMedium)
                Text(story.description, color = GiroTheme.colors.textSecondary)
            }
            GiroButton(
                text = if (location.darkTheme) "Usar o tema claro" else "Usar o tema escuro",
                onClick = { location.darkTheme = !location.darkTheme },
                variant = GiroButtonVariant.Text,
                iconOnly = true,
                icon = { Icon(if (location.darkTheme) ShowcaseIcons.WeatherSunny20Regular else ShowcaseIcons.WeatherMoon20Regular, null) },
            )
        }
        GiroTabBar(StoryTab.entries.map { it.title }, location.tab.ordinal, { location.tab = StoryTab.entries[it] }, scrollable = true)
        when (location.tab) {
            StoryTab.Variations -> story.Variations()
            StoryTab.Playground -> if (isWide) {
                Row(horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapLg)) {
                    Preview(Modifier.weight(1f)) { story.Playground() }
                    Controls(story, Modifier.width(ControlsWidth))
                }
            } else {
                Preview(Modifier.fillMaxWidth()) { story.Playground() }
                Controls(story, Modifier.fillMaxWidth())
            }
        }
    }
}

@Composable
private fun Preview(modifier: Modifier, content: @Composable () -> Unit) = Box(
    modifier
        .border(GiroTokens.borderWidthDefault, GiroTheme.colors.borderSubtle, RoundedCornerShape(GiroTokens.radiusMd))
        .padding(horizontal = GiroTokens.spaceContainerMd, vertical = GiroTokens.spaceContainerXl),
    Alignment.Center,
) { content() }

/** Um exemplo da aba Variações, com a legenda acima. */
@Composable
internal fun Example(caption: String, content: @Composable ColumnScope.() -> Unit) = Column(
    verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceStackXs),
) {
    Text(caption, style = GiroTheme.typography.labelMedium, color = GiroTheme.colors.textSecondary)
    content()
}

/** Exemplos lado a lado, que descem de linha quando não cabem. */
@Composable
internal fun Examples(alignment: Alignment.Vertical = Alignment.CenterVertically, content: @Composable () -> Unit) = FlowRow(
    horizontalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapMd),
    verticalArrangement = Arrangement.spacedBy(GiroTokens.spaceGapMd),
    itemVerticalAlignment = alignment,
) { content() }

/** Uma escolha entre poucas opções. Desce de linha quando não cabe, o que o grupo do GiroToggleButton não faz. */
@Composable
internal fun Options(names: List<String>, selected: String, onSelect: (String) -> Unit) = FlowRow(
    Modifier.selectableGroup(),
    Arrangement.spacedBy(GiroTokens.spaceGapXs),
    Arrangement.spacedBy(GiroTokens.spaceGapXs),
) {
    names.forEach { name ->
        GiroButton(
            text = name,
            onClick = { onSelect(name) },
            modifier = Modifier.semantics { this.selected = name == selected },
            variant = if (name == selected) GiroButtonVariant.Filled else GiroButtonVariant.Outlined,
            size = GiroButtonSize.Sm,
        )
    }
}
