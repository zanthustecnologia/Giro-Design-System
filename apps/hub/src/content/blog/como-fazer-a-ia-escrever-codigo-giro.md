---
title: 'Design system para pessoas e para IA: como preparar um design para ambos'
description: 'A chegada dos assistentes de IA expõe um pressuposto raramente examinado: o de que o leitor de um design system é uma pessoa. O que essa mudança revela sobre os fundamentos do sistema, e as três convicções que orientaram o Giro.'
pubDate: 2026-12-09T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: guia
tags:
  - IA
  - Visão
  - Qualidade
cover: /images/blog/ia-que-segue-o-giro.svg
coverAlt: 'Ilustração: um olho humano e um olho de pixels olham para a mesma página; a metade de cima mostra a interface, a de baixo mostra o código.'
draft: true
---

Todo design system repousa sobre um pressuposto raramente examinado: o de que o seu leitor é uma pessoa. A documentação, os exemplos e até as lacunas foram pensados para alguém capaz de ler com atenção, de perguntar quando algo não está claro e de completar, pelo convívio com o time, aquilo que nunca chegou a ser escrito. Esse pressuposto sustentou bem os design systems por uma década. Ele deixou de ser suficiente.

Uma parte crescente do código de interface é hoje escrita, ou ao menos esboçada, por assistentes de IA. Eles leem a documentação inteira em segundos, mas não perguntam, e o que não encontram não os detém: eles o completam com o que é provável. A questão que me interessa não é se essa mudança é boa ou ruim. É o que ela revela sobre os fundamentos de um design system, e o que precisa mudar para que ele sirva aos dois leitores sem trair nenhum deles.

## O plausível não é o correto

Peça a um assistente "uma tela de login com o Giro" sem oferecer o Giro a ele. O resultado será convincente: um botão com uma variante verossímil, uma cor com um nome verossímil. Nada disso existe. O modelo não erra por desatenção; erra por construção. Um modelo de linguagem produz a continuação mais provável a partir do que viu, e o mais provável, na ausência do nosso sistema, é a média dos sistemas públicos que compuseram o seu treino. O resultado é coerente com o mundo e incoerente com o Giro.

O fenômeno está documentado. Uma análise de centenas de milhares de trechos de código gerados por 16 modelos encontrou recomendações de pacotes inexistentes numa proporção que foi de cerca de 5% nos modelos comerciais a mais de 20% nos modelos abertos \[1]. Componentes e tokens de um sistema interno são um caso mais severo do mesmo problema: o modelo não apenas pode errar o nome, ele nunca teve acesso ao nome certo.

O que torna esse erro perigoso não é a frequência, mas a forma. Um erro grosseiro é apanhado na primeira revisão. Um erro plausível atravessa a revisão justamente porque se parece com o acerto.

A pesquisa também indica a direção. Oferecer ao modelo, no momento da geração, os documentos relevantes reduz os erros em tarefas que dependem de conhecimento específico \[2]. Para um design system, a consequência é uma mudança de critério. Durante anos, perguntamos se a documentação estava boa: completa, clara, atualizada. A pergunta agora é se ela é recuperável e inequívoca para quem escreve o código, no momento em que o escreve.

## O que se sabia e nunca foi escrito

Michael Polanyi resumiu numa frase um problema que a epistemologia ainda não resolveu: sabemos mais do que conseguimos dizer \[3]. Grande parte do que faz um design system funcionar é desse tipo. Que determinado token não se usa fora de um contexto específico. Que certa variante sobrevive por razões históricas e não deveria ser escolhida. Que um padrão foi abandonado depois de um teste com usuários. Esse conhecimento circula em conversas, revisões e no convívio do time. Uma pessoa recém-chegada o absorve aos poucos. A IA não tem acesso a nenhuma dessas vias.

Daí uma implicação que considero central: preparar um design system para a IA é, antes de tudo, explicitar o que antes podia permanecer implícito. E o esforço não beneficia apenas a máquina. Cada regra que precisou ser escrita para a IA é uma regra que deixa de depender da memória de quem estava presente quando ela foi decidida.

## Três convicções

Quando começamos a preparar o Giro para esse segundo leitor, três convicções orientaram as decisões. Nenhuma delas é original isoladamente. O que me interessa é o que implicam em conjunto.

### 1. Uma fonte, nunca duas

A resposta mais imediata seria escrever um documento dedicado à IA. Ela tem a vantagem da rapidez e um defeito estrutural: cria uma segunda fonte de verdade. Duas fontes que descrevem o mesmo objeto só permanecem sincronizadas enquanto alguém se encarrega de sincronizá-las, e esse alguém, cedo ou tarde, deixa de existir. O documento envelhece em silêncio, e ninguém percebe até que o código errado chegue a um produto.

No Giro, por isso, tudo o que a IA lê é derivado das mesmas fontes que as pessoas leem: o código dos componentes, os tokens e as páginas do Hub. Quando um componente muda, o servidor MCP, os arquivos em texto e o console do Hub mudam com ele. Não há uma versão da verdade para as máquinas e outra para as pessoas. Há uma fonte e duas formas de leitura.

![Diagrama: uma fonte, nunca duas. O código dos componentes, os tokens e as páginas do Hub geram as duas saídas: para as pessoas, as páginas de fundamentos, componentes e padrões; para a IA, o MCP, o instrucoes.md, o llms.txt e o console do Hub. Quando um componente muda, as duas saídas mudam juntas.](/images/blog/uma-fonte.webp)

### 2. Nenhum leitor paga pelo outro

Uma página escrita para dois leitores corre o risco de não servir bem a nenhum. Instruções dirigidas à IA, intercaladas no texto, degradam a leitura humana. Um texto pensado só para pessoas deixa à IA a tarefa de adivinhar o que é regra e o que é comentário.

A solução que adotamos separa o canal, não o conteúdo. O que existe apenas para a IA está no código da página e não aparece na tela: quem lê o Hub encontra documentação; quem lê o HTML encontra, logo no início, o endereço do Giro inteiro em texto. O conteúdo é o mesmo. Muda o que cada leitor precisa ver para alcançá-lo.

### 3. Do pedido à verificação

"Use os tokens corretos" é uma instrução, e instruções dependem da disposição de quem as recebe. Um modelo pode segui-las ou não, e não há como saber de antemão. Uma regra só se torna confiável quando existe um procedimento capaz de dizer, sem ambiguidade, se ela foi cumprida.

Por isso investimos antes na verificação do que na geração. O servidor do Giro revisa o código e aponta props inexistentes, props descontinuadas, valores fixos e tokens fora da camada adequada. O console do Hub confere o código colado antes de montar o pedido à IA. A regra deixa de ser um apelo ao modelo e passa a ser uma propriedade verificável do código, seja ele escrito por uma pessoa ou por uma máquina.

## O que a verificação não alcança

Seria um equívoco concluir que contexto e verificação resolvem o problema. A revisão automática enxerga o que tem nome: componentes, props, tokens. Ela não enxerga uma hierarquia confusa, uma mensagem de erro que não orienta a correção ou um estado vazio esquecido. Essas são decisões de design, e continuam sendo. Um design system oferece um vocabulário; a frase permanece responsabilidade de quem projeta.

Há também uma questão de método. Afirmar que o Giro "funciona bem com IA" sem medir seria repetir, em outro registro, o erro que criticamos nos modelos: tomar o plausível pelo verdadeiro. A medida que proponho é simples. Gerar a mesma tela com e sem o Giro no contexto e contar o que a revisão aponta em cada caso. Com contexto, o número deveria se aproximar de zero. Se não se aproximar, a falha está no sistema, e não no modelo, e é ali que deve ser corrigida.

## Uma linguagem comum, com um novo falante

Um design system sempre foi uma linguagem comum: um conjunto de decisões tomadas uma vez para que pessoas diferentes, em produtos diferentes, não precisem tomá-las de novo. Essa definição continua válida. O que mudou é o conjunto de falantes.

Preparar um sistema para a IA não é, portanto, um projeto paralelo à documentação, mas um teste mais exigente dela. Um leitor que não pergunta expõe cada ambiguidade, cada regra tácita e cada inconsistência que os leitores humanos vinham compensando sem perceber.

Não sei se as convicções descritas aqui resistirão à próxima geração de modelos. Algumas talvez precisem ser revistas. A pergunta que as originou, porém, me parece duradoura: o que, no nosso sistema, só funciona porque alguém sabe e ninguém escreveu?

## Referências

1. Spracklen, J. et al. *We Have a Package for You! A Comprehensive Analysis of Package Hallucinations by Code Generating LLMs*. USENIX Security Symposium, 2025. [arXiv:2406.10279](https://arxiv.org/abs/2406.10279)
2. Lewis, P. et al. *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*. NeurIPS, 2020. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
3. Polanyi, M. *The Tacit Dimension*. Chicago: University of Chicago Press, 1966.
4. Anthropic. *Introducing the Model Context Protocol*, 2024. [anthropic.com/news/model-context-protocol](https://www.anthropic.com/news/model-context-protocol)
5. Howard, J. *The /llms.txt file*, 2024. [llmstxt.org](https://llmstxt.org)
