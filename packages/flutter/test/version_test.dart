import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

// A versão do flutter_giro tem uma fonte só: o package.json, que o changesets muda junto com os
// outros pacotes do monorepo. O scripts/sync-flutter-version.mjs (no pnpm changeset:version) a
// copia para o pubspec.yaml, que é o que o pub.dev lê. Este teste barra os dois diferentes.
void main() {
  test('versão do pubspec.yaml igual à do package.json', () {
    final pkg = jsonDecode(File('package.json').readAsStringSync()) as Map<String, dynamic>;
    final pubspec = RegExp(r'^version:\s*(\S+)', multiLine: true).firstMatch(File('pubspec.yaml').readAsStringSync());

    expect(pubspec?.group(1), pkg['version'],
        reason: 'Mude a versão pelo changesets (pnpm changeset) e rode node scripts/sync-flutter-version.mjs.');
  });

  test('a versão do pubspec.yaml está no CHANGELOG.md', () {
    final version = RegExp(r'^version:\s*(\S+)', multiLine: true).firstMatch(File('pubspec.yaml').readAsStringSync())!.group(1)!;

    expect(File('CHANGELOG.md').readAsStringSync(), contains(RegExp('^## \\[?${RegExp.escape(version)}\\]?', multiLine: true)));
  });
}
