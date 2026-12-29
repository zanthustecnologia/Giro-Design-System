# Theme Playground

Ferramenta oficial para ver todos os componentes do `@giro-ds/react` nos temas claro e escuro e para gerar a **marca de um produto whitelabel** (`brand.css`).

## Como rodar

```bash
pnpm --filter theme-playground dev   # http://localhost:4173
```

O playground usa o **código-fonte** de `packages/react` e o CSS gerado de `packages/tokens` (aliases no `vite.config.js`), não os pacotes publicados. Qualquer mudança em componente ou token aparece na hora; depois de alterar um JSON de token, rode o build dos tokens:

```bash
cd packages/tokens && node ./config/style-dictionary.config.js
```

## O que tem na página

- **Todos os componentes e variantes**, um por seção, com índice no menu lateral.
- **Claro / Escuro** no topo: liga `data-theme="dark"` no `<html>`, como nos produtos. A escolha fica salva no navegador.
- **Marca:** abre o modal de marca do produto (abaixo).

## Gerar a marca de um produto

1. Clique em **Marca**.
2. Para cada escala (primária e secundária), informe a cor principal (`500`) e clique em **Gerar a partir do 500**. O playground calcula os tons `100`, `300` e `700` e escolhe a cor `on` (texto sobre a cor) pelo contraste. Ajuste os campos se precisar.
3. Opcional: escolha a **família tipográfica** (lista do Google Fonts ou nome livre; desmarque o Google Fonts se o produto hospeda a fonte).
4. Confira o **painel de contraste** e clique em **Aplicar** para ver todos os componentes com a marca, nos dois temas.
5. Em **Exportar**:
   - **Baixar brand.css:** arquivo que o produto importa logo depois do Giro. O cabeçalho traz a versão do contrato de marca, a versão do `@giro-ds/tokens` e os avisos de contraste.
   - **Baixar brand.json:** a configuração, para reabrir aqui com **Importar brand.json** e ajustar depois.

```css
@import '@giro-ds/tokens/build/css/giro-tokens.css';
@import './brand.css';
```

O contrato de marca (quais variáveis o produto pode sobrescrever) está no [README do `@giro-ds/tokens`](../../packages/tokens/README.md#️-marca-do-produto-whitelabel).

## Notas de implementação

- **Portais acima do header:** a casca da página usa `isolation: isolate` (`.page` em `styles.css`). Modal, Toast, Tooltip e os demais portais do Giro são anexados ao fim do `<body>` e ficam acima dela sem precisar de `z-index`. Produtos com header fixo podem usar o mesmo padrão.
- **Header:** estilo do Zeus Retail Evolution (sticky, transparente com desfoque, cresce 2% depois de 40px de rolagem e respeita `prefers-reduced-motion`).
- **Nada de valor fixo na casca:** os estilos do playground usam só tokens semânticos, para acompanhar tema e marca.
