---
title: "React e Flutter num só design system: como o Giro evita que as plataformas se afastem"
description: "Duas bibliotecas de componentes tendem a se afastar, mesmo quando nascem do mesmo desenho. Por que o Giro trata a paridade como algo a provar, e não a prometer, e onde ela deliberadamente termina."
pubDate: 2026-12-03
author: src/content/authors/felipe-joaquim.json
category: release
tags: ["Visão", "React", "Flutter", "Consistência"]
draft: true
cover: /images/blog/giro-um-design-system-duas-plataformas.webp
coverAlt: "Ilustração em cores chapadas sobre fundo lilás: à esquerda, uma janela de navegador vermelha com um campo e uma lista presa a ele; à direita, um celular azul com o mesmo campo e uma folha que sobe da base. Nos dois, a opção escolhida é amarela, e um círculo amarelo fica entre eles."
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

Todo design system que atende a mais de uma plataforma começa com uma promessa: a mesma linguagem na web e no celular. E muitos descobrem, alguns anos depois, que mantêm duas linguagens parecidas.

A explicação mais comum atribui o problema ao descuido, e a solução proposta costuma ser mais atenção: revisões cruzadas, reuniões de alinhamento, uma pessoa responsável por comparar as duas bibliotecas. O pressuposto por trás dessa solução merece exame. Ele supõe que a paridade é um estado que, uma vez alcançado, se mantém enquanto houver cuidado. A experiência sugere o contrário: a paridade é um equilíbrio instável, e o cuidado, por si só, não basta para sustentá-lo.

## Por que duas bibliotecas se afastam

Duas bibliotecas escritas em tecnologias diferentes, por pessoas diferentes, recebem pedidos diferentes. Um produto móvel precisa de um componente que a web não tem; um defeito é corrigido numa plataforma antes da outra; um valor é ajustado à mão porque o prazo não permitia esperar. Cada decisão local é razoável. A soma delas é uma divergência que ninguém escolheu.

O custo dessa divergência não é estético. A heurística de consistência de Jakob Nielsen pede que as pessoas não precisem se perguntar se palavras, situações ou ações diferentes significam a mesma coisa [1]. Num sistema com duas plataformas, o custo recai também sobre quem constrói: quem desenha uma tela precisa saber em qual plataforma ela vai rodar, e quem corrige um defeito precisa corrigi-lo duas vezes, de dois modos.

Se a divergência nasce de decisões razoáveis, combatê-la com mais atenção é tratar o sintoma. O Giro adota outra abordagem: três mecanismos que tornam a convergência o caminho de menor esforço.

## Uma referência explícita

Quando duas implementações discordam, alguém precisa decidir qual está certa. Decidida caso a caso, a questão vira negociação, e negociações têm custo e memória curta.

No Giro, a decisão foi tomada uma vez: o React é a referência. É a implementação mais antiga, a mais usada e a mais testada, e o Figma acompanha o que ela faz. Quando um componente existe nas duas plataformas, o comportamento do React define o do Flutter. Quando um token diverge do que o React mostra, o token é levado ao valor do React.

Um caso recente ilustra a regra. O véu escuro atrás de um diálogo tinha opacidade de 0,48 no Flutter, que a lia do token, e de 0,3 no React, onde o valor estava fixo no código. Não houve debate sobre qual opacidade era mais adequada. O token passou a valer 0,3, e o React passou a lê-lo. A divergência desapareceu, e a origem do valor passou a ser uma só.

![Diagrama: como o Giro resolve uma divergência entre plataformas. O véu atrás do diálogo valia 0,48 no Flutter, lido do token, e 0,3 no React, fixo no código. A regra de referência leva o token ao valor do React: --opacity-scrim passa a apontar para --opacity-30, e as duas plataformas passam a ler o mesmo token.](/images/blog/plataformas-referencia.webp)

A regra não afirma que a web é mais importante; é uma regra de desempate. Uma regra arbitrária, porém conhecida, custa menos do que uma discussão justa que se repete a cada caso. E tem um limite declarado: o Flutter pode ter o que o React não tem. Barra superior, abas, barra de navegação inferior e seletor de horário, entre outros, existem só no Flutter, porque respondem a necessidades do celular, e não são levados de volta à web.

## Uma fonte e uma prova

A referência resolve divergências depois que elas aparecem. O segundo mecanismo impede que boa parte delas apareça.

Os tokens das duas plataformas não são escritos duas vezes. As mesmas definições geram o CSS da web e o código Dart do Flutter, e um teste compara cada token do Flutter com o da web em três situações: no tema claro, no tema escuro e com todas as cores da marca trocadas. A terceira situação é a mais exigente, porque verifica não apenas os valores, mas a cadeia de referências: se um papel do Flutter apontasse para outro tom da paleta, a troca de marca o denunciaria. O próprio gerador recusa o que o Dart não conseguiria representar como o CSS, como um componente que aponte diretamente para uma cor da paleta.

![Diagrama: uma fonte, duas plataformas e uma prova. As definições de tokens em JSON geram o CSS da web e o Dart do Flutter. O teste de paridade compara cada token do Dart com o do CSS no tema claro, no tema escuro e com a marca trocada, e falha se algum divergir.](/images/blog/plataformas-fonte.webp)

A lição vale além dos tokens: uma regra importante precisa de uma prova automática, porque uma regra sem prova é uma intenção. Mas a prova tem uma condição que convém explicitar. Ela roda com os testes do repositório, e numa máquina sem Flutter é pulada com um aviso. Uma prova que pode ser pulada só vale como garantia num ambiente que a exija, e é esse o passo que transforma o teste em regra de publicação.

## Cada plataforma fala a própria língua

A paridade tem um limite, e ele é deliberado. O Giro é um sistema só, mas não obriga o Flutter a parecer React.

Quem programa para a web escreve `--color-background-default`. Quem programa em Flutter escreve `GiroColorScheme.of(context).backgroundDefault`. O nome é o mesmo; a gramática é a de cada plataforma. A documentação e o Widgetbook do Flutter falam Flutter, sem traduzir do React, porque um design system que exige que se pense noutra tecnologia para usá-lo cobra um custo que ninguém paga por muito tempo.

O mesmo vale para a forma de certos componentes. No React, o Select abre uma lista presa ao campo. No Flutter, abre uma folha que sobe da base da tela, porque a lista presa ao campo se comporta mal em telas pequenas e a folha é o padrão no celular. As opções, os estados, as cores e as regras são as mesmas; muda o recipiente, que segue o idioma da plataforma.

![Diagrama: a mesma decisão, duas expressões. À esquerda, uma janela de navegador com o Select do Giro abrindo uma lista presa ao campo e o token escrito --color-background-default. À direita, um celular com o mesmo Select abrindo uma folha que sobe da base da tela e o token escrito GiroColorScheme.of(context).backgroundDefault. Opções, estados, cores e regras são os mesmos; muda o recipiente.](/images/blog/plataformas-lingua.webp)

A linha que o Giro traça é esta: a decisão é uma só; a expressão é nativa. A cor, o espaço, o estado e o comportamento pertencem ao sistema. A sintaxe e o recipiente pertencem a cada plataforma.

## Um catálogo com a situação de cada componente

Paridade declarada sem inventário é difícil de verificar. Por isso, a situação de cada componente no Flutter está registrada num único arquivo, ao lado do código, conferido por um teste do pacote, e é dele que o catálogo do Hub lê. Hoje, dezenove componentes do Giro existem no Flutter como componentes próprios, dezenove são widgets do Material vestidos com o tema do Giro, e quatro ainda não existem. Onze, entre os 42, existem só no Flutter.

![Diagrama: o catálogo de componentes do Giro por situação no Flutter, a partir do arquivo que acompanha o código. 19 componentes próprios, como Button, Select e Dialog; 19 widgets do Material com o tema do Giro, como Switch, Checkbox e Tooltip; 4 que ainda não existem no Flutter: Calendar, Container, Modal e VirtualKeyboard. Onze componentes, como AppBar e TabBar, existem só no Flutter.](/images/blog/plataformas-catalogo.webp)

O inventário também orienta a revisão. Quando um componente do Giro substitui um widget do Material, como o Select substitui o `DropdownButton`, a revisão do código Flutter aponta o uso do widget substituído e a importação direta do Material, que deixaria passar o que o Giro esconde.

## O que ainda não está provado

O balanço exige honestidade sobre o que cada mecanismo cobre. A paridade dos tokens é provada: um valor divergente faz o teste falhar. A paridade de comportamento dos componentes, por enquanto, é revisada, e não provada: depende de leitura, de comparação e da regra de referência. Estender a ela o tipo de garantia que os tokens já têm é o problema mais difícil que resta, porque comportamento é mais difícil de enunciar do que valor.

Há também uma questão que o sistema precisará revisitar. A regra de referência funciona enquanto o React for, de fato, a implementação mais madura. Se o Flutter passar a liderar em alguma área, a regra de desempate terá de ser reformulada, e não apenas aplicada. Uma referência explícita é útil justamente porque pode ser examinada; uma que nunca é examinada se torna hábito.

## Referências

1. Nielsen, J. *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group, 1994 (atualizado em 2024). [nngroup.com/articles/ten-usability-heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
