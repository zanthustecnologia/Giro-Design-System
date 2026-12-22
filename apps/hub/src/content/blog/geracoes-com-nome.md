---
title: 'Versões e gerações: as duas temporalidades de um design system'
description: 'Um número de versão diz se é seguro atualizar. Não diz o que mudou nem por quê. Por que o Giro tem uma segunda forma de marcar o tempo, e por que ela homenageia designers.'
pubDate: 2026-12-08T00:00:00.000Z
author: src/content/authors/felipe-joaquim.json
category: bastidores
tags:
  - Gerações
  - Visão
  - História do design
cover: /images/blog/geracoes-com-nome.webp
coverAlt: 'Ilustração: um corte geológico com muitas camadas finas em tons quentes, a geração Moholy-Nagy, uma por versão; acima, uma camada azul tracejada, Aicher, a próxima; à direita, um testemunho de sondagem que vai da versão 0.1.0 à 12.8.1.'
draft: false
---

Em software, costuma-se aceitar que o número de versão conta a história de um sistema. Quem vê a versão 12 de uma biblioteca supõe que ela seja mais madura que a versão 3 e que, entre uma e outra, tenha havido uma evolução contínua, mensurável pela distância entre os números. Esse pressuposto merece ser examinado, pois tem implicações práticas para a concepção e a evolução de um design system. Afinal, o que, exatamente, um número de versão mede?

## O que um número de versão mede

O versionamento semântico é uma das convenções mais bem-sucedidas da engenharia de software \[1]. Três números, cada qual associado à natureza de uma mudança: correção compatível, ampliação de funcionalidades com preservação da compatibilidade e alteração incompatível da API pública. Quem atualiza dispõe, assim, de uma indicação sobre o que esperar. O Giro adota essa convenção em todos os seus pacotes. E não há razão para abandoná-la.

A questão está no seu alcance. O versionamento semântico estabelece um contrato de compatibilidade e é bem-sucedido justamente porque delimita aquilo que se propõe a comunicar. Uma versão maior pode corresponder à remoção de uma única propriedade pública de um componente. Uma mudança profunda na arquitetura interna do sistema pode ser introduzida em uma versão menor, desde que se preserve a compatibilidade com a API pública. O número informa sobre a natureza da atualização, mas pouco diz sobre a direção em que o sistema evolui.

Atribuir ao versionamento semântico um significado que extrapola essa finalidade produz equívocos. Pode-se incrementar uma versão maior para sinalizar a ambição de uma entrega ou introduzir uma mudança significativa de concepção sem que sua importância seja percebida por meio da numeração. Em ambos os casos, espera-se do número um significado que a convenção jamais se propôs a comunicar.

## Duas temporalidades

Nosso design system vive em dois tempos. No tempo dos pacotes, as mudanças são recorrentes: a introdução de um componente, a correção de um comportamento, a reorganização de um conjunto de tokens. No tempo da concepção, as mudanças são menos frequentes e envolvem questões mais profundas: como o sistema se organiza, o que se entende por consistência e a quem ele serve.

Thomas Kuhn descreveu um fenômeno semelhante na história da ciência \[2]. Durante longos períodos, a ciência avança pela resolução de problemas no interior de um conjunto de pressupostos compartilhados, ao qual Kuhn atribuiu o nome de paradigma. Em determinados momentos, esses próprios pressupostos são revistos, modificando aquilo que se reconhece como problema e os critérios pelos quais se reconhece uma solução.

A analogia tem limites evidentes, uma vez que um design system não constitui uma ciência. Ainda assim, ela ajuda a compreender a diferença entre as duas temporalidades: as versões registram as mudanças nos pacotes; as gerações registram as transformações na concepção do sistema.

Por essa razão, no Giro, versão e geração constituem duas dimensões distintas da evolução do sistema. Os pacotes seguem sua própria numeração, enquanto a geração muda quando se modifica a concepção que orienta seu desenvolvimento. Pacotes pertencentes à mesma geração podem apresentar números de versão muito diferentes, pois cada dimensão responde a uma pergunta própria.

![Diagrama: duas medidas de tempo. Cada pacote segue a sua numeração: @giro-ds/react na versão 12.8.1, @giro-ds/tokens na 2.0.2, @giro-ds/mcp na 1.2.6 e flutter\_giro na 0.5.0. Todos pertencem à mesma geração, Moholy-Nagy, a vigente. A próxima geração, Aicher, ainda não começou.](/images/blog/duas-medidas.webp)

## Por que nomes e por que designers

As gerações poderiam ter sido numeradas. A numeração indicaria a sucessão entre elas. A atribuição de nomes, por sua vez, permite explicitar a direção pretendida.

Ao receber o nome de um designer, uma geração incorpora uma postura que pode ser estudada, discutida e, sobretudo, empregada como critério de decisão. Diante de uma escolha difícil, torna-se possível recorrer aos compromissos assumidos pela geração, em vez de decidir exclusivamente com base nas circunstâncias imediatas. O nome funciona, portanto, como uma restrição deliberada.

Há, contudo, um risco que convém reconhecer. Um nome que não condiciona decisão alguma é apenas ornamento. A escolha somente se justifica se, ao término de cada geração, for possível avaliar em que medida o sistema honrou ou contrariou a postura que tomou emprestada.

## Moholy-Nagy: a técnica como matéria

A primeira geração do Giro homenageia László Moholy-Nagy, professor da Bauhaus entre 1923 e 1928 \[3, 7]. Em sua obra, a técnica assumia o caráter de matéria-prima da investigação. A fotografia, a luz, o cinema e os materiais industriais constituíam possibilidades de experimentação por meio das quais se poderiam descobrir novas formas de perceber, compreender e transformar o mundo.

Essa postura descreve com fidelidade o início do Giro. Nesse período, surgiram a linguagem visual, a primeira arquitetura de tokens, as bibliotecas de componentes, a documentação viva e o servidor que disponibiliza o sistema aos assistentes de código. Boa parte dessas realizações resultou de descobertas feitas ao longo do próprio percurso, como expressam os princípios da geração: investigar, descobrir e construir.

Experimentar deixa marcas. Algumas decisões daquela fase seriam hoje tomadas de outra maneira. Essas decisões constituem o registro de um período em que o sistema ainda aprendia o que era e o que poderia vir a ser.

## Aicher: o método como forma

A próxima geração homenageia Otl Aicher, um dos fundadores da Escola Superior da Forma de Ulm. Enquanto a obra de Moholy-Nagy oferece uma perspectiva centrada na experimentação, a de Aicher permite compreender o potencial do método na organização de sistemas complexos.

As identidades visuais desenvolvidas por Aicher e suas equipes para a Lufthansa e para os Jogos Olímpicos de Munique, em 1972, demonstram uma qualidade particularmente relevante: a existência de regras suficientemente claras para que diferentes profissionais pudessem produzir peças distintas, preservando a unidade do conjunto \[4, 5, 9].

Aicher compreendia que a liberdade de criação poderia resultar da existência de regras compartilhadas. Ao estabelecer os elementos e suas possibilidades de combinação, um sistema oferecia condições para que diferentes pessoas trabalhassem com autonomia, sem comprometer sua coerência.

É dessa capacidade que o Giro precisa agora. A primeira geração estabeleceu os elementos constitutivos do sistema; a próxima deverá organizá-los segundo um método. Isso implica reestruturar a arquitetura de tokens, conferir independência aos pacotes e estabelecer condições para que diferentes produtos e plataformas compartilhem uma mesma linguagem. Os princípios dessa geração são organizar, integrar e expandir.

![Ilustração: à esquerda, formas soltas, giradas e sobrepostas, à maneira de Moholy-Nagy; no meio, as mesmas formas se aproximam de uma grade; à direita, cada uma ocupa o seu módulo, à maneira de Aicher.](/images/blog/da-forma-a-grade.svg)

## Continuidade e ruptura

A sequência admite uma leitura harmoniosa. Max Bill, antigo aluno da Bauhaus, foi o primeiro reitor de Ulm, e a passagem de uma escola à outra poderia ser interpretada como uma transição gradual da experimentação ao método.

A história, entretanto, é menos linear. Ulm apresentou-se inicialmente como uma continuação da Bauhaus, mas logo surgiram divergências acerca dos fundamentos do ensino do design. Max Bill deixou a escola em 1957, após conflitos com professores que, como Aicher, defendiam uma aproximação maior entre design, ciência e tecnologia \[6, 8].

Anos depois, o próprio Aicher se oporia à redução do design a um método puramente analítico. A história torna-se, assim, menos confortável que a de uma herança tranquila e, justamente por isso, mais instrutiva.

Ela tem uma implicação para o Giro. A passagem da experimentação ao método envolve escolhas e renúncias. Exige reconsiderar práticas que caracterizaram a primeira geração: a tolerância à exceção, a liberdade de decidir caso a caso e a experimentação sem compromissos previamente estabelecidos.

O desafio consiste em desenvolver um método que preserve a capacidade de experimentar sem comprometer a coerência do sistema. Dar nome às gerações torna essa tensão visível e, portanto, discutível.

Nenhum nome garante coisa alguma. Uma intenção nomeada, porém, pode ser cobrada, enquanto uma intenção implícita permanece sujeita a interpretações. Se, ao término da geração Aicher, o sistema estiver mais organizado e menos capaz de aprender, o nome terá servido ao menos para tornar visível essa perda.

## Referências

1. Preston-Werner, T. Semantic Versioning 2.0.0. Disponível em: [semver.org](https://semver.org/?utm_source=chatgpt.com).
2. Kuhn, T. S. The Structure of Scientific Revolutions. Chicago: University of Chicago Press, 1962.
3. Moholy-Nagy, L. Vision in Motion. Chicago: Paul Theobald, 1947.
4. Aicher, O. The World as Design. Berlim: Ernst & Sohn, 1994.
5. Rathgeb, M. Otl Aicher. Londres: Phaidon, 2006.
6. Spitz, R. HfG Ulm: The View Behind the Foreground. The Political History of the Ulm School of Design, 1953–1968. Stuttgart: Edition Axel Menges, 2002.
7. Bauhaus Kooperation. László Moholy-Nagy. [Biografia institucional](https://bauhauskooperation.de/en/wissen/das-bauhaus/koepfe/biografien/biografie-detail/person-Moholy-Nagy-L%C3%A1szl%C3%B3-843?utm_source=chatgpt.com).
8. HfG-Archiv Ulm. History of the Ulm School of Design. Disponível no [arquivo institucional](https://hfg-archiv.museumulm.de/en/the-hfg-archive/history/?utm_source=chatgpt.com).
9. International Design Center Berlin. The Rainbow Games. Disponível em: [otlaicher.de](https://www.otlaicher.de/en/articles/the-rainbow-games/?utm_source=chatgpt.com).
