package com.zanthus.giro.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.error
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import com.zanthus.giro.icons.GiroIcons
import com.zanthus.giro.resources.Res
import com.zanthus.giro.resources.giro_file_error
import com.zanthus.giro.resources.giro_file_limit_error
import com.zanthus.giro.resources.giro_file_size_error
import com.zanthus.giro.resources.giro_file_type_error
import com.zanthus.giro.resources.giro_file_type_size_error
import com.zanthus.giro.resources.giro_files
import com.zanthus.giro.resources.giro_remove
import com.zanthus.giro.theme.GiroTheme
import com.zanthus.giro.tokens.GiroFileUploadSpec
import org.jetbrains.compose.resources.pluralStringResource
import org.jetbrains.compose.resources.stringResource

/**
 * Um arquivo escolhido, para o [GiroFileUploadState]. O app o monta com o que o seletor dele devolve.
 *
 * @param name o nome, com a extensão.
 * @param size o tamanho em bytes, para o limite.
 * @param mimeType o tipo, como `image/png`. Sem ele, vem da extensão do [name].
 * @param path onde o arquivo está, para o app enviar depois, como o endereço (`Uri`) do Android.
 * @param image a miniatura, que ocupa o quadrado inteiro. Sem ela, aparecem um ícone e o nome.
 */
public class GiroFile(
    public val name: String,
    public val size: Long? = null,
    mimeType: String? = null,
    public val path: String? = null,
    public val image: (@Composable () -> Unit)? = null,
) {
    /** O tipo, em minúsculas. Fica vazio quando a extensão não é conhecida. */
    public val type: String = (mimeType ?: TYPES[name.substringAfterLast('.', "").lowercase()]).orEmpty().lowercase()
}

/** O que impediu um arquivo de entrar. */
internal enum class GiroFileProblem { TypeAndSize, Type, Size, Limit }

/**
 * Os arquivos do [GiroFileUpload] e as regras deles. Crie com o [rememberGiroFileUploadState].
 *
 * @param accept os tipos aceitos, como no HTML: `image/png`, `.pdf` ou, para qualquer imagem, `image/` e um asterisco. Vazio, aceita todos.
 * @param multiple aceita vários arquivos. Sem isso, um novo troca o anterior.
 * @param maxFileSize o tamanho máximo de cada arquivo, em bytes.
 * @param maxFiles quantos arquivos no máximo, com o [multiple].
 * @param files os arquivos que já estão lá.
 */
@Stable
public class GiroFileUploadState(
    public val accept: List<String> = emptyList(),
    public val multiple: Boolean = false,
    public val maxFileSize: Long? = null,
    public val maxFiles: Int? = null,
    files: List<GiroFile> = emptyList(),
) {
    /** Os arquivos escolhidos, na ordem em que entraram. */
    public var files: List<GiroFile> by mutableStateOf(files)
        private set
    internal var problem by mutableStateOf<GiroFileProblem?>(null)
        private set

    /**
     * Junta o que a pessoa escolheu no seletor. O que não segue as regras fica de fora, e a área diz por quê.
     * Uma lista vazia, de quem desistiu, não muda nada.
     */
    public fun add(files: List<GiroFile>) {
        if (files.isEmpty()) return
        val hasWrongType = files.any { !accepts(it) }
        val hasWrongSize = files.any(::isTooBig)
        val valid = files.filter { accepts(it) && !isTooBig(it) }
        val all = if (multiple) this.files + valid else valid.take(1)
        val limit = maxFiles.takeIf { multiple } ?: all.size
        this.files = all.take(limit)
        problem = when {
            hasWrongType && hasWrongSize -> GiroFileProblem.TypeAndSize
            hasWrongType -> GiroFileProblem.Type
            hasWrongSize -> GiroFileProblem.Size
            all.size > limit -> GiroFileProblem.Limit
            else -> null
        }
    }

    /** Tira um arquivo. */
    public fun remove(file: GiroFile) {
        files = files - file
        problem = null
    }

    /** Tira todos, como depois do envio. */
    public fun clear() {
        files = emptyList()
        problem = null
    }

    private fun isTooBig(file: GiroFile): Boolean = maxFileSize != null && file.size != null && file.size > maxFileSize

    private fun accepts(file: GiroFile): Boolean = accept.isEmpty() || accept.map { it.trim().lowercase() }.any {
        when {
            it.startsWith('.') -> file.name.lowercase().endsWith(it)
            it.endsWith("/*") -> file.type.startsWith(it.removeSuffix("*"))
            else -> file.type == it
        }
    }
}

/** Lembra os arquivos do [GiroFileUpload] enquanto a tela existe. As regras são as do primeiro desenho. */
@Composable
public fun rememberGiroFileUploadState(
    accept: List<String> = emptyList(),
    multiple: Boolean = false,
    maxFileSize: Long? = null,
    maxFiles: Int? = null,
): GiroFileUploadState = remember { GiroFileUploadState(accept, multiple, maxFileSize, maxFiles) }

/**
 * A área de envio de arquivos, com a miniatura de cada um.
 *
 * O seletor é do app: o Giro não depende de nenhuma biblioteca de arquivos. No Android, por exemplo:
 *
 * ```kotlin
 * val fotos = rememberGiroFileUploadState(accept = listOf("image/png", "image/jpeg"), multiple = true, maxFiles = 5)
 * val seletor = rememberLauncherForActivityResult(ActivityResultContracts.OpenMultipleDocuments()) { enderecos ->
 *     fotos.add(enderecos.map(::arquivo))
 * }
 * GiroFileUpload(
 *     state = fotos,
 *     onPick = { seletor.launch(fotos.accept.toTypedArray()) },
 *     description = "Toque para escolher as fotos",
 * )
 * GiroButton("Enviar", onClick = { enviar(fotos.files) })
 * ```
 *
 * @param onPick abre o seletor. O que a pessoa escolher vai para o [GiroFileUploadState.add].
 * @param description o que fazer, na área vazia. Também é o nome dela para o leitor de tela.
 * @param errorMessage o erro do app, como o do envio. Toma o lugar da ajuda e do erro das regras.
 * @param errorDescription o que aparece na área vazia quando há um erro.
 */
@Composable
public fun GiroFileUpload(
    state: GiroFileUploadState,
    onPick: () -> Unit,
    description: String,
    modifier: Modifier = Modifier,
    helperText: String? = null,
    errorMessage: String? = null,
    errorDescription: String? = null,
    enabled: Boolean = true,
) {
    val spec = GiroFileUploadSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val shape = RoundedCornerShape(GiroFileUploadSpec.radius)
    val problem = errorMessage ?: state.problem?.message(state)
    val message = problem ?: helperText
    val count = if (state.files.isEmpty()) null else pluralStringResource(Res.plurals.giro_files, state.files.size, state.files.size)
    val isFocused = interaction.isFocusVisible()
    val border = when {
        problem != null && enabled -> spec.borderError
        else -> interaction.pick(enabled, spec.borderDefault, spec.borderHover, spec.borderHover, spec.borderDisabled)
    }

    Column(modifier.alpha(if (enabled) 1f else GiroFileUploadSpec.disabledOpacity)) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = GiroFileUploadSpec.minHeight)
                .outline(isFocused, spec.focusOutlineColor, GiroFileUploadSpec.focusOutlineWidth, GiroFileUploadSpec.focusOutlineOffset, shape)
                .background(spec.background, shape)
                .dashedBorder(border, isSolid = isFocused)
                .clip(shape)
                .leavesKeyboardOnTouch()
                .clickable(interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onPick)
                .semantics {
                    contentDescription = description
                    if (problem != null) error(problem)
                    if (count != null) {
                        stateDescription = count
                        liveRegion = LiveRegionMode.Polite
                    }
                }
                .padding(horizontal = GiroFileUploadSpec.paddingInline, vertical = GiroFileUploadSpec.paddingBlock),
            contentAlignment = Alignment.Center,
        ) {
            if (count == null) {
                Prompt(if (problem == null) description else errorDescription ?: stringResource(Res.string.giro_file_error), isError = problem != null)
            } else {
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(GiroFileUploadSpec.gap, Alignment.CenterHorizontally),
                    verticalArrangement = Arrangement.spacedBy(GiroFileUploadSpec.gap),
                ) { state.files.forEach { file -> Thumb(file, enabled) { state.remove(file) } } }
            }
        }
        if (!message.isNullOrEmpty()) {
            Text(
                text = message,
                color = if (problem != null) spec.helperErrorColor else spec.helperColor,
                style = GiroTheme.typography.labelSmall.copy(fontSize = GiroFileUploadSpec.helperFontSize, fontWeight = GiroFileUploadSpec.helperFontWeight),
                modifier = Modifier
                    .padding(top = GiroFileUploadSpec.helperPaddingTop)
                    .semantics { if (problem != null) liveRegion = LiveRegionMode.Polite },
            )
        }
    }
}

@Composable
private fun GiroFileProblem.message(state: GiroFileUploadState): String = when (this) {
    GiroFileProblem.TypeAndSize -> stringResource(Res.string.giro_file_type_size_error)
    GiroFileProblem.Type -> stringResource(Res.string.giro_file_type_error)
    GiroFileProblem.Size -> stringResource(Res.string.giro_file_size_error)
    GiroFileProblem.Limit -> (state.maxFiles ?: 0).let { pluralStringResource(Res.plurals.giro_file_limit_error, it, it) }
}

/** O convite da área vazia ou, com erro, o aviso. */
@Composable
private fun Prompt(text: String, isError: Boolean) {
    val spec = GiroFileUploadSpec(GiroTheme.colors)
    Column(
        // A área já diz isto ao leitor de tela.
        modifier = Modifier.clearAndSetSemantics {},
        verticalArrangement = Arrangement.spacedBy(GiroFileUploadSpec.gap),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Icon(
            imageVector = if (isError) GiroIcons.Warning24Regular else GiroIcons.DocumentAdd24Regular,
            contentDescription = null,
            tint = if (isError) spec.alertIconColor else spec.iconColor,
            modifier = Modifier
                .background(if (isError) spec.alertIconBackground else spec.iconBackground, CircleShape)
                .padding(if (isError) GiroFileUploadSpec.alertIconPadding else GiroFileUploadSpec.iconPadding)
                .size(GiroFileUploadSpec.iconSize),
        )
        Text(
            text = text,
            color = if (isError) spec.alertTextColor else spec.textColor,
            textAlign = TextAlign.Center,
            style = GiroTheme.typography.labelLarge.copy(fontSize = GiroFileUploadSpec.textFontSize, fontWeight = GiroFileUploadSpec.textFontWeight),
        )
    }
}

/** A miniatura de um arquivo, com o remover no canto. */
@Composable
private fun Thumb(file: GiroFile, enabled: Boolean, onRemove: () -> Unit) {
    val spec = GiroFileUploadSpec(GiroTheme.colors)
    // Cresce com o texto do sistema, para o nome caber.
    val scale = LocalDensity.current.fontScale.coerceAtLeast(1f)
    Box(Modifier.size(GiroFileUploadSpec.thumbSize * scale)) {
        val frame = Modifier.fillMaxSize().clip(RoundedCornerShape(GiroFileUploadSpec.radius)).background(spec.thumbBackground)
        val image = file.image
        if (image != null) {
            Box(frame.clearAndSetSemantics { contentDescription = file.name }, propagateMinConstraints = true) { image() }
        } else {
            Column(
                modifier = frame.padding(GiroFileUploadSpec.thumbPadding).clearAndSetSemantics { contentDescription = file.name },
                verticalArrangement = Arrangement.spacedBy(GiroFileUploadSpec.gap, Alignment.CenterVertically),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Icon(GiroIcons.Document24Regular, contentDescription = null, Modifier.size(GiroFileUploadSpec.iconSize), spec.thumbIconColor)
                Text(
                    text = file.name.shortened(),
                    color = spec.thumbNameColor,
                    textAlign = TextAlign.Center,
                    overflow = TextOverflow.Ellipsis,
                    maxLines = 2,
                    style = GiroTheme.typography.labelSmall.copy(fontSize = GiroFileUploadSpec.thumbNameFontSize, fontWeight = GiroFileUploadSpec.thumbNameFontWeight),
                )
            }
        }
        RemoveButton(file.name, enabled, Modifier.align(Alignment.TopEnd), onRemove)
    }
}

/** O remover, sempre à vista: no toque, não há hover que o revele. O alvo vai até o canto da miniatura. */
@Composable
private fun RemoveButton(name: String, enabled: Boolean, modifier: Modifier, onRemove: () -> Unit) {
    val spec = GiroFileUploadSpec(GiroTheme.colors)
    val interaction = remember { MutableInteractionSource() }
    val label = stringResource(Res.string.giro_remove, name)
    Box(
        modifier
            .leavesKeyboardOnTouch()
            .clickable(interaction, indication = null, enabled = enabled, role = Role.Button, onClick = onRemove)
            .semantics { contentDescription = label }
            .padding(GiroFileUploadSpec.removeOffset)
            .outline(interaction.isFocusVisible(), spec.focusOutlineColor, GiroFileUploadSpec.focusOutlineWidth, GiroFileUploadSpec.focusOutlineOffset, CircleShape)
            .size(GiroFileUploadSpec.removeSize)
            .background(spec.removeBackground, CircleShape),
        Alignment.Center,
    ) { Icon(GiroIcons.Dismiss16Regular, contentDescription = null, Modifier.size(GiroFileUploadSpec.removeIconSize), spec.removeColor) }
}

/** A borda tracejada, com o traço e o vão dos navegadores: três vezes a espessura. */
private fun Modifier.dashedBorder(color: Color, isSolid: Boolean): Modifier = drawBehind {
    val width = GiroFileUploadSpec.borderWidth.toPx()
    val radius = GiroFileUploadSpec.radius.toPx() - width / 2
    val dash = DASH * width
    drawRoundRect(
        color = color,
        topLeft = Offset(width / 2, width / 2),
        size = Size(size.width - width, size.height - width),
        cornerRadius = CornerRadius(radius),
        style = Stroke(width, pathEffect = if (isSolid) null else PathEffect.dashPathEffect(floatArrayOf(dash, dash))),
    )
}

/** Corta o nome no meio e guarda a extensão: `relatorio-mensal-dez.pdf` vira `relatorio-m….pdf`. */
internal fun String.shortened(): String {
    if (length <= MAX_NAME) return this
    val dot = lastIndexOf('.')
    val extension = if (dot > 0) substring(dot) else ""
    val start = MAX_NAME - 1 - extension.length
    return if (start > 1) take(start) + "…" + extension else take(MAX_NAME - 1) + "…"
}

private const val DASH = 3
private const val MAX_NAME = 18

private val TYPES = mapOf(
    "png" to "image/png",
    "jpg" to "image/jpeg",
    "jpeg" to "image/jpeg",
    "gif" to "image/gif",
    "webp" to "image/webp",
    "bmp" to "image/bmp",
    "svg" to "image/svg+xml",
    "pdf" to "application/pdf",
)
