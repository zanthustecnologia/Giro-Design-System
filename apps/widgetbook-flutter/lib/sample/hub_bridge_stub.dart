/// Fora do navegador não há Hub em volta: sem marca, tema claro, sem mensagens.
String? readHubBrand(String key) => null;

bool hubIsDark() => false;

void listenHub(void Function(String message) onMessage) {}

void postToHub(String message) {}
