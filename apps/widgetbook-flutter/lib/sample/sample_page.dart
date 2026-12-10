import 'dart:async';
import 'dart:convert';

import 'package:flutter_giro/flutter_giro.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import '../generated/hub_brand.g.dart';
import 'component_list.dart';
import 'hub_bridge.dart';

/// A lista de componentes que o Playground de temas do Hub mostra num quadro, ao lado da lista
/// React. Abre em `/widgetbook/?amostra=componentes`.
///
/// Segue a página em volta: a marca que o Playground guarda no navegador e o tema do Hub. Os dois
/// mudam sem aviso para o quadro (o tema é um atributo do `<html>` de fora), então a amostra
/// confere a cada 400 ms e só redesenha quando algo mudou.
class GiroSampleApp extends StatefulWidget {
  const GiroSampleApp({super.key});

  @override
  State<GiroSampleApp> createState() => _GiroSampleAppState();
}

class _GiroSampleAppState extends State<GiroSampleApp> {
  final _keys = {for (final name in sampleSections) name: GlobalKey()};
  final _scroll = ScrollController();
  Timer? _timer;
  String? _raw;
  bool _dark = false;
  GiroBrand _brand = GiroBrand.giro;

  @override
  void initState() {
    super.initState();
    _sync(force: true);
    _timer = Timer.periodic(const Duration(milliseconds: 400), (_) => _sync());
    listenHubJump(_jump);
  }

  @override
  void dispose() {
    _timer?.cancel();
    _scroll.dispose();
    super.dispose();
  }

  void _sync({bool force = false}) {
    final raw = readHubBrand(hubBrandKey);
    final dark = hubIsDark();
    if (!force && raw == _raw && dark == _dark) return;
    setState(() {
      _raw = raw;
      _dark = dark;
      _brand = _parse(raw);
    });
  }

  /// Marca ausente ou ilegível vale como o Giro, como no Hub.
  static GiroBrand _parse(String? raw) {
    if (raw == null) return GiroBrand.giro;
    try {
      return brandFromHub(jsonDecode(raw) as Map<String, dynamic>);
    } catch (_) {
      return GiroBrand.giro;
    }
  }

  void _jump(String name) {
    final target = _keys[name]?.currentContext;
    if (target == null) return;
    Scrollable.ensureVisible(target, duration: const Duration(milliseconds: 300), curve: Curves.easeOut);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Componentes Flutter do Giro',
      debugShowCheckedModeBanner: false,
      locale: const Locale('pt', 'BR'),
      supportedLocales: const [Locale('pt', 'BR')],
      localizationsDelegates: GlobalMaterialLocalizations.delegates,
      theme: applyGiroTheme(ThemeData.light(), brand: _brand),
      darkTheme: applyGiroTheme(ThemeData.dark(), brand: _brand),
      themeMode: _dark ? ThemeMode.dark : ThemeMode.light,
      home: Scaffold(
        body: Scrollbar(
          controller: _scroll,
          child: SingleChildScrollView(
            controller: _scroll,
            // Sem recuo dos lados: a lista alinha com a React, na mesma coluna do Hub.
            padding: const EdgeInsets.only(bottom: 24),
            child: GiroComponentList(sectionKeys: _keys),
          ),
        ),
      ),
    );
  }
}
