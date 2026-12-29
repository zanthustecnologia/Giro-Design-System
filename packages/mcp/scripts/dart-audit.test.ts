import assert from 'node:assert/strict';
import { test } from 'node:test';
import { auditDart, looksLikeDart } from '../src/lib/dart-audit.js';

const rules = (code: string) => auditDart(code).map((finding) => finding.guideline);
const texts = (code: string) => auditDart(code).map((finding) => finding.text).join('\n');

test('a loose color points to the GiroColorScheme role with the same value', () => {
  assert.match(texts('Text(style: TextStyle(color: Color(0xFFB4052F)))'), /GiroColorScheme\.of\(context\)\.textAlert/);
  assert.deepEqual(rules('color: Colors.white'), ['token-color']);
  assert.deepEqual(rules('color: Colors.transparent'), []);
});

test('a loose length points to the GiroTokens name for its role', () => {
  assert.match(texts('const SizedBox(height: 8)'), /GiroTokens\.spaceStackXs/);
  assert.match(texts('BorderRadius.circular(8)'), /GiroTokens\.radiusSm/);
  assert.match(texts('EdgeInsets.symmetric(vertical: 12)'), /GiroTokens\.spaceInsetSm/);
  assert.deepEqual(rules('EdgeInsets.all(GiroTokens.spaceInsetMd)'), []);
  assert.deepEqual(rules('const SizedBox(height: 0)'), []);
});

test('Material icons, Material imported directly, widgets flutter_giro hides and a MaterialApp without the theme', () => {
  assert.deepEqual(rules('Icon(Icons.delete)'), ['icons-fluent']);
  assert.deepEqual(rules('Icon(FluentIcons.delete_24_regular)'), []);
  assert.deepEqual(rules("ElevatedButton(onPressed: salvar, child: const Text('Salvar'))"), ['flutter-giro-widget']);
  assert.match(texts('IconButton(icon: icone, onPressed: apagar)'), /GiroButton/);
  assert.match(texts('PopupMenuButton<int>(itemBuilder: itens)'), /GiroMenu/);
  assert.match(texts('showModalBottomSheet<void>(context: context, builder: folha)'), /GiroBottomSheet/);
  assert.match(texts("ExpansionTile(title: const Text('Pedidos'))"), /GiroExpansionTile/);
  assert.match(texts('Stepper(steps: passos)'), /isn't part of the Giro/);
  assert.deepEqual(rules("import 'package:flutter/material.dart';"), ['flutter-giro-widget']);
  assert.deepEqual(rules("import 'package:flutter_giro/flutter_giro.dart';"), []);
  assert.deepEqual(rules("GiroButton.filled(text: 'Salvar', onPressed: salvar)"), []);
  assert.deepEqual(rules('MaterialApp(home: const Inicio())'), ['flutter-theme']);
  assert.deepEqual(rules('MaterialApp(theme: applyGiroTheme(ThemeData.light()))'), []);
});

test('Dart is told apart from JSX and CSS', () => {
  assert.equal(looksLikeDart("import 'package:flutter/material.dart';"), true);
  assert.equal(looksLikeDart('Widget build(BuildContext context) => const Text("Oi");'), true);
  assert.equal(looksLikeDart("GiroAutocomplete<String>(label: 'Cidade', onSelected: escolher)"), true);
  assert.equal(looksLikeDart('<Button variant="filled">Salvar</Button>'), false);
  assert.equal(looksLikeDart('.card { padding: 16px; }'), false);
});
