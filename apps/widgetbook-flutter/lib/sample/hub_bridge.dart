/// O que a amostra lê da página do Hub em volta dela: a marca guardada pelo Playground, o tema
/// (claro ou escuro) e o pedido de ir a um componente. No web lê da página; fora dele (testes),
/// não há Hub e vale o Giro no claro.
library;

export 'hub_bridge_stub.dart' if (dart.library.js_interop) 'hub_bridge_web.dart';
