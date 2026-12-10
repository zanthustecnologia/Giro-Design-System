import 'dart:js_interop';
import 'dart:js_interop_unsafe';

/// A marca que o Playground guardou no navegador. Hub e Widgetbook ficam no mesmo endereço,
/// então os dois veem o mesmo localStorage.
String? readHubBrand(String key) {
  try {
    final storage = globalContext['localStorage'] as JSObject?;
    return storage?.callMethod<JSString?>('getItem'.toJS, key.toJS)?.toDart;
  } catch (_) {
    return null;
  }
}

/// O tema do Hub: o `data-theme` do `<html>` da página em volta.
bool hubIsDark() {
  try {
    final parent = globalContext['parent'] as JSObject;
    final html = (parent['document'] as JSObject)['documentElement'] as JSObject;
    return html.callMethod<JSString?>('getAttribute'.toJS, 'data-theme'.toJS)?.toDart == 'dark';
  } catch (_) {
    return false;
  }
}

/// O salto do Playground chega como mensagem `giro-jump:<componente>`, só da mesma origem.
void listenHubJump(void Function(String name) onJump) {
  const prefix = 'giro-jump:';
  final origin = ((globalContext['location'] as JSObject)['origin'] as JSString).toDart;
  void handle(JSObject event) {
    if ((event['origin'] as JSString?)?.toDart != origin) return;
    final data = event['data'];
    if (data == null || !data.typeofEquals('string')) return;
    final text = (data as JSString).toDart;
    if (text.startsWith(prefix)) onJump(text.substring(prefix.length));
  }

  globalContext.callMethod('addEventListener'.toJS, 'message'.toJS, handle.toJS);
}
