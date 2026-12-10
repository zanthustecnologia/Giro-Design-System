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

String get _origin => ((globalContext['location'] as JSObject)['origin'] as JSString).toDart;

/// Mensagens de texto da página em volta, só da mesma origem.
void listenHub(void Function(String message) onMessage) {
  final origin = _origin;
  void handle(JSObject event) {
    if ((event['origin'] as JSString?)?.toDart != origin) return;
    final data = event['data'];
    if (data == null || !data.typeofEquals('string')) return;
    onMessage((data as JSString).toDart);
  }

  globalContext.callMethod('addEventListener'.toJS, 'message'.toJS, handle.toJS);
}

/// Mensagem de texto para a página em volta (a mesma origem).
void postToHub(String message) {
  try {
    (globalContext['parent'] as JSObject).callMethod('postMessage'.toJS, message.toJS, _origin.toJS);
  } catch (_) {}
}
