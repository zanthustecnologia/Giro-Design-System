---
title: "O nome é a decisão"
description: "Um valor solto adia uma decisão; um token a registra. Por que o Giro separa os tokens em camadas que mudam em ritmos diferentes, e por que a regra mais impopular do sistema é também a mais importante."
pubDate: 2026-12-04
author: src/content/authors/felipe-joaquim.json
category: fundamentos
tags: ["Tokens", "Visão", "Arquitetura"]
draft: true
cover: /images/blog/tokens-tres-camadas.svg
coverAlt: "Três formas ligadas por setas: um círculo cheio chamado core, um círculo vazado chamado semântico e uma pílula azul chamada componente, com os tokens --radius-8, --radius-sm e --button-radius."
---

`#111119` é uma cor. Ela diz exatamente o que aparece na tela e nada sobre por que está ali. Pode ser o fundo da página, o texto de um título ou a borda de um campo. Quem escreveu sabia. Quem lê, meses depois, precisa adivinhar.

Eu vejo um valor solto como uma decisão adiada. Ela não desaparece: volta no dia em que chega o tema escuro, ou no dia em que outro produto precisa da própria marca. Nesse dia, alguém abre cada arquivo e decide, um por um, o que aquele valor queria dizer.

Um token não é um apelido para um valor. É o registro de uma decisão. Este texto é sobre o que isso exige.

## Camadas que mudam em ritmos diferentes

Em 1972, David Parnas propôs um critério para dividir um sistema em módulos que ainda me parece o mais útil já escrito sobre o assunto: separe as decisões que tendem a mudar, e esconda cada uma atrás de uma interface estável [1]. Quem usa a interface não precisa saber o que está por trás dela, e por isso não quebra quando isso muda.

Os tokens do Giro seguem esse critério. Eles estão em três camadas porque há três tipos de decisão, e cada um muda num ritmo diferente.

**A paleta muda raramente.** Quais azuis, quais cinzas, quais passos de espaçamento existem. É a camada core, e ela não tem opinião sobre uso.

**O papel muda quando o design muda.** Qual cor é o texto principal, qual é o fundo, qual espaço separa dois grupos. É a camada semântica, e é aqui que as decisões de design de fato moram.

**O componente muda quando uma peça evolui.** O raio do botão, o fundo do campo em foco. É a camada de componente, e ela existe para que mudar uma peça não mude as outras.

Quando o tema escuro troca o fundo, a mudança acontece no papel, não no produto. Quando uma marca troca o azul, a mudança acontece na paleta, e o resto acompanha. Cada decisão tem um lugar, e mudar uma não obriga a revisar as outras.

## A regra impopular

Toda arquitetura de tokens tem uma regra que ninguém gosta de seguir. No Giro, é esta: **o código do produto usa apenas tokens semânticos.** Nem a paleta, nem os tokens de componente, nem valores fixos.

Entendo a resistência. O tom exato está ali, na paleta, a um nome de distância. Usar `--color-neutral-900` funciona hoje, e funciona bem. O problema aparece depois: no tema escuro, aquele texto escuro fica sobre um fundo escuro. O produto não errou a cor. Ele pulou a decisão.

Essa regra é o que torna as outras camadas possíveis. Se o produto fala com a paleta, a paleta deixa de ser livre para mudar. Se fala com os tokens de um componente, aquele componente deixa de ser livre para evoluir. Parnas chamaria isso de vazar uma decisão escondida. Eu chamo de dívida.

Por isso, a regra não depende só de boa vontade. A revisão do Giro aponta tokens fora da camada certa e valores fixos no código, para quem escreve à mão e para quem escreve com IA.

## Um nome publicado é um contrato

Se um token registra uma decisão, apagá-lo apaga a decisão de quem confiou nele. Um produto que usa um nome publicado fez um acordo com o sistema, mesmo sem perceber.

Por isso, no Giro, nomes não somem. Quando um token deixa de fazer sentido, ele é marcado como descontinuado, aponta para o substituto e continua funcionando enquanto os produtos migram. É a mesma lógica do versionamento semântico: quebrar um contrato exige avisar antes e mudar o número que diz isso [2].

Esse cuidado tem custo para quem mantém o sistema. Os nomes antigos convivem com os novos por um tempo, e a lista fica maior do que o ideal. Prefiro esse custo ao custo de uma atualização que quebra um produto em silêncio.

## O preço da indireção

Três camadas têm um preço honesto: mais nomes e mais passos entre o nome e a cor. Para saber que azul aparece de fato, é preciso seguir a cadeia.

Eu aceito esse preço por uma razão de distribuição. A indireção é paga uma vez, por quem mantém o sistema, que escreve os nomes, mantém as camadas e constrói as ferramentas que resolvem a cadeia. A flexibilidade é recebida por todos os produtos, em cada tema e em cada marca, sem que eles precisem fazer nada.

Um design system existe para concentrar custos que, sem ele, seriam pagos muitas vezes. Os tokens são o exemplo mais claro disso.

## Referências

1. Parnas, D. L. *On the Criteria To Be Used in Decomposing Systems into Modules*. Communications of the ACM, 15(12), 1972. [doi.org/10.1145/361598.361623](https://doi.org/10.1145/361598.361623)
2. Preston-Werner, T. *Semantic Versioning 2.0.0*. [semver.org](https://semver.org)
