---
title: "Um sistema, não dois"
description: "Duas bibliotecas de componentes escritas por times diferentes se afastam com o tempo, a menos que algo as obrigue a convergir. Por que o Giro escolheu uma referência explícita, uma prova automática e uma língua para cada plataforma."
pubDate: 2026-12-03
author: src/content/authors/felipe-joaquim.json
category: release
tags: ["Visão", "React", "Flutter", "Consistência"]
draft: true
cover: /images/blog/giro-duas-plataformas.svg
coverAlt: "Uma janela de navegador e um celular desenhados em linha, ligados ao centro por um ponto azul chamado tokens."
generation: Moholy-Nagy
versions:
  - package: "@giro-ds/react"
    version: "12.8.1"
  - package: "flutter_giro"
    version: "0.5.0"
  - package: "@giro-ds/tokens"
    version: "2.0.2"
  - package: "@giro-ds/mcp"
    version: "1.2.6"
---

Todo design system multiplataforma começa com uma promessa: a mesma linguagem na web e no celular. E quase todos descobrem, alguns anos depois, que mantêm duas linguagens parecidas.

Não acontece por descuido. Acontece porque duas bibliotecas escritas por pessoas diferentes, em tecnologias diferentes, recebem pedidos diferentes. Cada decisão local é razoável. A soma delas é uma divergência que ninguém escolheu.

Quando começamos a levar o Giro ao Flutter, a pergunta que me ocupava não era "como construir os componentes". Era "o que vai impedir que eles se afastem".

## Consistência é custo cognitivo, não estética

Consistência está entre as heurísticas de usabilidade de Jakob Nielsen desde 1994: as pessoas não deveriam ter que se perguntar se palavras, situações ou ações diferentes significam a mesma coisa [1]. Gosto de ler essa heurística como uma conta. Cada diferença sem motivo cobra um pouco de atenção de quem usa. Uma interface previsível devolve essa atenção à tarefa.

Num sistema com duas plataformas, a conta tem mais uma linha. A divergência cobra também de quem constrói: a designer que desenha uma tela precisa saber em qual plataforma ela vai rodar, e o time que corrige um defeito precisa corrigi-lo duas vezes, de dois jeitos.

Por isso, eu não trato paridade como um objetivo de qualidade. Trato como a razão de o sistema existir.

## Três decisões

### 1. Uma referência explícita

Quando duas implementações discordam, alguém precisa decidir qual está certa. Se essa decisão é tomada caso a caso, ela vira negociação, e negociação tem custo e memória curta.

No Giro, decidimos uma vez: o React é a referência. Ele é a implementação mais antiga, a mais usada e a mais testada. Quando um componente existe nas duas plataformas, o comportamento do React define o do Flutter. Quando um token diverge, ele volta ao valor do React.

Não é uma afirmação de que a web é mais importante. É uma regra de desempate. Uma regra arbitrária, mas conhecida, é melhor que uma discussão justa que se repete toda semana.

### 2. Paridade provada, não prometida

Disciplina não escala. Um time cuidadoso mantém duas bibliotecas alinhadas por alguns meses. Depois chegam as pessoas novas, os prazos e as exceções.

Por isso, a paridade dos tokens no Giro não depende de ninguém lembrar. As duas plataformas são geradas das mesmas definições, e um teste compara cada valor do Flutter com o da web, no tema claro, no escuro e com uma marca trocada. Se eles divergem, a versão não sai.

O que eu aprendi com isso vale além dos tokens: quando uma regra importa, ela precisa de uma prova automática. Uma regra sem prova é uma intenção.

### 3. Cada plataforma fala a própria língua

A paridade tem um limite, e ele é deliberado. O Giro é um sistema só, mas não obriga o Flutter a parecer React.

Quem programa em Flutter lê `GiroColorScheme.of(context).backgroundDefault`. Quem programa para a web lê `--color-background-default`. O nome é o mesmo, a gramática é a de cada plataforma. A documentação do Flutter fala Flutter, sem traduzir do React. Um design system que exige que o desenvolvedor pense em outra tecnologia para usá-lo cobra um custo que ninguém paga por muito tempo.

A linha que eu traço é esta: **a decisão é uma só, a expressão é nativa**. A cor, o espaço, o estado e o comportamento são do Giro. A sintaxe é de cada plataforma.

## O que esta geração entrega

Esta é a primeira versão em que o Giro chega às duas plataformas com o mesmo conjunto de tokens e a mesma regra de referência. Ela fecha a geração Moholy-Nagy, dedicada a experimentar e a construir as fundações. As versões de cada pacote estão no fim deste texto, e as mudanças, no [changelog](/changelog).

O que fica para a próxima geração é a parte mais difícil: estender a mesma garantia dos tokens aos componentes, para que a paridade de comportamento também seja provada, e não apenas revisada.

## Referências

1. Nielsen, J. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994 (atualizado em 2024). [nngroup.com/articles/ten-usability-heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
