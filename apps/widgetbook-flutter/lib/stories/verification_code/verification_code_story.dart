import 'package:flutter/material.dart';
import 'package:flutter_giro/flutter_giro.dart';
import 'package:widgetbook/widgetbook.dart';

WidgetbookComponent verificationCodeStory() {
  return WidgetbookComponent(
    name: 'Verification Code',
    useCases: [
      WidgetbookUseCase(
        name: 'Default',
        builder: (context) {
          final length = context.knobs.int.slider(label: 'Caixas', initialValue: 6, min: 4, max: 8);
          final type = context.knobs.object.dropdown<GiroVerificationCodeType>(
            label: 'Tipo',
            options: GiroVerificationCodeType.values,
            initialOption: GiroVerificationCodeType.numeric,
            labelBuilder: (v) => v.name,
          );
          final error = context.knobs.boolean(label: 'Erro', initialValue: false);
          final enabled = context.knobs.boolean(label: 'Habilitado', initialValue: true);
          return Center(
            child: GiroVerificationCode(
              key: ValueKey((length, type)),
              length: length,
              validationType: type,
              errorText: error ? 'Código inválido' : null,
              enabled: enabled,
            ),
          );
        },
      ),
    ],
  );
}
