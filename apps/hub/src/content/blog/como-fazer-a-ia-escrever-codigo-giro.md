---
title: "A IA também lê o seu design system"
description: "Assistentes de IA já escrevem boa parte do código de interface. Eles leem a documentação inteira em segundos e inventam com confiança quando falta algo. O que isso muda num design system, e as três convicções que guiam o Giro."
pubDate: 2026-12-09
author: src/content/authors/felipe-joaquim.json
category: guia
tags: ["IA", "Visão", "Qualidade"]
draft: true
cover: /images/blog/ia-que-segue-o-giro.svg
coverAlt: "Ilustração: um olho humano e um olho de pixels olham para a mesma página; a metade de cima mostra a interface, a de baixo mostra o código."
---

Durante anos, o leitor de um design system foi uma pessoa. A designer que procurava o espaçamento certo, o desenvolvedor que conferia as props de um componente. Escrevíamos para alguém que lia com atenção, perguntava quando tinha dúvida e aprendia com o tempo.

Esse leitor continua aqui. Mas hoje boa parte do código de interface passa antes por outro leitor: um assistente de IA. Ele lê a documentação inteira em segundos, não se cansa e não pergunta. Quando falta alguma coisa, ele não para. Ele inventa, e inventa com confiança.

Acredito que essa mudança altera o que um design system precisa ser. Este texto explica por quê.

![Diagrama: dois leitores, a mesma documentação. A pessoa lê para entender: aos poucos, com atenção; quando falta algo, pergunta; aprende com o tempo; precisa de exemplos e contexto. O assistente de IA lê para gerar código: tudo, em segundos; quando falta algo, inventa, com confiança; aprende só o que está no contexto; precisa de regras que dá para verificar.](/images/blog/dois-leitores.webp)

## O erro da IA é sistemático, e por isso é perigoso

Peça a um assistente "uma tela de login com o Giro" sem dar o Giro a ele. O resultado vai parecer certo: um botão com uma variante plausível, uma cor com um nome plausível. Nada disso existe. O modelo produz o provável, e o provável é a média dos design systems públicos que ele viu no treino, não o nosso.

Esse tipo de erro está documentado. Uma análise de centenas de milhares de trechos de código gerados por 16 modelos encontrou uma parcela relevante de recomendações de pacotes que não existem [1]. Componentes e tokens de um sistema interno são o mesmo fenômeno, com uma agravante: o modelo nunca viu o nosso sistema.

O que me preocupa não é o erro em si. É que ele passa numa revisão apressada, justamente porque parece certo.

A pesquisa também aponta a saída. Entregar ao modelo os documentos relevantes no momento da geração reduz os erros em tarefas que dependem de conhecimento específico [2]. Para um design system, a consequência é clara: **a pergunta deixou de ser "a documentação está boa?" e passou a ser "a documentação é recuperável por quem escreve o código?"**

## Três convicções

Quando começamos a preparar o Giro para esse segundo leitor, três convicções guiaram as decisões.

### 1. Uma fonte, nunca duas

A solução óbvia seria escrever um documento "para IA". Eu rejeito essa solução. Um texto escrito à mão ao lado da documentação envelhece em silêncio. Ninguém percebe que ele ficou para trás até que o código errado chegue a um produto.

No Giro, tudo o que a IA lê é gerado das mesmas fontes que as pessoas leem: o código dos componentes, os tokens e as páginas do Hub. Quando um componente muda, o servidor MCP, os arquivos em texto e o console do Hub mudam junto. Não existe uma versão da verdade para máquinas e outra para pessoas.

### 2. As pessoas não pagam pela máquina

Uma página escrita para dois leitores corre o risco de ficar pior para os dois. Instruções para a IA no meio do texto poluem a leitura de quem é humano.

Por isso, o que existe só para a IA está no código da página e não aparece na tela. Quem lê o Hub vê documentação. Quem lê o HTML encontra, logo no início, onde está o Giro inteiro em texto. Cada leitor recebe o que precisa, e um não paga pelo outro.

### 3. Regra boa é regra verificável

"Use os tokens certos" é um pedido. Uma revisão que aponta o token errado é uma garantia. A diferença parece pequena, mas define se a regra funciona quando ninguém está olhando.

Por isso, investimos primeiro em conferir e só depois em gerar. O servidor do Giro revisa o código e aponta props que não existem, props descontinuadas, valores fixos e tokens legados. O console do Hub confere o código colado antes de montar o pedido para a IA. A regra deixa de depender da boa vontade do modelo.

## O que a IA não substitui

Não acredito que contexto resolva tudo, e acho importante dizer o que fica de fora.

A revisão automática enxerga nomes, props e tokens. Ela não enxerga uma hierarquia confusa, uma mensagem de erro que não diz como corrigir ou um estado vazio esquecido. Isso continua sendo design. Um design system dá o vocabulário. A frase continua sendo responsabilidade de quem projeta.

Também não acredito em confiar sem medir. A métrica que proponho é simples: gerar a mesma tela com e sem o Giro no contexto e contar o que a revisão aponta. O número com contexto deveria estar perto de zero. Se não estiver, o problema é nosso, não da IA.

## O papel continua o mesmo

Um design system sempre foi uma linguagem comum. Ele existe para que pessoas diferentes, em produtos diferentes, tomem as mesmas decisões sem precisar combiná-las de novo.

O que mudou é quem fala essa linguagem. Agora ela precisa ser legível também por quem escreve código ao nosso lado, numa velocidade que nenhum de nós acompanha. Preparar o sistema para esse leitor não é um projeto paralelo. É parte do trabalho.

## Referências

1. Spracklen, J. et al. *We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs*. USENIX Security Symposium, 2025. [arXiv:2406.10279](https://arxiv.org/abs/2406.10279)
2. Lewis, P. et al. *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. NeurIPS, 2020. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
3. Anthropic. *Introducing the Model Context Protocol*, 2024. [anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol)
4. Howard, J. *The /llms.txt file*, 2024. [llmstxt.org](https://llmstxt.org)
