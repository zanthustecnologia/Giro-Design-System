---
title: "A identidade é do produto, o comportamento é do Giro"
description: "Cada produto precisa da própria marca, e todo design system compartilhado precisa decidir o que deixa mudar. Por que o Giro troca o fork por um contrato, e por que o contraste fica de fora da negociação."
pubDate: 2026-12-05
author: src/content/authors/felipe-joaquim.json
category: guia
tags: ["Marca", "Visão", "Acessibilidade"]
draft: true
cover: /images/blog/uma-marca-por-produto.svg
coverAlt: "Um círculo azul chamado marca do produto se divide em duas linhas que chegam ao mesmo cartão com um botão, uma vez no tema claro e outra no escuro."
---

Todo design system compartilhado chega, cedo ou tarde, a uma conversa difícil. Um produto precisa da própria cor, da própria fonte, do próprio jeito. O sistema precisa continuar sendo um só.

Já vi essa conversa terminar de duas maneiras ruins. Na primeira, o sistema diz não, e o produto copia os componentes para mudá-los à vontade. Na segunda, o sistema diz sim a tudo, e cada pedido vira uma opção nova, até que ninguém saiba mais qual é o padrão.

O Giro tenta uma terceira maneira. Ela começa por separar duas coisas que costumam vir juntas.

## O que é de quem

A identidade de um produto é a parte que diz "isto é nosso": a cor da marca, a família tipográfica, às vezes o tom das cores de aviso. Essa parte pertence ao produto. Não faz sentido que um sistema central a decida.

O comportamento é a parte que diz "isto funciona": como um campo mostra um erro, quanto espaço separa dois grupos, onde fica o foco, o que acontece quando o botão está carregando. Essa parte pertence ao Giro. Quando ela muda de um produto para outro, quem perde é quem usa mais de um.

Separar as duas coisas transforma uma negociação sem fim numa pergunta simples: **isto é identidade ou comportamento?** Se é identidade, o produto decide. Se é comportamento, o sistema decide, para todos.

## Por que não um fork

A cópia é tentadora porque resolve o problema de hoje. O produto ganha controle total e entrega no prazo.

O custo vem depois, e cresce. Cada correção de acessibilidade, cada componente novo, cada ajuste do tema escuro precisa ser levado à cópia à mão. Em pouco tempo, ninguém leva. O produto fica com uma versão do sistema que só ele mantém, e que envelhece sozinha.

Eu não acredito que a resposta seja proibir o fork. Acredito que seja torná-lo desnecessário: oferecer um caminho oficial para a identidade que custe menos do que copiar.

## Um contrato, não uma lista de opções

No Giro, esse caminho é um contrato de marca. Ele diz, de forma explícita e versionada, o que um produto pode trocar: a escala da cor de marca, a família tipográfica e, se precisar, as escalas de feedback. Nada além disso.

O limite parece estreito, e é de propósito. Como todo o resto do sistema aponta para esses poucos valores, trocar a escala da marca muda os botões, os links, o foco, os estados e o tema escuro de uma vez. O produto ganha a sua identidade inteira mexendo em pouco, e tudo o que o Giro corrigir depois chega a ele sem esforço.

A palavra que importa é "contrato". Uma lista de opções cresce a cada pedido. Um contrato tem fronteiras, e mudar as fronteiras é uma decisão do sistema, tomada uma vez, para todos os produtos.

## O que não se negocia

Há uma coisa que nenhuma marca pode trocar: o contraste.

As Diretrizes de Acessibilidade para Conteúdo Web pedem contraste mínimo de 4,5:1 entre o texto e o fundo [1]. Não é uma questão de gosto. Abaixo disso, uma parte real das pessoas deixa de conseguir ler. Uma cor de marca bonita que reprova nesse teste não é uma escolha de identidade. É um defeito.

Por isso, o contrato do Giro não confia na boa vontade. Ele lista os pares que qualquer marca precisa sustentar, nos dois temas, como o texto sobre o botão em repouso, no hover e pressionado. A cor do texto sobre a marca é escolhida pelo contraste, não pelo gosto. E uma marca que não alcança o mínimo é apontada antes de chegar a um produto.

Gosto de pensar nisso como a diferença entre liberdade e abandono. Deixar um produto escolher qualquer cor, sem verificar, parece respeito pela marca dele. Na prática, é deixá-lo sozinho com um problema que o sistema sabia resolver.

## O tema escuro acompanha

Uma consequência que eu considero central: o tema escuro de uma marca nova não é trabalho extra. Como o contrato troca a escala inteira, e não uma cor isolada, o sistema já sabe qual passo usar em cada tema.

Quando um produto precisa de algo diferente no escuro, ele pode pedir uma exceção explícita. Explícita é a palavra-chave: ela fica escrita no contrato, à vista de quem revisa, em vez de escondida num arquivo do produto.

## A troca

Um produto que aceita o contrato abre mão de mudar o comportamento. Em troca, recebe a própria identidade de forma barata, o tema escuro de graça, o contraste garantido e cada melhoria futura do Giro sem esforço.

Acho que essa troca é boa para quase todos os produtos. E quando não for, prefiro discutir a fronteira do contrato a descobrir, um ano depois, um fork que ninguém mantém.

## Referências

1. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*, critério 1.4.3, Contraste (Mínimo). Recomendação do W3C, 2023. [w3.org/TR/WCAG22/#contrast-minimum](https://www.w3.org/TR/WCAG22/#contrast-minimum)
