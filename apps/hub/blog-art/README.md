# Ilustrações do blog

As fontes das imagens dos posts do blog. Cada `<nome>.html` gera `public/images/blog/<nome>.webp`, com o mesmo nome que o post usa.

```bash
pnpm --filter hub blog-art marca-tres   # uma imagem
pnpm --filter hub blog-art --all        # todas
```

O script (`scripts/blog-art.mjs`) abre o HTML num Edge ou Chrome sem janela, espera as fontes e recorta o elemento `.art` em densidade 2. Sem a variável `BROWSER`, ele usa o Edge no caminho padrão do Windows. A Figtree vem do Google Fonts, então a renderização precisa de internet.

## Formatos

- **Diagrama do texto:** `.art` com 1200 px de largura e a altura que o conteúdo pedir. Sai com 2400 px.
- **Capa:** `.art` com 1600 × 900. Sai com 3200 × 1800. No card do blog e no destaque, a capa é recortada pelo centro.

## Estilos

- `base.css`: a base dos diagramas. Fundo tinta, Figtree, rótulos em mono, cards e a linha de rodapé com o ponto.
- `tokens.css` e `plat.css`: a paleta de cada post, por cima da base. `plat.css` troca o fundo para papel claro.
- `capa-ui.js`: a tela de notificações das capas do post de marca, parametrizada pela marca.

As capas e os diagramas de outros posts (`uma-fonte`, `duas-medidas`, `geracoes-com-nome`) não usam a base: cada um traz o próprio estilo.

## Regras

- Cada post tem a própria paleta, e o fundo não precisa ser escuro.
- As capas dos posts não se parecem entre si. A capa de um post fala a mesma língua dos diagramas dele.
- Dado que aparece num diagrama (nome de token, contagem, valor) vem do código, não de memória.
- O SVG que já é a própria imagem (`ia-que-segue-o-giro.svg`, `da-forma-a-grade.svg`) fica só em `public/images/blog`.
