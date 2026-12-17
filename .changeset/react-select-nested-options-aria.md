---
"@giro-ds/react": patch
---

### Bug Fixes

- **Select:** em itens com `children`, todas as folhas passam a ter `role="option"` com `aria-selected` (e `aria-disabled` quando desabilitadas), não só as da variante `checkbox`; antes, nas variantes `text` e `icon`, o leitor de tela não anunciava qual subitem estava selecionado. Os itens-pai continuam como botões de expandir.
