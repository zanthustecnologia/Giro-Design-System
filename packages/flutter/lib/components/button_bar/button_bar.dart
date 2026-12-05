// O ButtonBar está depreciado no Flutter: use o OverflowBar. O reexport continua
// para não quebrar quem já usa; o aviso aparece em quem chama o ButtonBar.
export 'package:flutter/material.dart' show
  // ignore: deprecated_member_use
  ButtonBar,
  OverflowBar;

/// Material 3 Button Bars
/// Re-export dos componentes nativos do Flutter
/// 
/// ButtonBar:
/// ```dart
/// ButtonBar(
///   children: [
///     TextButton(child: Text('Cancel'), onPressed: () {}),
///     ElevatedButton(child: Text('OK'), onPressed: () {}),
///   ],
/// )
/// ```
