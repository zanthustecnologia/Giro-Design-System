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
///
/// Não rola sozinha. O quadro tem o tamanho da janela e fica preso no topo enquanto a página
/// rola; a página diz quanto rolou (`giro-offset:<px>`) e a lista acompanha. Para isso a lista
/// conta a altura e onde começa cada componente (`giro-layout:<json>`). A roda do mouse sobre
/// ela rola a página: a lista não consome a rolagem, e o navegador passa para fora.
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
  String? _layout;

  @override
  void initState() {
    super.initState();
    _sync(force: true);
    _timer = Timer.periodic(const Duration(milliseconds: 400), (_) => _sync());
    listenHub(_onMessage);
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
    if (force || raw != _raw || dark != _dark) {
      setState(() {
        _raw = raw;
        _dark = dark;
        _brand = _parse(raw);
      });
    }
    _reportLayout();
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

  void _onMessage(String message) {
    const offset = 'giro-offset:';
    if (!message.startsWith(offset) || !_scroll.hasClients) return;
    final value = double.tryParse(message.substring(offset.length));
    if (value == null) return;
    final position = _scroll.position;
    _scroll.jumpTo(value.clamp(0, position.maxScrollExtent).toDouble());
  }

  /// Altura da lista e onde começa cada componente, para a página. Só manda quando muda.
  void _reportLayout() {
    if (!_scroll.hasClients) return;
    final position = _scroll.position;
    final sections = <String, int>{};
    for (final entry in _keys.entries) {
      final box = entry.value.currentContext?.findRenderObject() as RenderBox?;
      if (box == null || !box.attached) continue;
      sections[entry.key] = (box.localToGlobal(Offset.zero).dy + position.pixels).round();
    }
    final layout = jsonEncode({
      'height': (position.maxScrollExtent + position.viewportDimension).round(),
      'sections': sections,
    });
    if (layout == _layout) return;
    _layout = layout;
    postToHub('giro-layout:$layout');
  }

  @override
  Widget build(BuildContext context) {
    WidgetsBinding.instance.addPostFrameCallback((_) => _reportLayout());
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
        body: ScrollConfiguration(
          behavior: ScrollConfiguration.of(context).copyWith(scrollbars: false),
          child: SingleChildScrollView(
            controller: _scroll,
            physics: const NeverScrollableScrollPhysics(),
            // Sem recuo dos lados: a lista alinha com a React, na mesma coluna do Hub.
            padding: const EdgeInsets.only(bottom: 24),
            child: GiroComponentList(sectionKeys: _keys),
          ),
        ),
      ),
    );
  }
}
