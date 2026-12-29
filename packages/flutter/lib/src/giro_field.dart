import 'package:flutter/material.dart';
import 'package:flutter/semantics.dart';

import 'tokens/giro_specs.dart';
import 'tokens/giro_tokens.dart';
import 'giro_font.dart';

/// O que um campo (TextField, Select) precisa do Spec dele: cores, bordas e texto.
typedef GiroFieldStyle = ({
  double height,
  Color background,
  Color borderDefault,
  Color borderHover,
  Color borderFocus,
  Color borderError,
  Color borderDisabled,
  double borderWidth,
  double borderWidthFocus,
  double radius,
  double paddingInline,
  Color color,
  Color placeholder,
  Color disabled,
  Color icon,
  Color iconError,
  Color iconDisabled,
  double iconSize,
  double iconOffset,
  double fontSize,
  FontWeight fontWeight,
  double helperFontSize,
  double helperPaddingTop,
  Color helperColor,
  Color errorColor,
});

GiroFieldStyle giroTextFieldStyle(GiroTextFieldSpec s) => (
      height: GiroTextFieldSpec.height,
      background: s.background,
      borderDefault: s.borderDefault,
      borderHover: s.borderHover,
      borderFocus: s.borderFocus,
      borderError: s.borderError,
      borderDisabled: s.borderDisabled,
      borderWidth: GiroTextFieldSpec.borderWidthDefault,
      borderWidthFocus: GiroTextFieldSpec.borderWidthFocus,
      radius: GiroTextFieldSpec.radius,
      paddingInline: GiroTextFieldSpec.paddingInline,
      color: s.colorDefault,
      placeholder: s.colorPlaceholder,
      disabled: s.colorDisabled,
      icon: s.colorDefault,
      iconError: s.iconColorError,
      iconDisabled: s.iconColorDisabled,
      iconSize: GiroTextFieldSpec.iconSize,
      iconOffset: GiroTextFieldSpec.iconOffset,
      fontSize: GiroTextFieldSpec.fontSize,
      fontWeight: GiroTextFieldSpec.fontWeight,
      helperFontSize: GiroTextFieldSpec.helperFontSize,
      helperPaddingTop: GiroTextFieldSpec.helperPaddingTop,
      helperColor: s.helperColorDefault,
      errorColor: s.helperColorError,
    );

GiroFieldStyle giroSelectStyle(GiroSelectSpec s) => (
      height: GiroSelectSpec.height,
      background: s.background,
      borderDefault: s.borderDefault,
      borderHover: s.borderHover,
      borderFocus: s.borderFocus,
      borderError: s.borderError,
      borderDisabled: s.borderDisabled,
      borderWidth: GiroSelectSpec.borderWidthDefault,
      borderWidthFocus: GiroSelectSpec.borderWidthFocus,
      radius: GiroSelectSpec.radius,
      paddingInline: GiroSelectSpec.triggerPadding,
      color: s.colorDefault,
      placeholder: s.colorPlaceholder,
      disabled: s.colorDisabled,
      icon: s.iconColor,
      iconError: s.iconColorError,
      iconDisabled: s.iconColorDisabled,
      // O Select não tem token de tamanho do ícone: usa o ícone pequeno do Giro.
      iconSize: GiroTokens.sizeIconSm,
      iconOffset: GiroSelectSpec.iconOffset,
      fontSize: GiroSelectSpec.fontSize,
      fontWeight: GiroSelectSpec.fontWeight,
      helperFontSize: GiroSelectSpec.helperFontSize,
      helperPaddingTop: GiroSelectSpec.helperPaddingTop,
      helperColor: s.helperColor,
      errorColor: s.errorColor,
    );

/// O TextArea não tem ícone: os campos de ícone repetem as cores do texto e não aparecem.
GiroFieldStyle giroTextAreaStyle(GiroTextAreaSpec s) => (
      height: GiroTextAreaSpec.minHeight,
      background: s.background,
      borderDefault: s.borderDefault,
      borderHover: s.borderHover,
      borderFocus: s.borderFocus,
      borderError: s.borderError,
      borderDisabled: s.borderDisabled,
      borderWidth: GiroTextAreaSpec.borderWidthDefault,
      borderWidthFocus: GiroTextAreaSpec.borderWidthFocus,
      radius: GiroTextAreaSpec.radius,
      paddingInline: GiroTextAreaSpec.paddingInline,
      color: s.colorDefault,
      placeholder: s.colorPlaceholder,
      disabled: s.colorDisabled,
      icon: s.colorDefault,
      iconError: s.helperColorError,
      iconDisabled: s.colorDisabled,
      iconSize: GiroTokens.sizeIconSm,
      iconOffset: 0,
      fontSize: GiroTextAreaSpec.fontSize,
      fontWeight: GiroTextAreaSpec.fontWeight,
      helperFontSize: GiroTextAreaSpec.helperFontSize,
      helperPaddingTop: GiroTextAreaSpec.helperPaddingTop,
      helperColor: s.helperColorDefault,
      errorColor: s.helperColorError,
    );

/// O texto digitado ou escolhido no campo.
TextStyle giroFieldTextStyle(GiroFieldStyle f, TextStyle font, {required bool enabled}) =>
    font.copyWith(fontSize: f.fontSize, fontWeight: f.fontWeight, color: enabled ? f.color : f.disabled);

/// A decoração dos campos: o tema dos campos do Material (applyGiroTheme) e a base do
/// GiroTextField e do GiroSelect. A borda acompanha o estado: hover, foco, erro, desabilitado.
InputDecorationTheme giroInputDecorationTheme(GiroFieldStyle f, TextStyle font) {
  // gapPadding é o vão do rótulo flutuante, que o Giro não usa; o Material também o soma
  // ao recuo do texto.
  OutlineInputBorder outline(Color color, double width) => OutlineInputBorder(
        borderRadius: BorderRadius.all(Radius.circular(f.radius)),
        borderSide: BorderSide(color: color, width: width),
        gapPadding: 0,
      );
  final iconColor = WidgetStateColor.resolveWith((states) {
    if (states.contains(WidgetState.disabled)) return f.iconDisabled;
    if (states.contains(WidgetState.error)) return f.iconError;
    return f.icon;
  });

  return InputDecorationTheme(
    filled: true,
    fillColor: f.background,
    hoverColor: Colors.transparent,
    // A borda fica por fora do recuo do texto.
    contentPadding: EdgeInsets.symmetric(horizontal: f.paddingInline + f.borderWidth),
    // Desabilitado, o placeholder e a ajuda clareiam.
    hintStyle: WidgetStateTextStyle.resolveWith((states) => font.copyWith(
          fontSize: f.fontSize,
          fontWeight: f.fontWeight,
          color: states.contains(WidgetState.disabled) ? f.disabled : f.placeholder,
        )),
    helperStyle: WidgetStateTextStyle.resolveWith((states) => font.copyWith(
          fontSize: f.helperFontSize,
          color: states.contains(WidgetState.disabled) ? f.disabled : f.helperColor,
        )),
    errorStyle: font.copyWith(fontSize: f.helperFontSize, color: f.errorColor),
    prefixIconColor: iconColor,
    suffixIconColor: iconColor,
    border: WidgetStateInputBorder.resolveWith((states) {
      final focused = states.contains(WidgetState.focused);
      final width = focused ? f.borderWidthFocus : f.borderWidth;
      if (states.contains(WidgetState.disabled)) return outline(f.borderDisabled, f.borderWidth);
      if (states.contains(WidgetState.error)) return outline(f.borderError, width);
      if (focused) return outline(f.borderFocus, width);
      if (states.contains(WidgetState.hovered)) return outline(f.borderHover, width);
      return outline(f.borderDefault, width);
    }),
  );
}

/// Liga um campo do Giro ao [Form] em volta, como o `TextFormField`: `validate()` roda o
/// `validator` e mostra o erro abaixo do campo, `save()` chama o `onSaved` e `reset()` volta o
/// campo ao valor inicial e limpa o erro. Fora de um Form, o campo funciona igual.
///
/// O campo guarda o próprio valor (o texto do controller, as escolhas do Select): o `validator`
/// e o `onSaved` que ele passa leem esse valor, e ele chama `didChange` a cada mudança do
/// usuário, para a validação automática do Form.
class GiroFormField<T> extends FormField<T> {
  const GiroFormField({
    required super.builder,
    required this.onRestore,
    super.validator,
    super.onSaved,
    super.enabled,
    super.key,
  });

  /// Volta o campo ao valor inicial (o texto, as escolhas). Roda antes de o FormField limpar o
  /// erro, como no TextFormField: a mudança do texto não conta como do usuário.
  final VoidCallback onRestore;

  @override
  FormFieldState<T> createState() => _GiroFormFieldState<T>();
}

class _GiroFormFieldState<T> extends FormFieldState<T> {
  @override
  void reset() {
    (widget as GiroFormField<T>).onRestore();
    super.reset();
  }
}

/// A moldura de todo campo do Giro: rótulo, o campo e a ajuda ou o erro.
///
/// Acessibilidade: o rótulo dá nome ao campo, a ajuda e o erro o descrevem, o campo se marca
/// obrigatório e inválido e o erro é anunciado quando aparece. O rótulo e a ajuda visíveis ficam
/// fora da árvore de acessibilidade, para não serem lidos duas vezes.
class GiroFieldFrame extends StatelessWidget {
  const GiroFieldFrame({
    required this.field,
    required this.child,
    this.label,
    this.helperText,
    this.errorText,
    this.required = false,
    this.enabled = true,
    this.counter,
    super.key,
  });

  final GiroFieldStyle field;

  /// O campo: o TextField, o gatilho do Select.
  final Widget child;
  final String? label;
  final String? helperText;

  /// Com erro, o campo fica inválido e o texto substitui a ajuda.
  final String? errorText;
  final bool required;
  final bool enabled;

  /// O contador de caracteres, à direita da ajuda ("12/200").
  final String? counter;

  @override
  Widget build(BuildContext context) {
    final error = errorText != null;
    final message = errorText ?? helperText;
    final Widget? messageWidget = message == null
        ? null
        : error
            ? Semantics(liveRegion: true, child: _Message(field: field, text: message, error: true, enabled: enabled))
            : ExcludeSemantics(child: _Message(field: field, text: message, error: false, enabled: enabled));

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (label != null)
          ExcludeSemantics(child: _Label(text: label!, required: required, error: error, enabled: enabled)),
        Semantics(
          label: label,
          hint: message,
          isRequired: required,
          validationResult: error ? SemanticsValidationResult.invalid : SemanticsValidationResult.none,
          child: child,
        ),
        if (counter != null)
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(child: messageWidget ?? const SizedBox.shrink()),
              _Message(field: field, text: counter!, error: false, enabled: enabled),
            ],
          )
        else if (messageWidget != null)
          messageWidget,
      ],
    );
  }
}

/// Rótulo do campo (GiroLabelSpec), com o asterisco de obrigatório.
class _Label extends StatelessWidget {
  const _Label({required this.text, required this.required, required this.error, required this.enabled});

  final String text;
  final bool required;
  final bool error;
  final bool enabled;

  @override
  Widget build(BuildContext context) {
    final s = GiroLabelSpec.of(context);
    final color = !enabled
        ? s.colorDisabled
        : error
            ? s.colorError
            : s.colorDefault;
    final style = giroFont(context).copyWith(
      fontSize: GiroLabelSpec.fontSize,
      fontWeight: GiroLabelSpec.fontWeight,
      color: color,
    );
    return Padding(
      padding: const EdgeInsets.only(bottom: GiroLabelSpec.marginBottom),
      child: Text.rich(
        TextSpan(
          text: text,
          children: [
            if (required)
              TextSpan(text: ' *', style: style.copyWith(color: enabled && !error ? s.colorRequired : color)),
          ],
        ),
        style: style,
      ),
    );
  }
}

/// Texto de ajuda ou de erro abaixo do campo.
class _Message extends StatelessWidget {
  const _Message({required this.field, required this.text, required this.error, required this.enabled});

  final GiroFieldStyle field;
  final String text;
  final bool error;
  final bool enabled;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(top: field.helperPaddingTop),
      child: Text(
        text,
        style: giroFont(context).copyWith(
          fontSize: field.helperFontSize,
          color: !enabled
              ? field.disabled
              : error
                  ? field.errorColor
                  : field.helperColor,
        ),
      ),
    );
  }
}
